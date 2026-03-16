import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const RequestSchema = z.object({
    prompt: z.string().min(1, "prompt is required").max(1000),
});

export async function POST(req: NextRequest) {
    try {
        const authHeader = req.headers.get("authorization");
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return NextResponse.json(
                { error: "Missing or invalid Authorization header" },
                { status: 401 }
            );
        }
        const token = authHeader.slice(7); // Remove "Bearer " prefix

        const body = await req.json();
        const result = RequestSchema.safeParse(body);
        if (!result.success) {
            return NextResponse.json(
                { error: z.treeifyError(result.error) },
                { status: 422 }
            );
        }

        const { prompt } = result.data;
        return NextResponse.json({ message: `Received: ${prompt}`, token });
    } catch (error) {
        if (error instanceof Error) {
            return NextResponse.json(
                { error: error.message },
                { status: 400 }
            );
        }
        return NextResponse.json(
            { error: "Something went wrong" },
            { status: 400 }
        );
    }
}