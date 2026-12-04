import React from 'react'
import { Globe, Users, Megaphone } from 'lucide-react'

const Footer = () => {
    return (
        <footer className='bg-[#F1F2F4] border-t border-gray-200 rounded-t-2xl px-6 md:px-16 lg:px-24 py-8'>

            <div className='max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8'>

                {/* Brand Section */}
                <div>
                    <h2 className='text-xl font-bold text-gray-900'>
                        CampusConnect
                    </h2>

                    <p className='mt-4 text-gray-600 text-sm md:text-base'>
                        © 2026 CampusConnect University Hub. All rights reserved.
                    </p>
                </div>


                {/* Footer Navigation */}
                <nav className='flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium text-gray-600'>

                    <a
                        href='/about'
                        className='hover:text-[#0B43C7] transition-colors'
                    >
                        About Us
                    </a>

                    <a
                        href='/support'
                        className='hover:text-[#0B43C7] transition-colors'
                    >
                        Support
                    </a>

                    <a
                        href='/terms'
                        className='hover:text-[#0B43C7] transition-colors'
                    >
                        Terms of Service
                    </a>

                    <a
                        href='/privacy'
                        className='hover:text-[#0B43C7] transition-colors'
                    >
                        Privacy Policy
                    </a>

                    <a
                        href='/contact'
                        className='hover:text-[#0B43C7] transition-colors'
                    >
                        Contact Support
                    </a>

                </nav>


                {/* Icons */}
                <div className='flex items-center gap-6 text-gray-600'>

                    <button
                        aria-label='Change language'
                        className='hover:text-[#0B43C7] transition-colors cursor-pointer'
                    >
                        <Globe className='w-6 h-6' />
                    </button>

                    <button
                        aria-label='Community'
                        className='hover:text-[#0B43C7] transition-colors cursor-pointer'
                    >
                        <Users className='w-6 h-6' />
                    </button>

                    <button
                        aria-label='Announcements'
                        className='hover:text-[#0B43C7] transition-colors cursor-pointer'
                    >
                        <Megaphone className='w-6 h-6' />
                    </button>

                </div>

            </div>

        </footer>
    )
}

export default Footer