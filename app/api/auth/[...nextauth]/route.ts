import NextAuth, { Account, Profile } from "next-auth";
import { type AuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { graphqlServerClient } from "@/lib/graphql-server-client";
import { JWT } from "next-auth/jwt";
import { Session, User } from "next-auth";

export const authOptions:AuthOptions = {
    pages: {
        signIn: "/signin",
        signOut: "/signout"
    },
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code",
                    scope: "openid email profile"
                }
            }
        }),
        CredentialsProvider({
            name: "credientials",
            credentials: {
                email: { label: "email", type: "email", placeholder: "nour@gmail.com" },
                password: { label: "password", type: "password", placeholder: "enter your password..." }
            },

            async authorize(credentials, req) {
                console.log("ENV:", process.env.NEXT_PUBLIC_GRAPHQL_URL, process.env.AUTH_SECRET);
                console.log("graphqlServerClient:", graphqlServerClient);

                if (!credentials?.email || !credentials.password) {
                    return null;
                }

                try {
                    console.log("logiiiiiiiiiiiiin................")
                    const loginResult = await (graphqlServerClient as any).Login
                        ({
                            input: {
                                email: credentials.email,
                                password: credentials.password

                            }

                        })
                    console.log("graphql login result ===> ", loginResult);
                    if (loginResult?.login) {
                        return {
                            id: loginResult.login.user.id,
                            email: loginResult.login.user.email,
                            name: `${loginResult.login.user.firstName} ${loginResult.login.user.lastName}`,
                            accessToken: loginResult.login.accessToken
                        }

                    }

                } catch (error) {
                    console.log("logib err =>", error)
                }
                return null;
            }
        })
    ],
    secret: process.env.AUTH_SECRET,
    callbacks: {
        async signIn({account, profile}){
            if(account?.provider==="google"){
                const idToken = account.id_token;

                if (!idToken) {
             console.error("ID Token not received from Google.");
             return false;
        }

         

            try{
                const signinWithGoogle = await (graphqlServerClient as any).GoogleSignIn({
                    input :{
                       idToken:idToken
        
                    }
                });

                if(signinWithGoogle) console.log("signinWithGoogle result ===>", signinWithGoogle)
            }catch(error){
             console.log("signinWithGoogle error ===>", error)
            }
            return true
         
        }
        return true;
        },
        async jwt({ token, user }: { token: JWT, user: User }) {
            if (user) {
                token.id = user.id;
                token.accessToken = user.accessToken
            }
            return token
        },

        async session({ session, token }: { session: Session, token: JWT }) {
            if (token) {
                session.user.id = token.id;
                session.accessToken = token.accessToken
            }
            return session;
        }
    }
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }