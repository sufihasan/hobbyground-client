import React from 'react';
import { useLoaderData } from 'react-router';
import GroupsCard from '../components/GroupsCard';
import { AuthContext } from '../contexts/AuthContext';

const Groups = () => {

    const groups = useLoaderData();

    // console.log(groups);
    return (
        <div className='w-11/12 mx-auto'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5'>
                {
                    groups.map(group => <GroupsCard
                        key={group._id}
                        group={group}
                    ></GroupsCard>)
                }
            </div>
        </div>
    );
};

export default Groups;