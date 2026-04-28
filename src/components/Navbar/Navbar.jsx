import React, { useState } from 'react'
import Style from "./Navbar.module.css"

const Navbar = () => {
    // هوك عشان نفتح ونقفل المنيو في الموبايل
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-slate-950/95 border-b border-gray-600 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    
                    {/* 1. اللوجو - Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <div className="flex items-center gap-1 cursor-pointer">
                            <div className="w-10 h-10 bg-yellow-500 flex items-center justify-center rounded-sm">
                                <span className="text-black font-black text-xl">E</span>
                            </div>
                            <span className="text-xl font-extrabold tracking-tighter text-slate-100 ml-2">
                                ELTONBARY <span className="text-yellow-600 font-medium text-sm block -mt-1 uppercase tracking-widest">Construction</span>
                            </span>
                        </div>
                    </div>

                    {/* 2. اللينكات للشاشات الكبيرة - Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8 font-semibold text-slate-100">
                        <a href="#" className="hover:text-yellow-600 transition-colors">الرئيسية</a>
                        <a href="#" className="hover:text-yellow-600 transition-colors">خدماتنا</a>
                        <a href="#" className="hover:text-yellow-600 transition-colors">مشاريعنا</a>
                        <a href="#" className="hover:text-yellow-600 transition-colors">من نحن</a>
                        <button className="bg-slate-900 text-white px-6 py-2.5 rounded-sm hover:bg-yellow-500 hover:text-black transition-all duration-300 shadow-sm shadow-gray-200">
                            اطلب استشارة
                        </button>
                    </div>

                    {/* 3. زرار الموبايل - Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button 
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-yellow-500 focus:outline-none"
                        >
                            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* 4. المنيو بتاعة الموبايل - Mobile Menu Content */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-50 px-4 pt-2 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-300">
                    <a href="#" className="block px-3 py-3 text-base font-bold text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 rounded-md text-right">الرئيسية</a>
                    <a href="#" className="block px-3 py-3 text-base font-bold text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 rounded-md text-right">خدماتنا</a>
                    <a href="#" className="block px-3 py-3 text-base font-bold text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 rounded-md text-right">مشاريعنا</a>
                    <a href="#" className="block px-3 py-3 text-base font-bold text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 rounded-md text-right">من نحن</a>
                    <div className="pt-4">
                        <button className="w-full bg-yellow-500 text-black font-black py-4 rounded-md">اطلب استشارة</button>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar