"use client"

import React, { useState, useEffect } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'

interface QuizProps {
  selectedTopics: string[]
  userID: string
  onComplete: () => void
}

interface Question {
  id: string
  category: string
  question: string
  correctAnswer: string
  incorrectAnswers: string[]
  options: string[] // Combined and shuffled
}

const TOPIC_TO_CATEGORY: Record<string, string> = {
  "Mathematics": "science",
  "Science": "science",
  "History": "history",
  "Geography": "geography",
  "Literature": "arts_and_literature",
  "Art": "arts_and_literature",
  "Music": "music",
  "Sports": "sport_and_leisure",
  "Technology": "science",
  "Pop Culture": "film_and_tv",
  "General Knowledge": "general_knowledge",
  "Movies": "film_and_tv",
  "English": "arts_and_literature",
  "Food": "food_and_drink",
  "Politics": "society_and_culture"
}

export default function Quiz({ selectedTopics, userID, onComplete }: QuizProps) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  // Timer logic
  const [timeLeft, setTimeLeft] = useState(60)
  
  useEffect(() => {
    let timer: NodeJS.Timeout
    if (questions.length > 0 && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000)
    } else if (timeLeft === 0 && questions.length > 0) {
      // Auto-submit or handle timeout
      handleSubmitQuiz()
    }
    return () => clearTimeout(timer)
  }, [timeLeft, questions])

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true)
        // Map user topics to API categories and get unique ones
        const categories = Array.from(
          new Set(
            selectedTopics
              .map(t => TOPIC_TO_CATEGORY[t])
              .filter(Boolean)
          )
        )
        
        let url = 'https://the-trivia-api.com/v2/questions?limit=10'
        if (categories.length > 0) {
          url += `&categories=${categories.join(',')}`
        }

        const res = await fetch(url)
        if (!res.ok) throw new Error('Failed to fetch questions')
        const data = await res.json()
        
        const formattedQuestions: Question[] = data.map((q: any) => {
          const options = [...q.incorrectAnswers, q.correctAnswer].sort(() => Math.random() - 0.5)
          return {
            id: q.id,
            category: q.category,
            question: q.question.text,
            correctAnswer: q.correctAnswer,
            incorrectAnswers: q.incorrectAnswers,
            options
          }
        })
        
        setQuestions(formattedQuestions)
        setTimeLeft(60 * formattedQuestions.length) // e.g. 60 seconds per question, or total 10 mins? Let's say 60s per question total:
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (selectedTopics.length > 0) {
      fetchQuestions()
    }
  }, [selectedTopics])

  const handleSelectOption = (option: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: option
    }))
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }
  
  const handleSkip = () => {
      handleNext()
  }

  const handleSubmitQuiz = async () => {
    // Calculate score
    let score = 0
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        score += 1
      }
    })

    console.log("Quiz completed. Score:", score, "/", questions.length)

    try {
      // Store in firestore
      await addDoc(collection(db, "scores"), {
        userID,
        score,
        totalQuestions: questions.length,
        topics: selectedTopics,
        createdAt: serverTimestamp()
      })
      console.log("Score stored successfully")
    } catch (err) {
      console.error("Error storing score in Firestore:", err)
    }

    onComplete()
  }

  if (loading) {
    return <div className="min-h-[500px] flex items-center justify-center text-xl font-poppins">Loading quiz...</div>
  }

  if (error) {
    return <div className="text-red-500 font-poppins">Error: {error}</div>
  }

  if (questions.length === 0) return null

  const currentQ = questions[currentQuestionIndex]
  const isFirst = currentQuestionIndex === 0
  const isLast = currentQuestionIndex === questions.length - 1

  return (
    <div className="w-full max-w-4xl mx-auto rounded-xl bg-white p-6 relative font-poppins">
      
      {/* Stepper */}
      <div className="flex items-center justify-between w-full max-w-2xl mx-auto mb-16 px-4">
        {questions.map((_, index) => {
          const isActive = index === currentQuestionIndex
          const isPassed = index < currentQuestionIndex
          
          return (
            <div key={index} className="flex-1 flex items-center h-[24px]">
              {/* Step Circle */}
              <div 
                className={`relative flex items-center justify-center z-10 w-6 h-6 rounded-full border-[3.5px] transition-colors shrink-0`}
                style={{
                  background: isActive ? '#FFFFFF' : '#D1D1D1',
                  borderColor: isActive || isPassed ? '#FCC822' : '#BDBDBD',
                  borderWidth: isActive ? '5px' : '3.5px'
                }}
              >
                <span 
                  className="font-roboto font-medium"
                  style={{
                    fontSize: '14px',
                    color: isActive ? '#333333' : 'rgba(51,51,51,0.5)'
                  }}
                >
                  {index + 1}
                </span>
              </div>
              
              {/* Line */}
              {index < questions.length - 1 && (
                <div 
                  className="w-full h-[3px] -ml-[2px]"
                  style={{
                    background: isPassed ? '#FCC822' : '#D1D1D1'
                  }}
                />
              )}
            </div>
          )
        })}
      </div>

      {/* Question */}
      <div className="mb-12 px-6">
        <h2 className="text-[28px] font-normal text-[#333333] leading-tight text-center max-w-3xl mx-auto">
          {currentQ.question}
        </h2>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 max-w-3xl mx-auto mb-16">
        {currentQ.options.map((option, idx) => {
          const isSelected = selectedAnswers[currentQuestionIndex] === option
          const labels = ['A.', 'B.', 'C.', 'D.']
          
          return (
            <button
              key={idx}
              onClick={() => handleSelectOption(option)}
              className="flex flex-col relative w-full items-center justify-center text-center transition-all hover:-translate-y-1"
              style={{
                background: isSelected ? '#FCC822' : '#D1D1D1',
                minHeight: '84px',
                padding: '24px 32px'
              }}
            >
              <span 
                className="absolute left-2 top-2 font-poppins text-[14px]"
                style={{ color: isSelected ? '#FFFFFF' : '#333333' }}
              >
                {labels[idx]}
              </span>
              <span 
                className="font-poppins font-semibold text-[21px] leading-tight"
                style={{ color: isSelected ? '#FFFFFF' : '#000000' }}
              >
                {option}
              </span>
            </button>
          )
        })}
      </div>

      {/* Bottom Controls */}
      <div className="flex items-center justify-between max-w-3xl mx-auto mt-8">
        {/* Previous */}
        <button
          onClick={handlePrev}
          disabled={isFirst}
          className="flex items-center justify-center gap-2 px-6 py-2 transition-opacity disabled:opacity-0"
          style={{
            background: '#D1D1D1',
            boxShadow: '0px 5.8px 23.2px -7px #D1D1D1',
            minWidth: '103px',
            height: '37px'
          }}
        >
          <div className="w-[8px] h-[8px] bg-[#333333] [clip-path:polygon(100%_0%,0%_50%,100%_100%)]" />
          <span className="font-poppins font-medium text-[14px] text-[#333333]">Previous</span>
        </button>

        {/* Timer */}
        <div className="flex items-center justify-center relative w-12 h-12">
          {/* Optional SVGs for timer icon based on mock */}
          <div className="absolute inset-0 rounded-full border-4 border-[#FCC822] flex items-center justify-center animate-pulse">
             <span className="font-poppins text-sm text-[#122738]">{timeLeft}</span>
          </div>
        </div>

        {/* Right side group */}
        <div className="flex items-center gap-4">
          <button
            onClick={isLast ? handleSubmitQuiz : handleNext}
            className="flex items-center justify-center gap-2 px-6 py-2 transition-all hover:scale-105"
            style={{
              background: 'linear-gradient(95.34deg, #FCC822 0%, #FFCD2E 100%)',
              boxShadow: '0px 5.8px 23.2px -7px #FBE18F',
              minWidth: '90px',
              height: '37px'
            }}
          >
            <span className="font-poppins font-medium text-[14px] text-white">
              {isLast ? 'Submit' : 'Next'}
            </span>
            {!isLast && (
              <div className="w-[8px] h-[8px] bg-white [clip-path:polygon(0%_0%,100%_50%,0%_100%)]" />
            )}
          </button>
          
          {!isLast && (
              <button 
                  onClick={handleSkip}
                  className="flex items-center gap-1 hover:opacity-70 transition-opacity"
              >
                  <span className="font-poppins font-medium text-[14px] text-[#FCC822]">Skip</span>
                  <div className="flex gap-[2px]">
                      <div className="w-[6px] h-[6px] bg-[#FCC822] [clip-path:polygon(0%_0%,100%_50%,0%_100%)]" />
                      <div className="w-[6px] h-[6px] bg-[#FCC822] [clip-path:polygon(0%_0%,100%_50%,0%_100%)]" />
                  </div>
              </button>
          )}
        </div>
      </div>
    </div>
  )
}
