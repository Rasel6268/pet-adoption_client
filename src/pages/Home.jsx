import React from 'react';
import BannerSlider from '../components/HeroBanner';
import PetsCategory from '../components/PetsCategory';
import AdoptionCTA from '../components/AdoptionCTA';

const Home = () => {
    return (
        <div>
           <BannerSlider></BannerSlider>
           <PetsCategory></PetsCategory>
           <AdoptionCTA></AdoptionCTA>
        </div>
    );
};

export default Home;