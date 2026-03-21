"use client"
import React, { useState } from 'react'
import Input from './ui/Input'
import Button from './ui/Button'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'

const LoginForm = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const { login } = useAuth()
    const router = useRouter()

    const handleSubmit = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!email || !password) return;

        setLoading(true)
        const result = await login(email, password);

        if (result.success) {
            router.push(`/${result.uid}`);
        } else {
            alert(result.error || "Authentication failed");
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className=" w-full mx-auto flex flex-col ">
            <Input
                label="Email Address"
                placeholder="email@texample.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type={"email"}
            />
            <div className='mt-4'>
                <Input
                    label="Password"
                    placeholder="************"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type={"password"}
                />
            </div>
            <div className="flex w-full  justify-between mt-10 text-quiz-dark-gray text-xs">
                <span className=" capitalize flex items-center gap-2 cursor-pointer hover:underline hover:underline-offset-4 hover:text-quiz-yellow/60 transition duration-300">
                    <input type="checkbox" /> Remember Me
                </span>
                <span className=" capitalize cursor-pointer  hover:underline hover:underline-offset-4 hover:text-quiz-yellow/60 transition duration-300">
                    forgot password
                </span>
            </div>
            <div className="h-full w-full flex-1 flex gap-10 mt-16">
                <Button
                    label={loading ? 'Please wait...' : 'Login'}
                    classNames='text-sm px-8 py-3 text-nowrap'
                    onClick={() => handleSubmit()}
                />
                <Button
                    variant='secondary'
                    label={loading ? 'Please wait...' : 'Signup'}
                    classNames='text-sm px-8 py-3 text-nowrap'
                    onClick={() => handleSubmit()}
                />
            </div>
        </form>
    )
}

export default LoginForm