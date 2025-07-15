import React from 'react';
import BannerSlider from '../components/HeroBanner';
import PetsCategory from '../components/PetsCategory';
import AdoptionCTA from '../components/AdoptionCTA';
import AboutUs from '../components/AboutUs';
import SuccessStories from '../components/SuccessStories';
import AdoptionGuide from '../components/AdoptionGuide';
import useUserRole from '../hooks/useUserRole';


const Home = () => {
    
     return (
        <div>
           <BannerSlider></BannerSlider>
           <PetsCategory></PetsCategory>
           <AdoptionCTA></AdoptionCTA>
           <AboutUs></AboutUs>
           <SuccessStories></SuccessStories>
           <AdoptionGuide></AdoptionGuide>
        </div>
    );
};

export default Home;