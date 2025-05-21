import React, { use, useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';

const MyGroup = () => {
    const { user } = use(AuthContext);
    const groups = useLoaderData();
    const [showGroups, setShowGroups] = useState();
    console.log(user?.email);
    console.log(groups);

    useEffect(() => {
        const filterGrops = groups.filter(grp => grp.userEmail == user?.email);
        setShowGroups(filterGrops);
    }, [groups, user?.email])

    console.log(showGroups);

    return (
        <div>
            my groups

            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>
                                No
                            </th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Favorite Color</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}

                        {
                            showGroups?.map((showGroup, index) => <tr>
                                <th>
                                    {index + 1}
                                </th>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle h-12 w-12">
                                                <img
                                                    src={showGroup?.photo}
                                                    alt="user photo" />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-bold">{showGroup?.groupName}</div>
                                            <div className="text-sm opacity-50">Start at: {showGroup?.startDate}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    {user?.email}
                                </td>
                                <td>Purple</td>
                                <th className='flex gap-2'>
                                    <button className="btn  btn-xs">V</button>
                                    <button className="btn  btn-xs">E</button>
                                    <button onClick={() => handleUserDelete(user._id)} className="btn  btn-xs">X</button>
                                </th>
                            </tr>)
                        }

                    </tbody>

                </table>
            </div>
        </div>
    );
};

export default MyGroup;