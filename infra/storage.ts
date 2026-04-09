const isPermanentStage = ["prod", "dev"].includes($app.stage);

export const publicBucket = new sst.aws.Bucket("EACWebBucket", {
    access: isPermanentStage ? "cloudfront" : "public"
});
