import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const userID = searchParams.get("userID");

        if (!userID) {
            return NextResponse.json({ error: "UserID is required" }, { status: 400 });
        }

        const userDocRef = doc(db, "users", userID);
        const userDoc = await getDoc(userDocRef);

        if (!userDoc.exists()) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const userData = userDoc.data();

        return NextResponse.json({
            userID: userID,
            email: userData.email,
            stats: userData.stats || {
                quizzes: 0,
                highScore: 0,
                completed: 0
            }
        });
    } catch (error: any) {
        console.error("API Scores Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
