import React from 'react'
import { useNavigate } from 'react-router-dom'
import { GraduationCap, Users, ShoppingBag } from 'lucide-react'
import { assets } from '../assets/assets'

const HeroSection = () => {
    const navigate = useNavigate()

    return (
        <section className='min-h-[calc(100vh-72px)] flex items-center bg-[#F8F9FC] px-6 md:px-16 lg:px-24 xl:px-32 py-16 lg:py-20'>

            <div className='w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center'>

                {/* Left Section */}
                <div className='flex flex-col items-start'>

                    {/* Partner Badge */}
                    <div className='flex items-center gap-2 bg-yellow-400/90 text-yellow-900 px-4 py-2 rounded-full text-sm font-medium mb-7'>
                        <GraduationCap className='w-4 h-4' />
                        <span>Official University Portal Partner</span>
                    </div>

                    {/* Heading */}
                    <h1 className='text-4xl sm:text-5xl lg:text-[58px] lg:leading-[1.08] font-bold tracking-tight text-[#0B43C7] max-w-xl'>
                        Your Entire Campus
                        <br />
                        Life,{' '}
                        <span className='text-[#8A6500]'>
                            Connected.
                        </span>
                    </h1>

                    {/* Description */}
                    <p className='mt-7 text-gray-600 text-base md:text-lg leading-7 max-w-xl'>
                        The ultimate hub for students. Find the perfect roommate,
                        trade textbooks, join club sports, and stay updated with
                        your campus social feed all in one place.
                    </p>

                    {/* CTA Buttons */}
                    <div className='flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 mt-9 w-full sm:w-auto'>

                        <button
                            onClick={() => navigate('/signup')}
                            className='flex items-center justify-center gap-2 bg-[#0B43C7] hover:bg-[#0838A8] text-white px-8 py-4 rounded-lg font-semibold text-lg transition cursor-pointer'
                        >
                            Join the Community
                            <Users className='w-5 h-5' />
                        </button>

                        <button
                            onClick={() => navigate('/market')}
                            className='flex items-center justify-center gap-2 bg-gray-200 hover:bg-gray-300 border border-gray-300 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition cursor-pointer'
                        >
                            Explore Marketplace
                            <ShoppingBag className='w-5 h-5' />
                        </button>

                    </div>

                    {/* Student Social Proof */}
                    <div className='flex items-center gap-4 mt-10'>

                        <div className='flex -space-x-3'>
                            <img
                                src={assets.student1}
                                alt='Student'
                                className='w-10 h-10 rounded-full border-2 border-white object-cover'
                            />

                            <img
                                src={assets.student2}
                                alt='Student'
                                className='w-10 h-10 rounded-full border-2 border-white object-cover'
                            />

                            <img
                                src={assets.student3}
                                alt='Student'
                                className='w-10 h-10 rounded-full border-2 border-white object-cover'
                            />
                        </div>

                        <p className='text-sm text-gray-600'>
                            Join{' '}
                            <span className='font-semibold text-gray-900'>
                                15,000+
                            </span>{' '}
                            students already active
                        </p>

                    </div>
                </div>


                {/* Right Section */}
                <div className='relative flex justify-center lg:justify-end'>

                    {/* Campus Image */}
                    <div className='relative w-full max-w-[580px]'>

                        <img
                            src={assets.campusHero}
                            alt='Campus'
                            className='w-full h-[360px] sm:h-[430px] lg:h-[480px] object-cover rounded-2xl shadow-2xl'
                        />

                        {/* Blue bottom overlay */}
                        <div className='absolute bottom-0 left-0 right-0 h-12 bg-blue-600/30 rounded-b-2xl'></div>


                        {/* Roommate Notification */}
                        <div className='absolute -left-4 md:-left-8 top-5 bg-white/95 backdrop-blur-sm shadow-lg rounded-xl px-4 py-3 flex items-center gap-3'>

                            <div className='bg-yellow-100 p-2 rounded-lg'>
                                <Users className='w-5 h-5 text-yellow-700' />
                            </div>

                            <div>
                                <p className='font-semibold text-sm text-gray-900'>
                                    New Roommate Match!
                                </p>

                                <p className='text-xs text-gray-600'>
                                    Chemistry Major, 2nd Year
                                </p>
                            </div>

                        </div>


                        {/* Marketplace Notification */}
                        <div className='absolute right-3 bottom-10 bg-white/90 backdrop-blur-sm shadow-lg rounded-xl px-4 py-3 flex items-center gap-3'>

                            <div className='bg-blue-100 p-2 rounded-lg'>
                                <ShoppingBag className='w-5 h-5 text-blue-700' />
                            </div>

                            <div>
                                <p className='font-semibold text-sm text-gray-900'>
                                    Physics Textbook
                                </p>

                                <p className='text-sm font-bold text-[#0B43C7]'>
                                    $45.00 · Just Listed
                                </p>
                            </div>

                        </div>

                    </div>
                </div>

            </div>
        </section>
    )
}

export default HeroSection