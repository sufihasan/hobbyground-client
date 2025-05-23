import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import ErrorPage from './ErrorPage';


const GroupDetails = () => {
    const navigate = useNavigate();
    const loadedData = useLoaderData();
    const { groupName, photo, description,
        startDate, category, meetingLocation,
        maxMembers, userName, userEmail } = loadedData;
    // const { groupName } = loadedData;
    // console.log(groupName);
    // console.log(loadedData);

    // if user go incorrect route
    if (!groupName) {
        return navigate('*');
    }

    const today = new Date().toISOString().split("T")[0];

    return (
        <div className='w-11/12 mx-auto mb-8'>
            <h1 className='text-3xl font-semibold text-center mb-4'>Group Details</h1>
            <div className="hero bg-base-200 md:p-3">
                <div className="hero-content gap-5 flex-col lg:justify-between lg:flex-row">
                    <img
                        src={photo}
                        className="md:w-full lg:w-[40%] lg:h-80 rounded-lg shadow-2xl"
                    />
                    <div>

                        <h1 className="text-2xl font-semibold ">Group name: {groupName}</h1>

                        <div className='flex my-3'>
                            <p className='mr-3'><span className='font-semibold'>Create By:</span> {userName}</p>
                            <p ><span className='font-semibold'>Author Email:</span> {userEmail}</p>

                        </div>

                        <p className=''><span className='font-semibold'>Meeting Location:</span> {meetingLocation}</p>

                        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 my-3'>
                            <p ><span className='font-semibold'>Category:</span> {category}</p>
                            <p ><span className='font-semibold'>Max Member:</span> {maxMembers}</p>
                            <p ><span className='font-semibold'>Start Date:</span> {startDate}</p>
                        </div>

                        <p className="mb-4">
                            <span className='font-semibold'>Description:</span> {description}
                        </p>

                        {
                            startDate >= today ? <button className="btn btn-primary">Join Group</button>
                                : <span className="text-error font-semibold">Group is no longer active</span>
                        }

                    </div>
                </div>
            </div>
        </div>
    );
};

export default GroupDetails;