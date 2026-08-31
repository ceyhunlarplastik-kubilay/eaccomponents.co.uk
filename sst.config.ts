/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "eaccomponentsweb",
      removal: input?.stage === "prod" ? "retain" : "remove",
      protect: ["prod"].includes(input?.stage),
      home: "aws",
    };
  },
  async run() {
    await import("./infra/storage");
    await import("./infra/db");
    await import("./infra/PublicApi");
    await import("./infra/ProtectedApi");
    await import("./infra/AdminApi");
    await import("./infra/OwnerApi");
    await import("./infra/frontend");

    /* return {
      MyBucket: storage.bucket.name,
    }; */
    return {};
  },
});
