import React from 'react'

const Footer = () => {
    return (
        <div className='bg-gray-900 text-gray-400'>
            <div className='px-4 pt-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-4'>
                <div>
                    <div className='grid grid-cols-2 gap-5 lg:col-span-4 md:grid-cols-4'>
                        {/* category 1 */}
                        <div>
                            <p className='font-medium tracking-wide text-gray-300'>Catogory</p>
                            <ul className='mt-2 space-y-2'>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>News</a></li>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>World</a></li>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>Games</a></li>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>References</a></li>
                            </ul>
                        </div>

                        {/* category 2 */}
                        <div>
                            <p className='font-medium tracking-wide text-gray-300'>Apples</p>
                            <ul className='mt-2 space-y-2'>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>Web</a></li>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>Ecommerce</a></li>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>Business</a></li>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>Entertainment</a></li>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>Portfolio</a></li>
                            </ul>
                        </div>

                        {/* category 3 */}
                        <div>
                            <p className='font-medium tracking-wide text-gray-300'>Cherry</p>
                            <ul className='mt-2 space-y-2'>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>Media</a></li>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>Brochure</a></li>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>NonProfit</a></li>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>Education</a></li>
                                <li><a href="/" className='text-gray-500 transition-colors duration-300 hover:text-orange-500'>Projects</a></li>
                            </ul>
                        </div>

                        {/* category 4 (subscribe section) */}
                        <div>
                            <p className='font-medium tracking-wide text-gray-300'>Subscribe for updates</p>
                            <p className='mt-2 text-sm text-gray-500'>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                                Get the latest news and updates directly in your inbox.
                            </p>
                            <div className='mt-4 flex'>
                                <input 
                                    type="email" 
                                    placeholder="Enter your email" 
                                    className='w-full px-3 py-2 text-sm text-gray-200 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-orange-500'
                                />
                                <button className='px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-r-lg hover:bg-orange-600 transition'>
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* bottom line and copyright */}
                <div className='mt-10 border-t border-gray-700 pt-5 text-center'>
                    <p className='text-sm text-gray-500'>
                        © {new Date().getFullYear()} YourCompany. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Footer
