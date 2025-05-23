import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';
import Swal from 'sweetalert2';

const UpdateGroup = () => {

    const loadedGroup = useLoaderData();
    const navigate = useNavigate();
    // const { user } = use(AuthContext);
    // console.log(loadedGroup);
    const { groupName, photo, description,
        startDate, category, meetingLocation,
        maxMembers, userName, userEmail, _id } = loadedGroup;

    const handleUpdateGroup = (e) => {
        e.preventDefault();
        // console.log('clk updd');
        const form = e.target;
        const formData = new FormData(form);

        const updatedGroup = Object.fromEntries(formData.entries());
        // console.log(updatedGroup);

        fetch(`https://assign10-b-ele-server.vercel.app/groups/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedGroup)
        })
            .then(res => res.json())
            .then(data => {
                // console.log(data);
                if (data.modifiedCount) {
                    Swal.fire({

                        icon: "success",
                        title: "Your Group has been updated",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })

    }

    // if user go incorrect route
    if (!groupName) {
        return navigate('*');
    }


    return (
        <div>
            <h1 className='text-3xl text-center font-bold'>Update Group</h1>

            {/* form section */}
            <div className='mt-5'>
                <form onSubmit={handleUpdateGroup}>
                    <div className='grid grid-cols-1 md:grid-cols-2 mx-auto w-10/12 gap-3'>

                        {/* Group Name */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Group Name</legend>
                            <input type="text" name='groupName' defaultValue={groupName}
                                className="input w-full" placeholder="Enter Group Name" />
                        </fieldset>

                        {/* Category */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Category</legend>
                            <select name="category" className="input w-full" defaultValue={category ? `${category}` : ""}>
                                <option value="" disabled >— Select a category —</option>
                                <option value="Drawing">Drawing</option>
                                <option value="Fishing">Fishing</option>
                                <option value="Running">Running</option>
                                <option value="Cooking">Cooking</option>
                                <option value="Reading">Reading</option>
                                <option value="Gaming">Gaming</option>
                            </select>
                        </fieldset>


                        {/* Description */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Photo</legend>
                            <input type="text" name='photo' defaultValue={photo}
                                className="input w-full" placeholder="Photo URL" />
                        </fieldset>



                        {/* Meeting Location */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Meeting Location</legend>
                            <input type="text" name='meetingLocation' defaultValue={meetingLocation}
                                className="input w-full" placeholder="Enter Meeting Location" />
                        </fieldset>

                        {/* Max Members */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Max Members</legend>
                            <input type="text" name='maxMembers' defaultValue={maxMembers}
                                className="input w-full" placeholder="Enter Max Members" />
                        </fieldset>


                        {/* Start Date */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Start Date</legend>
                            <input type="date" name='startDate' defaultValue={startDate}
                                className="input w-full" placeholder="Start Date" />
                        </fieldset>

                        {/* User Name */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">User Name</legend>
                            <input type="text" name='userName' readOnly defaultValue={userName}
                                className="input w-full" placeholder="User Name" />
                        </fieldset>

                        {/* User Email */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">User Email</legend>
                            <input type="text" name='userEmail' readOnly defaultValue={userEmail}
                                className="input w-full" placeholder="User Email" />
                        </fieldset>

                    </div>
                    <div className='w-10/12 mx-auto'>
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Description</legend>
                            {/* <input type="text" name='description' defaultValue={description}
                                className="input w-full" placeholder="Description" /> */}

                            <textarea name='description' defaultValue={description}
                                className="textarea w-full" placeholder="Description">

                            </textarea>
                        </fieldset>

                        <input type="submit" className='btn w-full mt-3' value="Update Group" />
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateGroup;