import { betterAuth } from "better-auth";
import { genericOAuth } from "better-auth/plugins";
import Database from "better-sqlite3";

export const auth = betterAuth({
    database: new Database("./sqlite.db"),
    socialProviders: {
        github: {
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        },
    },
    logger: {
        level: 'debug',
    },
    plugins: [
        genericOAuth({
            config: [
                {
                    providerId: 'whatever',
                    clientId: process.env.FOO_CLIENT_ID!,
                    clientSecret: process.env.FOO_CLIENT_SECRET!,
                    discoveryUrl: 'https://whatever/.well-known/openid-configuration',
                    scopes: ['openid', 'email', 'profile'],
                },
            ],
        }),
    ],
})
