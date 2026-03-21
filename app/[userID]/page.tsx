"use client"
import Navbar from "@/componets/Navbar"
import { useAuth } from "@/context/AuthContext"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import TopicSelectionModal from "@/componets/TopicSelectionModal"
import Quiz from "@/componets/Quiz"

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
    const [isModalOpen, setIsModalOpen] = useState(true) // Automatically open when user lands
    const [quizTopics, setQuizTopics] = useState<string[]>([])
    const [quizCompleted, setQuizCompleted] = useState(false)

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

    const handleTopicSelection = (selectedTopics: string[]) => {
        // Values are logged to console (for now) as per requirement
        console.log("Topics confirmed for quiz:", selectedTopics)
        setQuizTopics(selectedTopics)
        setIsModalOpen(false)
        setQuizCompleted(false)
    }

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <TopicSelectionModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onSubmit={handleTopicSelection} 
            />
            <main className="max-w-6xl mx-auto px-4 py-12">
                {quizTopics.length > 0 && !quizCompleted ? (
                    <Quiz 
                       selectedTopics={quizTopics} 
                       userID={userID} 
                       onComplete={() => setQuizCompleted(true)} 
                    />
                ) : (
                    <div className="bg-quiz-light-gray/20 p-8 rounded-2xl border border-quiz-light-gray">
                        <h1 className="text-3xl font-bold text-quiz-dark-gray mb-4 font-poppins">
                            Welcome, {user?.email || 'User'}!
                        </h1>
                        <p className="text-quiz-dark-gray/60">
                            Your User ID: <span className="font-mono text-quiz-yellow font-bold">{userID}</span>
                        </p>
                        
                        {quizCompleted && (
                            <div className="mt-4 p-4 bg-green-100 text-green-800 rounded">
                                Quiz Completed Successfully!
                            </div>
                        )}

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
                )}
            </main>
        </div>
    )
}
