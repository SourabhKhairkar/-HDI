import React from 'react'
import assets from '../../assets/Image/Hero.png'
const Hero = () => {
    return (

        <><main className='bg-white dark:bg-gray-950 dark:text-white duration-300'>

            <div className="container min-h-[620px] flex mt-10 sm:mt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 place-items-center ">
                    {/* Image Section */}
                    <div data-aos="zoom-in" className='order-1 sm order-2 relative' >
                        <img src={assets} alt="" />
                        <div data-aos="slide-right data-delay-300" className='bg-white dark:bg-gray-900 px-4 py-2 rounded-xl shadow-md absolute -bottom-5 right-0 sm:-right-8'>
                            <p>
                                ⭐ Projects 
                            </p>
                            <h1 className='font-bold '>
                                600+ <span className='font-normal '> Done</span>
                            </h1>
                        </div>
                    </div>

                    {/* Text Content Section */}
                    <div className='space-y-5 order-2 sm:order-1 xl:pr-40'>
                        <h1 data-aos= "fade-up" className='text-4xl sm:text-5xl font-semibold'>
                            Building Brands In the {""}<span className='text-primaryGreen'>Digital Agency</span>
                        </h1>
                        <p data-aos= "fade-up" data-aos-delay="300" >Your partner is navigating the ever evolving landscape of Digital Marketing. From Conceptulization to execution, we craft tailored solutions that drive results and elevate your brand to new Hights </p>
                        <button data-aos= "fade-up" data-aos-delay="500" className='btn-primary'>Get Started</button>
                    </div>

                </div>
            </div>
        </main>
        </>
    )
}

export default Hero