import { withAuth } from "next-auth/middleware"

export default withAuth({
    callbacks: {
        authorized: ({ req, token }) => {
            // Check if user has token and is admin
            return !!token && token.role === "ADMIN"
        },
    },
    pages: {
        signIn: "/auth/login",
    },
})

export const config = { matcher: ["/admin/:path*"] }
