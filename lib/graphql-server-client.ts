import { getSdk } from "@/src/graphql/generated/server";
import { GraphQLClient } from "graphql-request";


const client = new GraphQLClient(
    process.env.NEXT_PUBLIC_GRAPHQL_URL || "",
    {
        headers:{
            'Content-Type':'application/json'
        }
    }
);

export const graphqlServerClient = getSdk(client);