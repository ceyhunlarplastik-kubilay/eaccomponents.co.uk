import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
    title: "Privacy Policy | EAC Components",
    description:
        "Read the Privacy Policy of EAC Components to understand how we collect, use, and protect your personal data.",
    alternates: {
        canonical: "https://eaccomponents.co.uk/privacy-policy",
    },
};

export default function PrivacyPolicyPage() {
    return (
        <main>
            <PageHero
                title="Privacy Policy"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Privacy Policy" },
                ]}
            />

            <section className="mx-auto max-w-4xl px-6 py-20 text-neutral-800">
                <div className="space-y-10">

                    {/* INTRO */}
                    <div className="space-y-4">
                        <p className="text-lg leading-relaxed">
                            We respect your privacy and are committed to maintaining your confidence and trust.
                            This Privacy Policy explains how we collect, use, and protect your personal information when you use this website.
                        </p>

                        <p className="text-muted-foreground leading-relaxed">
                            Please read carefully to understand our practices regarding your personal data.
                            By using this website, you agree to the terms of this Policy.
                        </p>
                    </div>

                    {/* INFORMATION WE COLLECT */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-neutral-900">
                            Information We Collect
                        </h2>

                        <p className="text-muted-foreground">
                            We may collect the following types of information when you use this website:
                        </p>

                        <div className="space-y-4">
                            <div>
                                <h3 className="font-semibold text-neutral-900">
                                    1. Information you provide voluntarily
                                </h3>
                                <ul className="list-disc pl-5 text-muted-foreground space-y-1 mt-2">
                                    <li>Name, email address, and any details you provide through enquiry forms or when contacting us directly.</li>
                                    <li>Records of correspondence (including email addresses) if you contact us.</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-semibold text-neutral-900">
                                    2. Automatically collected information
                                </h3>
                                <ul className="list-disc pl-5 text-muted-foreground space-y-1 mt-2">
                                    <li>IP address, browser type, operating system, and other technical information.</li>
                                    <li>Cookies and similar technologies to improve your browsing experience and show you relevant ads.</li>
                                    <li>Website usage statistics, such as pages visited, time spent, and interaction with content.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* USE OF INFORMATION */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-neutral-900">
                            Use of Information
                        </h2>

                        <p className="text-muted-foreground">
                            We use the collected information to:
                        </p>

                        <ul className="list-disc pl-5 text-muted-foreground space-y-1">
                            <li>Provide, maintain, and improve our services.</li>
                            <li>Respond to enquiries and provide customer support.</li>
                            <li>Customise your experience on the website.</li>
                            <li>Analyse website usage for performance and improvements.</li>
                            <li>Deliver relevant advertising and marketing communications, including through Google Ads.</li>
                        </ul>

                        <p className="text-muted-foreground">
                            We do not sell or rent your personal data to third parties.
                        </p>
                    </div>

                    {/* COOKIES */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-neutral-900">
                            Cookies and Tracking
                        </h2>

                        <p className="text-muted-foreground">
                            This website uses cookies and similar technologies. Cookies help us:
                        </p>

                        <ul className="list-disc pl-5 text-muted-foreground space-y-1">
                            <li>Remember your preferences.</li>
                            <li>Analyse how visitors use the website.</li>
                            <li>Show you relevant ads through Google Ads (including remarketing and personalised advertising).</li>
                        </ul>

                        <p className="text-muted-foreground">
                            You can control or disable cookies through your browser settings. However, some website features may not function properly without them.
                        </p>

                        <p className="text-muted-foreground">
                            To learn more about managing personalised Google ads, please visit:
                            <a
                                href="https://adssettings.google.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-1 underline hover:text-neutral-900"
                            >
                                adssettings.google.com
                            </a>
                        </p>
                    </div>

                    {/* LEGAL BASIS */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-neutral-900">
                            Legal Basis for Processing
                        </h2>

                        <ul className="list-disc pl-5 text-muted-foreground space-y-1">
                            <li><strong>Legitimate interests:</strong> to provide services, improve the website, and ensure security.</li>
                            <li><strong>Consent:</strong> for marketing communications and advertising cookies.</li>
                            <li><strong>Legal obligations:</strong> where required to comply with UK law.</li>
                        </ul>
                    </div>

                    {/* DATA RETENTION */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-neutral-900">
                            Data Retention
                        </h2>

                        <p className="text-muted-foreground">
                            We retain personal data only for as long as necessary to fulfil the purposes outlined in this Policy, or as required by law.
                        </p>
                    </div>

                    {/* RIGHTS */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-neutral-900">
                            Your Rights
                        </h2>

                        <p className="text-muted-foreground">
                            Under UK GDPR, you have the following rights:
                        </p>

                        <ul className="list-disc pl-5 text-muted-foreground space-y-1">
                            <li>Access to your personal data.</li>
                            <li>Request correction or deletion of your data.</li>
                            <li>Object to processing of your data.</li>
                            <li>Withdraw consent for marketing at any time.</li>
                        </ul>

                        <p className="text-muted-foreground">
                            File a complaint with the UK Information Commissioner’s Office (ICO):{" "}
                            <a
                                href="https://ico.org.uk"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline hover:text-neutral-900"
                            >
                                ico.org.uk
                            </a>
                        </p>

                        <p className="text-muted-foreground">
                            To exercise your rights, please contact us using the details provided on the website.
                        </p>
                    </div>

                    {/* SECURITY */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-neutral-900">
                            Security
                        </h2>

                        <p className="text-muted-foreground">
                            We take reasonable measures to protect your personal data. However, no internet transmission or storage system can be guaranteed to be 100% secure.
                        </p>
                    </div>

                    {/* CHILDREN */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-neutral-900">
                            Children’s Privacy
                        </h2>

                        <p className="text-muted-foreground">
                            This website is not intended for children under 16, and we do not knowingly collect data from minors.
                        </p>
                    </div>

                    {/* CHANGES */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-neutral-900">
                            Changes to this Policy
                        </h2>

                        <p className="text-muted-foreground">
                            We may update this Privacy Policy from time to time. Any changes will be posted on this page. Please review it periodically.
                        </p>
                    </div>

                    {/* LAW */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-neutral-900">
                            Governing Law
                        </h2>

                        <p className="text-muted-foreground">
                            This Policy is governed by English law. Any disputes shall be subject to the exclusive jurisdiction of the English courts.
                        </p>
                    </div>

                </div>
            </section>
        </main>
    );
}