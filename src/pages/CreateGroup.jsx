import React, { use } from 'react';
import { AuthContext } from '../contexts/AuthContext';

const CreateGroup = () => {
    const { user } = use(AuthContext);


    const handleCreateGroup = (e) => {
        e.preventDefault();
        console.log('create group clk');
        const form = e.target;

        const formdata = new FormData(form);
        const newGroup = Object.fromEntries(formdata.entries());
        console.log(newGroup);
    }
    return (
        <div>
            <div className='text-center w-3/4 mx-auto mt-10'>
                <h1 className='text-3xl'>Create New Group</h1>
                <p>It is a long established fact that a reader will be distraceted by the
                    readable content of a page when looking at its layout. The point of
                    using Lorem Ipsum is that it has a more-or-less normal distribution
                    of letters, as opposed to using Content here.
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
                                <option value="Gaming">Foot Ball</option>
                            </select>
                        </fieldset>


                        {/* Description */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Description</legend>
                            <input type="text" name='description'
                                className="input w-full" placeholder="Description" />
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
                            <input type="text" name='userName' value={user?.displayName}
                                className="input w-full" placeholder="User Name" />
                        </fieldset>

                        {/* User Email */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">User Email</legend>
                            <input type="text" name='userEmail' value={user?.email}
                                className="input w-full" placeholder="User Email" />
                        </fieldset>

                    </div>
                    <div className='w-10/12 mx-auto'>
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Photo</legend>
                            <input type="text" name='photo'
                                className="input w-full" placeholder="Photo URL" />
                        </fieldset>
                        <input type="submit" className='btn w-full mt-3' value="Create Group" />
                    </div>
                </form>
            </div>

        </div>
    );
};

export default CreateGroup;