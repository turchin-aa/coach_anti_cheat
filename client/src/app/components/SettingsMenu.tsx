'use client'

import { signIn, signOut, useSession } from 'next-auth/react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import settingsImage from '../../assets/settings.png'

export default function SettingsMenu() {
    const [isOpen, setIsOpen] = useState(false)
    const { data: session, status } = useSession()

    const toggleMenu = () => {
        setIsOpen(prev => !prev)
    }

    const handleLogin = () => {
        signIn()
    }

    const handleLogout = () => {
        signOut()
    }

    return (
        <div className="relative">
            <button
                onClick={toggleMenu}
                className="bg-transparent border-0 cursor-pointer">
                <Image
                    src={settingsImage}
                    alt="Settings"
                    width={32}
                    height={32}
                />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white border rounded shadow-lg p-4 z-10">
                    <div className="flex flex-col gap-2">
                        {status === 'authenticated' ? (
                            <>
                                <span className="text-sm text-gray-600 px-4">
                                    {session.user?.email}
                                </span>

                                <Link href="/insights/">
                                    <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded">
                                        Solo Insights
                                    </button>
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded">
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={handleLogin}
                                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded">
                                    Login
                                </button>

                                <Link href="/auth/register">
                                    <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded">
                                        Register
                                    </button>
                                </Link>

                                <div className="px-4 py-2 text-sm text-gray-500">
                                    Дізнайся про додаткові функції платформи після реєстрації або
                                    входу
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
