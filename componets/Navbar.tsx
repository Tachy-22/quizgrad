import Image from 'next/image'
import React from 'react'
import Button from './ui/Button'
import Link from 'next/link'

const Navbar = () => {
    return (
        <nav className='px-4 w-full pt-4 pb-3 max-w-6xl mx-auto flex items-end border-b border-quiz-light-gray mb-2'>

            <div className="h-full w-full ">
                <Image alt="quizgrad_logo" width={"135"} height={"35"} src="/svgs/logo.svg" />
            </div>
            <div className="h-full w-full flex items-center">
                <div className="h-full w-full flex justify-between items-center ">
                    <Link href={"/"} className='w-full hover:text-quiz-light-gray text-quiz-dark-gray transition duration-300'>How it works</Link>
                    <Link href={"/"} className='w-full hover:text-quiz-light-gray text-quiz-dark-gray transition duration-300'> Features</Link>
                    <Link href={"/"} className='w-full hover:text-quiz-light-gray text-quiz-dark-gray transition duration-300'> About us</Link>
                </div>
                <Link href={"/login"} className="h-full w-full flex-1">
                    <Button variant='secondary' label='Login' classNames='text-sm px-[1.25rem]' />
                </Link>

            </div>

        </nav>
    )
}

export default Navbar