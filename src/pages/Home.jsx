import React from 'react';
import { Link, useLoaderData } from 'react-router';
import GroupsCard from '../components/GroupsCard';
import Slider from '../components/Slider/Slider';
import { Typewriter } from 'react-simple-typewriter';
import { FaArrowRight } from 'react-icons/fa';
import { Tooltip } from 'react-tooltip';

const Home = () => {
    const ongoGroups = useLoaderData();
    // console.log(ongoGroups);




    return (
        <div className='dark:bg-gray-800 dark:text-white'>
            <div className='w-11/12 mx-auto'>

                {/* slider */}
                <section>
                    <Slider></Slider>
                </section>

                {/* ongoing groups */}

                <h1 className='text-3xl font-semibold text-center mt-8'>Ongoing Groups</h1>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-5 gap-5'>
                    {
                        ongoGroups?.map(ongoGroup => <GroupsCard
                            key={ongoGroup._id}
                            group={ongoGroup}
                        ></GroupsCard>)
                    }
                </div>

                {/* simple life  */}
                <section>
                    <div className="hero bg-base-200 md:p-8 my-10 rounded
                     dark:bg-gray-800 dark:text-white dark:border dark:border-gray-500">
                        <div className="hero-content md:w-[90%] flex-col lg:justify-between lg:gap-10 lg:flex-row">
                            <img
                                src="https://i.ibb.co/DPvYZSfV/hobbyyy.png"
                                className="w-full md:max-w-sm rounded-lg shadow-2xl"
                            />
                            <div>
                                <div>
                                    <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold">Life is simple in
                                        <span style={{ color: 'blue', fontWeight: 'bold' }}>
                                            {/* Style will be inherited from the parent element */}
                                            <Typewriter
                                                words={[' Fishing', ' Running', ' Booking', ' Cooking', ' Gaming']}
                                                loop={0}
                                                cursor
                                                cursorStyle=''
                                                typeSpeed={70}
                                                deleteSpeed={50}
                                                delaySpeed={1000}

                                            />
                                        </span>
                                    </h1>
                                </div>
                                <p className="py-6 text-gray-500 text-xl">
                                    Help us promote your hobby, no matter what it might be. Hobby can evergreen our Mind.
                                    {/* Help us promote your hobby, no matter what it might be. Hobby can evergreen our Mind. */}
                                </p>
                                <Link to='/createGroup'>
                                    <button className="btn btn-primary">Create Group</button>
                                </Link>

                            </div>
                        </div>
                    </div>
                </section>

                {/* why hobby ground */}
                <section>
                    <div className="hero bg-base-200 py-5 mb-10 dark:mb-0 rounded
                     dark:bg-gray-800 dark:text-white dark:border dark:border-gray-500">
                        <div className="hero-content text-center">
                            <div className="md:max-w-[80%]">
                                <h1 className="text-3xl md:text-5xl font-semibold">Why Hobby Ground?</h1>
                                <p className="py-6 text-justify md:text-center">
                                    Hobby Ground is currently Tralee & the local areas biggest hobby
                                    promoter. People can create and join hobby group, with bigger plans for the future. Our aim is to
                                    provide you with the most informative information for
                                    whatever hobby you are researching, no matter what it might
                                    be.
                                </p>
                                <Link to='/groups'>
                                    <button className="btn btn-primary w-20 my-anchor-element"><FaArrowRight size={20} /></button>
                                </Link>
                                <Tooltip anchorSelect=".my-anchor-element" place="top">
                                    See All Hobby Groups
                                </Tooltip>
                            </div>
                        </div>
                    </div>
                </section>

            </div>
        </div>

    );
};

export default Home;