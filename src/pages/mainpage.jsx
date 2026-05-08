import React from 'react';
import Header from '../components/header';
import Banner from '../components/banner';
import Collections from '../components/collections';
import Footer from '../components/footer';


const MainPage = () => {

    return (
        <div>   
          <Header />
            <Banner />
            <Collections />
            <Footer />
        </div>
    );
}       
export default MainPage;