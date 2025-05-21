import React, { use, useEffect, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';
import Swal from 'sweetalert2';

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

    const handleGroupDelete = (id) => {
        // console.log(id);

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {

                fetch(`http://localhost:3000/groups/${id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        // console.log(data);
                        if (data.deletedCount) {

                            const remaingGrops = showGroups.filter(grp => grp._id !== id);
                            setShowGroups(remaingGrops);

                            Swal.fire({
                                title: "Deleted!",
                                text: "Your Group has been deleted.",
                                icon: "success"
                            });
                        }
                    })

            }
        });

    }

    return (
        <div className='mt-8'>


            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>
                                No
                            </th>
                            <th>Name</th>

                            <th>Category</th>
                            <th>Members</th>
                            <th>Meeting Location</th>
                            <th>Action</th>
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
                                    {showGroup?.category}
                                </td>
                                <td>{showGroup?.maxMembers}</td>
                                <td>{showGroup?.meetingLocation}</td>
                                <th className='flex gap-2'>
                                    <div className="join join-vertical gap-2">
                                        {/* <button className="btn join-item">Button</button> */}
                                        <Link to={`/updateGroup/${showGroup?._id}`}>
                                            <button className="btn join-item">Update</button>
                                        </Link>
                                        <button onClick={() => handleGroupDelete(showGroup._id)} className="btn join-item">Delete</button>
                                    </div>
                                    {/* <button className="btn  btn-xs">V</button>
                                    <button className="btn  btn-xs">E</button>
                                    <button onClick={() => handleUserDelete(user._id)} className="btn  btn-xs">X</button> */}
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