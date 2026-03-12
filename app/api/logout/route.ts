import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { NextResponse } from "next/server";

export async function POST() {
    try {
        await signOut(auth);

        const response = NextResponse.json({ success: true });

        // Clear the cookie
        response.cookies.delete("quizgrad_user");

        return response;
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
