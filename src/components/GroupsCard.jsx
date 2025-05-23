import React from 'react';
import { Link } from 'react-router';

const GroupsCard = ({ group }) => {
    const { groupName, photo, description, startDate, _id, maxMembers, userName } = group;
    return (
        <div className="card bg-base-100  shadow-sm dark:bg-gray-800 dark:text-white
        dark:border border-gray-500 dark:mb-5">
            <figure>
                <img className='w-full h-56'
                    src={photo}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{groupName}</h2>
                <div className='flex'>
                    <p>Group By: {userName}</p>
                    <p>Max Member: {maxMembers}</p>
                </div>
                <p>{description}</p>
                <div className="card-actions justify-between items-center">
                    <p className='font-semibold'>Start at: {startDate}</p>
                    <Link to={`/group/${_id}`}>
                        <button className="btn btn-primary">See More</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default GroupsCard;