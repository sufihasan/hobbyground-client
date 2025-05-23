import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loading from '../pages/Loading';

const Root = () => {
    const { state } = useNavigation();
    return (
        <div className=''>
            <Header></Header>
            <div className='min-h-[calc(100vh-330px)]'>
                {state == 'loading' ? <Loading></Loading> : <Outlet></Outlet>}
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;