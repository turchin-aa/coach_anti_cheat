'use client'

import { signIn } from 'next-auth/react'
import { useState } from 'react'
import Link from 'next/link'
import api from '@lib/api'
import { z } from 'zod'

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        nickname: '',
        email: '',
        password: '',
        confirmPassword: '',
    })

    const [errors, setErrors] = useState({
        nickname: '',
        email: '',
        password: '',
        confirmPassword: '',
        general: '',
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

        if (errors[name as keyof typeof errors]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    const RegisterSchema = z
        .object({
            nickname: z.string().min(3, 'Nickname must be at least 3 characters'),
            email: z.string().email('Email is invalid'),
            password: z.string().min(6, 'Password must be at least 6 characters'),
            confirmPassword: z.string(),
        })
        .refine(data => data.password === data.confirmPassword, {
            message: 'Passwords should match!',
            path: ['confirmPassword'],
        })

    const validateForm = () => {
        try {
            RegisterSchema.parse(formData)
            setErrors({
                nickname: '',
                email: '',
                password: '',
                confirmPassword: '',
                general: '',
            })
            return true
        } catch (err) {
            if (err instanceof z.ZodError) {
                const fieldErrors = {
                    nickname: '',
                    email: '',
                    password: '',
                    confirmPassword: '',
                    general: '',
                }

                err.errors.forEach(error => {
                    const field = error.path[0] as keyof typeof fieldErrors
                    fieldErrors[field] = error.message
                })

                setErrors(fieldErrors)
            }
            return false
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        try {
            await api.post('/auth/register', {
                email: formData.email,
                username: formData.nickname,
                password: formData.password,
            })

            await signIn('credentials', {
                username: formData.nickname,
                password: formData.password,
                callbackUrl: '/',
            })
        } catch (error: any) {
            const message = error.response?.data?.message || 'Registration failed'
            setErrors(prev => ({ ...prev, general: message }))
        }
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-4">
            <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
                <h1 className="text-2xl font-bold mb-6 text-center">Create Account</h1>

                {errors.general && (
                    <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
                        {errors.general}
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4">
                    <div>
                        <label
                            htmlFor="nickname"
                            className="block mb-1 font-medium">
                            Nickname
                        </label>
                        <input
                            id="nickname"
                            name="nickname"
                            type="text"
                            value={formData.nickname}
                            onChange={handleChange}
                            className="w-full p-2 border rounded-md"
                            required
                        />
                        {errors.nickname && (
                            <p className="mt-1 text-sm text-red-600">{errors.nickname}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="email"
                            className="block mb-1 font-medium">
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full p-2 border rounded-md"
                            required
                        />
                        {errors.email && (
                            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block mb-1 font-medium">
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full p-2 border rounded-md"
                            required
                        />
                        {errors.password && (
                            <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="confirmPassword"
                            className="block mb-1 font-medium">
                            Confirm Password
                        </label>
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className="w-full p-2 border rounded-md"
                            required
                        />
                        {errors.confirmPassword && (
                            <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 px-4 bg-blue-500 text-white rounded-md hover:bg-blue-600">
                        Register
                    </button>
                </form>

                <div className="mt-6">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">Or register with</span>
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                        <button
                            onClick={() => signIn('github', { callbackUrl: '/' })}
                            type="button"
                            className="w-full py-2 px-4 bg-gray-800 text-white rounded-md hover:bg-gray-900">
                            GitHub
                        </button>
                        <button
                            onClick={() => signIn('google', { callbackUrl: '/' })}
                            type="button"
                            className="w-full py-2 px-4 bg-red-500 text-white rounded-md hover:bg-red-600">
                            Google
                        </button>
                    </div>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                        Already have an account?{' '}
                        <Link
                            href="/auth/signin"
                            className="text-blue-500 hover:text-blue-700">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
