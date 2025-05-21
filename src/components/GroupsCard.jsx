import React from 'react';

const GroupsCard = ({ group }) => {
    const { groupName, photo, description, startDate } = group;
    return (
        <div className="card bg-base-100 w-96 shadow-sm">
            <figure>
                <img className='w-full h-56'
                    src={photo}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{groupName}</h2>

                <p>{description}</p>
                <div className="card-actions justify-between items-center">
                    <p className='font-semibold'>Start at: {startDate}</p>
                    <button className="btn btn-primary">See More</button>
                </div>
            </div>
        </div>
    );
};

export default GroupsCard;