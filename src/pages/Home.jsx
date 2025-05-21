import React from 'react';
import { useLoaderData } from 'react-router';
import GroupsCard from '../components/GroupsCard';
import Slider from '../components/Slider/Slider';

const Home = () => {
    const ongoGroups = useLoaderData();
    console.log(ongoGroups);
    return (
        <div>

            <section>
                <Slider></Slider>
            </section>

            {/* ongoing groups */}

            <h1 className='text-3xl font-semibold text-center mt-8'>Ongoing Groups</h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-5 gap-5'>
                {
                    ongoGroups.map(ongoGroup => <GroupsCard
                        key={ongoGroup._id}
                        group={ongoGroup}
                    ></GroupsCard>)
                }
            </div>

        </div>
    );
};

export default Home;