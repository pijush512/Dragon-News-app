import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Header from '../Components/Header';
import LatestNews from '../Components/LatestNews/LatestNews';
import Navbar from '../Components/Navbar';
import LeftAside from './LeftAside';
import RightAside from './RightAside';
import Loading from '../Page/Loading';

const HomeLayout = () => {
  const { state } = useNavigation();
  return (
    <div>
      <header>
        <Header></Header>
        {import.meta.env.VITE_name}
        <section className='w-11/12 mx-auto my-5'>
          <LatestNews></LatestNews>
        </section>
        <nav className='w-11/12 mx-auto my-5'>
          <Navbar></Navbar>
        </nav>
      </header>
      <main className='w-11/12 mx-auto my-5 grid grid-cols-12 gap-10'  >
        <aside className='col-span-3 sticky top-0 h-fit'>
          <LeftAside></LeftAside>
        </aside>


        <div className="main col-span-6">
          {state == "loading" ? < Loading /> : <Outlet></Outlet>}

        </div>
        <aside className='col-span-3 sticky top-0 h-fit'>
          <RightAside></RightAside>
        </aside>
      </main >
    </div >
  );
};

export default HomeLayout;