"use client"
import Navbar from "@/componets/Navbar"
import { useAuth } from "@/context/AuthContext"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

interface UserData {
    userID: string;
    stats: {
        quizzes: number;
        highScore: number;
        completed: number;
    };
}

export default function UserDashboard() {
    const { user } = useAuth()
    const params = useParams()
    const userID = params.userID as string
    const [userData, setUserData] = useState<UserData | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`/api/scores?userID=${userID}`);
                const data = await response.json();
                setUserData(data);
            } catch (error) {
                console.error("Error fetching user data:", error);
            } finally {
                setLoading(false);
            }
        };

        if (userID) {
            fetchData();
        }
    }, [userID]);

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="max-w-6xl mx-auto px-4 py-12">
                <div className="bg-quiz-light-gray/20 p-8 rounded-2xl border border-quiz-light-gray">
                    <h1 className="text-3xl font-bold text-quiz-dark-gray mb-4 font-poppins">
                        Welcome, {user?.email || 'User'}!
                    </h1>
                    <p className="text-quiz-dark-gray/60">
                        Your User ID: <span className="font-mono text-quiz-yellow font-bold">{userID}</span>
                    </p>

                    {loading ? (
                        <div className="mt-8 text-quiz-dark-gray">Loading statistics...</div>
                    ) : (
                        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-quiz-light-gray">
                                <h3 className="font-semibold mb-2">My Quizzes</h3>
                                <p className="text-2xl font-bold text-quiz-yellow">{userData?.stats.quizzes || 0}</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-quiz-light-gray">
                                <h3 className="font-semibold mb-2">High Score</h3>
                                <p className="text-2xl font-bold text-quiz-yellow">{userData?.stats.highScore || 0}</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-quiz-light-gray">
                                <h3 className="font-semibold mb-2">Completed</h3>
                                <p className="text-2xl font-bold text-quiz-yellow">{userData?.stats.completed || 0}</p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
