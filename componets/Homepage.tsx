import Image from 'next/image'
import React from 'react'
import Button from './ui/Button'
import Link from 'next/link'

const Homepage = () => {
  return (
    <div className='max-w-6xl mx-auto  h-full flex w-full'>
      <div className="  h-full w-full  flex flex-col justify-center gap-9 md:pl-20">
        <div className="  ">
          <h1 className='font-bold text-5xl leading-[1.2] text-foreground'>
            Learn <br />
            new concepts <br />
            for each question
          </h1>
        </div>
        <div className=" border-black/50 border-l-2 pl-4 text-quiz-dark-gray ">We help you prepare for exams and quizes </div>
        <div className="  flex flex-col md:flex-row gap-4 md:max-w-[70%">
          <Link href="/login" className="  w-full">
            <Button label="Start solving" classNames='w-full py-3' />
          </Link>
          <Link href="#" className="  w-full text-center flex justify-center items-center text-quiz-yellow hover:text-quiz-yellow/70 cursor-pointer ">
            Know more
          </Link >
        </div>
      </div>
      <div className="  h-full w-full flex justify-center items-center relative">
        <Image src="/svgs/hero-illustration.svg" alt="hero-image" fill />
      </div>
    </div>
  )
}

export default Homepage