import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getSessionCookie } from "better-auth/cookies"

export function proxy(req: NextRequest) {
    const session = getSessionCookie(req)

    // Use your own matching logic
    if (!session && req.nextUrl.pathname == "/") {
        return NextResponse.redirect(new URL("/login", req.url))
    }

    return NextResponse.next()
}