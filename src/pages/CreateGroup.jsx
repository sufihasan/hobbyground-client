import React, { use } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import Swal from 'sweetalert2';

const CreateGroup = () => {
    const { user } = use(AuthContext);


    const handleCreateGroup = (e) => {
        e.preventDefault();
        // console.log('create group clk');
        const form = e.target;

        const formdata = new FormData(form);
        const newGroup = Object.fromEntries(formdata.entries());
        // console.log(newGroup);

        fetch('https://assign10-b-ele-server.vercel.app/groups', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newGroup)

        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    Swal.fire({

                        icon: "success",
                        title: "Your Group has been created",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
                // console.log('after adding to db', data);

            })

    }
    return (
        <div className='w-11/12 mx-auto mb-5'>
            <div className='text-justify md:text-center md:w-3/4 mx-auto mt-10'>
                <h1 className='text-3xl text-center'>Create New Group</h1>
                <p className='mt-1'>As a member you can create group.You can set group information by the blew form.
                    People can join your group. Now it is easy to make group just a click. Its save time and money.
                </p>
            </div>

            {/* form section */}
            <div className='mt-5'>
                <form onSubmit={handleCreateGroup}>
                    <div className='grid grid-cols-1 md:grid-cols-2 mx-auto w-10/12 gap-3'>

                        {/* Group Name */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Group Name</legend>
                            <input type="text" name='groupName'
                                className="input w-full" placeholder="Enter Group Name" />
                        </fieldset>

                        {/* Category */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Category</legend>
                            <select name="category" className="input w-full" defaultValue="">
                                <option value="" disabled >— Select a category —</option>
                                <option value="Drawing">Drawing</option>
                                <option value="Fishing">Fishing</option>
                                <option value="Running">Running</option>
                                <option value="Cooking">Cooking</option>
                                <option value="Reading">Reading</option>
                                <option value="Gaming">Gaming</option>
                            </select>
                        </fieldset>

                        {/* des */}
                        {/* Description */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Photo</legend>
                            <input type="text" name='photo'
                                className="input w-full" placeholder="Photo URL" />
                        </fieldset>

                        {/* Meeting Location */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Meeting Location</legend>
                            <input type="text" name='meetingLocation'
                                className="input w-full" placeholder="Enter Meeting Location" />
                        </fieldset>

                        {/* Max Members */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Max Members</legend>
                            <input type="text" name='maxMembers'
                                className="input w-full" placeholder="Enter Max Members" />
                        </fieldset>


                        {/* Start Date */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Start Date</legend>
                            <input type="date" name='startDate'
                                className="input w-full" placeholder="Start Date" />
                        </fieldset>

                        {/* User Name */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">User Name</legend>
                            <input type="text" name='userName' readOnly value={user?.displayName || ''}
                                className="input w-full" placeholder="User Name" />
                        </fieldset>

                        {/* User Email */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">User Email</legend>
                            <input type="text" name='userEmail' readOnly value={user?.email || ''}
                                className="input w-full" placeholder="User Email" />
                        </fieldset>

                    </div>

                    {/* pho */}
                    <div className='w-10/12 mx-auto'>
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Description</legend>
                            {/* <input type="text" name='description'
                                className="input w-full" placeholder="Description" /> */}
                            <textarea name='description'
                                className="textarea w-full" placeholder="Description"></textarea>
                        </fieldset>
                        <input type="submit" className='btn w-full mt-3' value="Create Group" />
                    </div>

                </form>
            </div>

        </div>
    );
};

export default CreateGroup;