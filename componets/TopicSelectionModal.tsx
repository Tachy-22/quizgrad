"use client"

import React, { useState } from 'react'
import { X } from 'lucide-react'

interface TopicSelectionModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (selectedTopics: string[]) => void
}

const TOPICS = [
  "Mathematics",
  "Science",
  "History",
  "Geography",
  "Literature",
  "Art",
  "Music",
  "Sports",
  "Technology",
  "Pop Culture",
  "General Knowledge",
  "Movies",
  "English",
  "Food",
  "Politics"
]

export default function TopicSelectionModal({ isOpen, onClose, onSubmit }: TopicSelectionModalProps) {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([])

  if (!isOpen) return null

  const toggleTopic = (topic: string) => {
    if (selectedTopics.includes(topic)) {
      setSelectedTopics(selectedTopics.filter(t => t !== topic))
    } else {
      setSelectedTopics([...selectedTopics, topic])
    }
  }

  const handleSubmit = () => {
    console.log("Selected Topics:", selectedTopics)
    onSubmit(selectedTopics)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-xs">
      <div className="relative w-full max-w-4xl bg-white shadow-2xl overflow-hidden py-12 px-8 md:px-16 flex flex-col items-center">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-gray-300 hover:text-gray-500 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-8 h-8" strokeWidth={2} />
        </button>

        {/* Header */}
        <h2
          className="text-[#333333] mb-4 text-center"
          style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 500, fontSize: '37.16px', lineHeight: '44px' }}
        >
          Choose your favorite topic
        </h2>

        <p
          className="text-[#333333] mb-12 text-center"
          style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 400, fontSize: '15.24px', lineHeight: '18px' }}
        >
          Select more than 5 topics to start quiz
        </p>

        {/* Topics Grid */}
        <div className="flex flex-wrap justify-center gap-[14px] md:gap-[20px] mb-12 max-w-2xl px-4">
          {TOPICS.map((topic) => {
            const isSelected = selectedTopics.includes(topic)

            if (isSelected) {
              return (
                <button
                  key={topic}
                  onClick={() => toggleTopic(topic)}
                  className="flex flex-row items-center justify-center"
                  style={{
                    padding: '0 0 0 8.18px',
                    gap: '13.63px',
                    height: '26.13px',
                    background: '#FCC822',
                  }}
                >
                  <span
                    className="text-black"
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontWeight: 500,
                      fontSize: '13.63px',
                      lineHeight: '104%'
                    }}
                  >
                    {topic}
                  </span>
                  <div
                    className="flex justify-center items-center h-full aspect-square"
                    style={{ background: '#000000' }}
                  >
                    <X size={14} color="#FFFFFF" strokeWidth={3} />
                  </div>
                </button>
              )
            }

            return (
              <button
                key={topic}
                onClick={() => toggleTopic(topic)}
                className="flex flex-row items-center justify-center"
                style={{
                  padding: '0 8.86px',
                  height: '26.58px',
                  background: '#D1D1D1',
                }}
              >
                <span
                  className="text-black"
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontWeight: 500,
                    fontSize: '14.77px',
                    lineHeight: '104%'
                  }}
                >
                  {topic}
                </span>
              </button>
            )
          })}
        </div>

        {/* Submit Button */}
        <div className="w-full flex justify-end max-w-2xl px-4 mt-6">
          <button
            onClick={handleSubmit}
            disabled={selectedTopics.length < 5}
            className="flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90"
            style={{
              width: '119.6px',
              height: '37.16px',
              background: 'linear-gradient(95.34deg, #FCC822 0%, #FFCD2E 100%)',
              boxShadow: '0px 10.4502px 23.2228px -6.96683px #FBE18F',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 500,
              fontSize: '13.93px',
              color: '#FFFFFF'
            }}
          >
            Start Quiz
          </button>
        </div>
      </div>
    </div>
  )
}
