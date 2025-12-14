import { CodegenConfig } from "@graphql-codegen/cli";
import dotenv from "dotenv";
import { resolve } from "path";

dotenv.config({ path: resolve(process.cwd(), ".env") });

const getSchemaConfig = () => {
  const schemaUrl =
    process.env.NEXT_PUBLIC_GRAPHQL_URL ||
    process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;

  if (!schemaUrl) {
    const envKeys = Object.keys(process.env).filter(
      (key) => key.includes("GRAPHQL") || key.includes("API")
    );
    throw new Error(
      `GraphQL URL environment variable is not set.\n` +
        `Please set either NEXT_PUBLIC_GRAPHQL_URL or NEXT_PUBLIC_GRAPHQL_ENDPOINT.\n` +
        `Found related env vars: ${
          envKeys.length > 0 ? envKeys.join(", ") : "none"
        }`
    );
  }

  return {
    [schemaUrl]: {
      headers: {
        Authorization: process.env.NEXT_PUBLIC_API_TOKEN
          ? `Bearer ${process.env.NEXT_PUBLIC_API_TOKEN}`
          : "",
      },
    },
  };
};

const config: CodegenConfig = {
  schema: getSchemaConfig(),
  documents: ["src/**/*.graphql"],
  generates: {
    "./src/graphql/generated/graphql.ts": {
      plugins: [
        "typescript",
        "typescript-operations",
        "typed-document-node",
      ],
      config: {
        scalars: {
          DateTime: "string",
          Upload: "File",
        },
      },
    },

    // Your server-side generator can remain as-is
    "./src/graphql/generated/server.ts": {
      plugins: [
        "typescript",
        "typescript-operations",
        "typescript-graphql-request",
      ],
      config: {
        rawRequest: false,
        scalars: {
          DateTime: "string",
          Upload: "File",
        },
      },
    },
  },
  ignoreNoDocuments: true,
};

export default config;
