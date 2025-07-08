import React from 'react';
import BannerSlider from '../components/HeroBanner';
import PetsCategory from '../components/PetsCategory';
import AdoptionCTA from '../components/AdoptionCTA';
import AboutUs from '../components/AboutUs';

const Home = () => {
    return (
        <div>
           <BannerSlider></BannerSlider>
           <PetsCategory></PetsCategory>
           <AdoptionCTA></AdoptionCTA>
           <AboutUs></AboutUs>
        </div>
    );
};

export default Home;