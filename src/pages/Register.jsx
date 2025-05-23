import React, { use, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';
import Swal from 'sweetalert2';
import Header from '../components/Header';

const Register = () => {
    const { createUser, updateUser, setUser } = use(AuthContext);
    const [showPass, setShowPass] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();
    const location = useLocation();


    const handleRegister = (e) => {
        e.preventDefault();
        setErrorMessage('');
        const form = e.target;

        const email = form.email.value;
        const name = form.name.value;
        const photo = form.photo.value;
        const password = form.password.value;

        // password validation
        const upperCaseRegex = /(?=.*[A-Z])/;
        if (upperCaseRegex.test(password) === false) {
            setErrorMessage('Must have an Uppercase letter in the password')
            return;
        }
        const lowerCaseRegex = /(?=.*[a-z])/;
        if (lowerCaseRegex.test(password) === false) {
            setErrorMessage('Must have a Lowercase letter in the password')
            return;
        }
        const lengthSixRegex = /.{6,}/;
        if (lengthSixRegex.test(password) === false) {
            setErrorMessage('Password length must be at least 6 character ')
            return;
        }

        // console.log(email, password, name, photo);

        createUser(email, password)
            .then(result => {
                // console.log(result.user);
                const newUser = result.user;
                //user update
                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {
                        // console.log('user update successfully');
                        setUser({ ...newUser, displayName: name, photoURL: photo })
                        //navigate to home or desire

                        Swal.fire({
                            icon: "success",
                            title: "Register Successfully",
                            showConfirmButton: false,
                            timer: 1500
                        });

                        navigate(location?.state || '/');
                    }).catch(error => {
                        // console.log('error in userUpdate', error);
                        setUser(newUser);
                    })
            }).catch(error => {
                // console.log(error);
                setErrorMessage(error.message);
            })

    }



    return (
        <div>
            <Header></Header>
            <div className='p-2 md:p-0'>
                <div className="card bg-base-100 mt-5 
                        mx-auto w-full max-w-sm
                        shrink-0 shadow-xl">
                    <div className="card-body">

                        <h1 className="text-3xl text-[#00BF83] text-center font-bold">Register Now</h1>

                        <form onSubmit={handleRegister} className='fieldset'>
                            {/* name  */}
                            <label className="label">Name</label>
                            <input required name='name' type="text" className="input" placeholder="Name" />

                            {/* photo */}
                            <label className="label">Photo Url</label>
                            <input required name='photo' type="text" className="input" placeholder="Photo Url" />

                            {/* email */}
                            <label className="label">Email</label>
                            <input required name='email' type="email" className="input" placeholder="Email" />
                            <label className="label">Password</label>

                            {/* password */}
                            <div className='relative'>

                                <input
                                    required
                                    name='password'
                                    type={showPass ? 'text' : 'password'}
                                    className="input"
                                    placeholder="Password" />

                                <span
                                    onClick={() => { setShowPass(!showPass) }}
                                    className='btn btn-xs border-0 absolute top-2 right-6'>
                                    {
                                        showPass ? <FaEyeSlash size={18} /> : <FaEye size={18} />
                                    }


                                </span>

                            </div>

                            {errorMessage && <p className='text-red-500 text-xs'>{errorMessage}</p>}



                            <button className="btn btn-neutral mt-4">Register</button>


                        </form>

                        {/* <button onClick={handleGoogleLogin} className="btn bg-white text-black border-[#e5e5e5]">
                            <FcGoogle size={20}></FcGoogle>
                            Login with Google
                        </button> */}
                        <p>Already Have an Account please <Link className='underline text-blue-500' to='/login'>Login</Link></p>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;