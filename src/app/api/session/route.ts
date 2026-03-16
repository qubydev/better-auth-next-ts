import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(request: Request) {
    try {
        const authHeader = request.headers.get("authorization");

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return NextResponse.json(
                { error: "Missing or invalid session cookie" },
                { status: 401 }
            );
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return NextResponse.json(
                { error: "Session cookie is empty" },
                { status: 401 }
            );
        }

        const response = await axios.get("https://labs.google/fx/api/auth/session", {
            headers: {
                Cookie: `__Secure-next-auth.session-token=${token}`,
            },
        });

        if (response.data && response.data.error) {
            return NextResponse.json(
                { error: response.data.error },
                { status: 401 }
            );
        }

        const accessToken = response.data?.access_token;

        if (!accessToken) {
            return NextResponse.json(
                { error: "Invalid session cookie" },
                { status: 401 }
            );
        }

        return NextResponse.json({ access_token: accessToken }, { status: 200 });

    } catch (error) {
        console.error(error);

        if (axios.isAxiosError(error)) {
            return NextResponse.json(
                { error: error.response?.data || error.message },
                { status: error.response?.status || 500 }
            );
        }

        const errorMessage = error instanceof Error ? error.message : "Internal Server Error";

        return NextResponse.json(
            { error: errorMessage },
            { status: 500 }
        );
    }
}