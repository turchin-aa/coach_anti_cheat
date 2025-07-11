import type { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GitHubProvider from 'next-auth/providers/github'
import GoogleProvider from 'next-auth/providers/google'

import api from '@lib/api'

export const authOptions: NextAuthOptions = {
    providers: [
        GitHubProvider({
            clientId: process.env.GITHUB_ID as string,
            clientSecret: process.env.GITHUB_SECRET as string,
        }),
        GoogleProvider({
            clientId: process.env.GOOGLE_ID as string,
            clientSecret: process.env.GOOGLE_SECRET as string,
        }),
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                username: {
                    label: 'Username:',
                    type: 'text',
                    placeholder: 'Enter your username:',
                },
                password: {
                    label: 'Password',
                    type: 'password',
                    placeholder: 'Enter your password:',
                },
            },
            async authorize(credentials) {
                try {
                    const res = await api.post('/auth/login', {
                        username: credentials?.username,
                        password: credentials?.password,
                    })
                    return res.data ?? null
                } catch (error) {
                    console.error('Authorization error:', error)
                    return null
                }
            },
        }),
    ],
    session: {
        strategy: 'jwt',
        maxAge: 5 * 60,
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.accessToken = user.accessToken
                token.id = user.id
                token.username = user.username
            }
            return token
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id
                session.user.username = token.username
            }
            session.accessToken = token.accessToken
            return session
        },
    },
    pages: {
        signIn: '/auth/signin',
        newUser: '/auth/register',
    },
}
