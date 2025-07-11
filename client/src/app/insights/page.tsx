import { getServerSession } from 'next-auth'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import React from 'react'

import { authOptions } from '../api/auth/[...nextauth]/options'
import Header from '../components/Header'

async function Home() {
    const session = await getServerSession(authOptions)

    if (!session) {
        redirect('/auth/signin')
    }

    return (
        <>
            <Header />
            <main
                style={{ backgroundColor: '#5ca4dc' }}
                className="min-h-screen from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-8">
                <div className="max-w-6xl w-full">
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
                        <Link
                            href="/insights/game-info"
                            className="group flex flex-col h-full">
                            <div className="relative overflow-hidden bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col flex-grow">
                                <div className="absolute inset-0 bg-gradient-to-br from-[#3773ab] to-[#2a5a8a] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
                                <div className="p-10 text-center flex flex-col flex-grow">
                                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#3773ab] to-[#2a5a8a] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                        <svg
                                            className="w-10 h-10 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                            />
                                        </svg>
                                    </div>
                                    <h2 className="text-3xl font-bold text-gray-800 mb-4 group-hover:text-[#3773ab] transition-colors duration-300">
                                        Інформація про партію
                                    </h2>
                                    <p className="text-gray-600 text-lg leading-relaxed flex-grow">
                                        Аналізуйте статистику гравців: показники по партіях,
                                        інформацію про акаунти та виявлення можливого чітерства.
                                    </p>
                                </div>
                            </div>
                        </Link>

                        <Link
                            href="/insights/user-info"
                            className="group flex flex-col h-full">
                            <div className="relative overflow-hidden bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col flex-grow">
                                <div className="absolute inset-0 bg-gradient-to-br from-[#3773ab] to-[#2a5a8a] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
                                <div className="p-10 text-center flex flex-col flex-grow">
                                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#3773ab] to-[#2a5a8a] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                        <svg
                                            className="w-10 h-10 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                            />
                                        </svg>
                                    </div>
                                    <h2 className="text-3xl font-bold text-gray-800 mb-4 group-hover:text-[#3773ab] transition-colors duration-300">
                                        Інформація про гравця
                                    </h2>
                                    <p className="text-gray-600 text-lg leading-relaxed flex-grow">
                                        Перевірте повну інформацію про гравця: дані профілю,
                                        статистику акаунта, загальний час гри та детальний аналіз
                                        останніх рейтингових партій.
                                    </p>
                                </div>
                            </div>
                        </Link>

                        <Link
                            href="/insights/all-games"
                            className="group flex flex-col h-full">
                            <div className="relative overflow-hidden bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col flex-grow">
                                <div className="absolute inset-0 bg-gradient-to-br from-[#3773ab] to-[#2a5a8a] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
                                <div className="p-10 text-center flex flex-col flex-grow">
                                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#3773ab] to-[#2a5a8a] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                        <svg
                                            className="w-10 h-10 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                            />
                                        </svg>
                                    </div>
                                    <h2 className="text-3xl font-bold text-gray-800 mb-4 group-hover:text-[#3773ab] transition-colors duration-300">
                                        Інформація про останні ігри гравця
                                    </h2>
                                    <p className="text-gray-600 text-lg leading-relaxed flex-grow">
                                        Перевірте інформацію про останні 20 ігор гравця: імена
                                        учасників, колір переможця, тип і час гри, а також посилання
                                        на гру для аналізу.
                                    </p>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Home
