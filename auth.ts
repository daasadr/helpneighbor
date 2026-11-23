import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { pool } from "./app/lib/db";

export const auth = betterAuth({
    database: pool,
    //table names in plural, because singular is reserved word in Postgres
    user: { modelName: "users" },
    session: { modelName: "sessions" },
    account: { modelName: "accounts" },
    verification: { modelName: "verifications" },
    //auth with github, later with google, facebook, twitter, etc.
    socialProviders: {
        github: {
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
    },
    plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;