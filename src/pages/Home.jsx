import React from 'react';
import Banner from '../components/Banner';
import TrendingTips from '../components/TrendingTips';
import OurService from '../components/OurService';
import FrequentlyAskedQuestion from '../components/FrequentlyAskedQuestion';
import FeaturedGardeners from '../components/FeaturedGardeners';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <FeaturedGardeners></FeaturedGardeners>
            <TrendingTips></TrendingTips>
            <OurService></OurService>
            <FrequentlyAskedQuestion></FrequentlyAskedQuestion>
        </div>
    );
};

export default Home;