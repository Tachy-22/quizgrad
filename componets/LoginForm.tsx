"use client"
import React, { useState } from 'react'
import Input from './ui/Input'
import Button from './ui/Button'

const LoginForm = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")



    return (
        <form  className=" w-full mx-auto flex flex-col ">
            <Input label="Email Address" placeholder="email@texample.com" value={email} type={"email"} />
            <Input label="Password" placeholder="************" value={password} type={"password"} />
            <div className="flex w-full  justify-between mt-10 text-quiz-dark-gray text-xs">
                <span className=" capitalize flex items-center gap-2 cursor-pointer hover:underline hover:underline-offset-4 hover:text-quiz-yellow/60 transition duration-300"> <input type="checkbox" /> Remember Me</span>
                <span className=" capitalize cursor-pointer  hover:underline hover:underline-offset-4 hover:text-quiz-yellow/60 transition duration-300">forgot password</span>

            </div>
            <div className="h-full w-full flex-1 flex gap-10 mt-16">
                <Button label='Login' classNames='text-sm px-8 py-3' />

                <Button variant='secondary' label='Signup' classNames='text-sm px-8  py36' />
            </div>
        </form>)
}

export default LoginForm