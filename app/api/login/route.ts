import { auth, db } from "@/lib/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
        }

        let userCredential;
        let isNewUser = false;

        try {
            // Attempt to login
            userCredential = await signInWithEmailAndPassword(auth, email, password);
        } catch (error: any) {
            // If user not found or invalid credentials, attempt to create account
            if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
                try {
                    userCredential = await createUserWithEmailAndPassword(auth, email, password);
                    isNewUser = true;
                } catch (signUpError: any) {
                    return NextResponse.json({ error: signUpError.message }, { status: 400 });
                }
            } else {
                return NextResponse.json({ error: error.message }, { status: 400 });
            }
        }

        const user = userCredential.user;

        // If it's a new user, create their document in Firestore
        if (isNewUser) {
            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                email: user.email,
                createdAt: serverTimestamp(),
                stats: {
                    quizzes: 0,
                    highScore: 0,
                    completed: 0
                }
            });
        } else {
            // Optional: Ensure document exists even for old users if it was somehow skipped
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (!userDoc.exists()) {
                await setDoc(doc(db, "users", user.uid), {
                    uid: user.uid,
                    email: user.email,
                    createdAt: serverTimestamp(),
                    stats: {
                        quizzes: 0,
                        highScore: 0,
                        completed: 0
                    }
                }, { merge: true });
            }
        }

        const response = NextResponse.json({
            uid: user.uid,
            email: user.email,
            success: true
        });

        // Set session cookie
        response.cookies.set("quizgrad_user", JSON.stringify({ uid: user.uid, email: user.email }), {
            httpOnly: false,
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
        });

        return response;
    } catch (error: any) {
        console.error("API Auth Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
