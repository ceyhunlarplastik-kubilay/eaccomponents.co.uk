import config from "../config";
import { vpc, rds } from "./db";

const isPermanentStage = ['prod', 'dev'].includes($app.stage);

// Helper functions
const getFrontendDomain = () => {
    if ($app.stage === 'prod') return config.DOMAIN
    if ($app.stage === 'dev') return `dev.${config.DOMAIN}`
    // if ($app.stage === 'test-1') return $interpolate`${frontend.nodes.cdn?.domainUrl}`
    if ($app.stage === 'test-1') return "d32mxh4ylm3z1k.cloudfront.net"
    return 'localhost:3000'
}

const getBaseUrl = () => (isPermanentStage ? `https://${getFrontendDomain()}` : 'http://localhost:3000')
const getCallbackUrls = () => {
    const base = getBaseUrl()
    return [`${base}/api/auth/callback/cognito`]
}
const getLogoutUrls = () => [getBaseUrl()]

const folderPrefix = 'packages/functions/src/Cognito/functions';

const userPool = new sst.aws.CognitoUserPool('EACUserPool', {
    usernames: ['email'],
    verify: {
        emailSubject: 'EAC Components - Email Verification',
        emailMessage: 'Thank you for registering. Your login code is: {####}',
    },
    triggers: {
        postConfirmation: {
            handler: `${folderPrefix}/triggers/postConfirmation.handler`,
            runtime: 'nodejs20.x',
            vpc: vpc,
            link: [rds],
        }
    }
})

const ownerGroup = new aws.cognito.UserGroup('EACOwners', {
    userPoolId: userPool.id,
    name: 'owner',
    description: 'Owners users',
    precedence: 1,
});

const adminGroup = new aws.cognito.UserGroup('EACAdmins', {
    userPoolId: userPool.id,
    name: 'admin',
    description: 'Admin users',
    precedence: 2,
});

const userGroup = new aws.cognito.UserGroup('EACUsers', {
    userPoolId: userPool.id,
    name: 'user',
    description: 'Regular users',
    precedence: 3,
});

if (isPermanentStage) {
    const hostedZoneId = config.HOSTED_ZONE_ID

    const subdomain = $app.stage === 'prod' ? 'auth' : `auth-${$app.stage}` // exp: auth-dev

    const amazonIssued = aws.acm.getCertificate(
        {
            domain: `${config.DOMAIN}`,
            statuses: ['ISSUED'],
            mostRecent: true,
        },
        {
            provider: new aws.Provider('us-east-1', { region: 'us-east-1' }),
        },
    )

    userPool.id.apply(id => {
        const userPoolDomain = new aws.cognito.UserPoolDomain('EACUserPoolDomain', {
            domain: `${subdomain}.${config.DOMAIN}`,
            certificateArn: amazonIssued.then(c => c.arn),
            userPoolId: id,
        })

        new aws.route53.Record('auth-cognito-A', {
            name: userPoolDomain.domain,
            type: aws.route53.RecordType.A,
            zoneId: hostedZoneId,
            aliases: [
                {
                    evaluateTargetHealth: false,
                    name: userPoolDomain.cloudfrontDistribution,
                    zoneId: userPoolDomain.cloudfrontDistributionZoneId,
                },
            ],
        })
    })
} else {
    // ✅ Local / preview stage'lerde Hosted UI için Amazon domain prefix oluştur
    userPool.id.apply((id) => {
        new aws.cognito.UserPoolDomain("EACUserPoolDomainLocal", {
            userPoolId: id,
            // domain prefix (tam domain değil) — AWS otomatik: https://<prefix>.auth.<region>.amazoncognito.com
            domain: `eac-${$app.stage}`,
        });
    });
}

// User Pool Client
const userPoolClient = userPool.addClient('EACClient', {
    transform: {
        client: {
            allowedOauthFlows: ['code'],
            allowedOauthFlowsUserPoolClient: true,
            allowedOauthScopes: [
                'phone',
                'email',
                'openid',
                'profile',
                // ❌ TEHLİKELİ - Tüm kullanıcıları okuma/yazma yetkisi
                // "aws.cognito.signin.user.admin"
            ],
            callbackUrls: getCallbackUrls(),
            logoutUrls: getLogoutUrls(),
            // generateSecret: false,
            generateSecret: true,
            supportedIdentityProviders: ['COGNITO'],
            explicitAuthFlows: [
                'ALLOW_USER_SRP_AUTH', // Secure Remote Password
                'ALLOW_REFRESH_TOKEN_AUTH',
                'ALLOW_USER_PASSWORD_AUTH',
            ],
            accessTokenValidity: 60,
            idTokenValidity: 60,
            refreshTokenValidity: 30,
            tokenValidityUnits: {
                accessToken: 'minutes',
                idToken: 'minutes',
                refreshToken: 'days',
            },
        },
    },
})

export { userPool, userPoolClient }