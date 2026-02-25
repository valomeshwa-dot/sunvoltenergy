import HeroSection from '../components/HeroSection';
import StatsGrid from '../components/StatsGrid';
import SolutionsSection from '../components/SolutionsSection';
import BenefitsSection from '../components/BenefitsSection';
import CTASection from '../components/CTASection';
import { motion } from 'framer-motion';

const Home = () => {
    const stats = [
        { value: '45%', label: 'Avg ROI', sublabel: 'Annualized Savings', icon: 'trending_up' },
        { value: '3-4yrs', label: 'Payback', sublabel: 'Fastest in Industry', icon: 'schedule' },
        { value: '25yrs', label: 'Warranty', sublabel: 'Performance Guarantee', icon: 'verified' },
        { value: '2.5t', label: 'CO2 Offset', sublabel: 'Per Year / 5kW', icon: 'eco' },
    ];

    const solutions = [
        {
            id: 'villa',
            title: 'Luxury Villas',
            description: 'Custom aesthetic solar integration for premium residences with smart monitoring.',
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1470&auto=format&fit=crop',
        },
        {
            id: 'apartments',
            title: 'Smart Apartments',
            description: 'Shared solar grids for high-rise living with individual billing solutions.',
            image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1335&auto=format&fit=crop',
        },
        {
            id: 'industrial',
            title: 'Industrial Plants',
            description: 'Heavy-duty solar infrastructure optimized for maximum power generation.',
            image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1470&auto=format&fit=crop',
        }
    ];

    const benefits = [
        {
            icon: 'savings',
            title: 'Zero Electricity Bills',
            description: 'Generate your own power and say goodbye to rising electricity tariffs forever.'
        },
        {
            icon: 'electric_bolt',
            title: 'Energy Independence',
            description: 'Store excess energy and keep your home powered even during grid outrages.'
        },
        {
            icon: 'auto_graph',
            title: 'Property Value Boost',
            description: 'Homes with solar installations sell faster and at a 4-6% premium.'
        }
    ];

    return (
        <div className="bg-brand-dark min-h-screen">
            <HeroSection
                badge="The Future of Energy is here"
                title="Power Your Future With Intelligent Solar"
                subtitle="Experience the next generation of solar technology. Premium solar solutions designed for maximum efficiency and elegant aesthetics."
                image="https://images.unsplash.com/photo-1509391366360-fe5bb584850a?q=80&w=1470&auto=format&fit=crop"
                primaryCTA={{ text: 'Get Your Quote', link: '/calculator' }}
                secondaryCTA={{ text: 'View Solutions', link: '/residential' }}
            />

            <div className="container mx-auto px-6 -mt-32 relative z-20">
                <StatsGrid stats={stats} />
            </div>

            <SolutionsSection
                title="Tailored Energy Solutions"
                subtitle="Whether it's your home, apartment, or factory, we have a specialized solar architecture for you."
                solutions={solutions}
            />

            <BenefitsSection
                title="Why Choose Sunvolt Architecture"
                subtitle="Engineered for Performance"
                benefits={benefits}
            />

            <CTASection
                title="Ready to Switch to the Sun?"
                subtitle="Join over 5,000+ happy customers who have optimized their energy consumption with Sunvolt."
                primaryCTA={{ text: 'Calculate Savings', link: '/calculator' }}
                secondaryCTA={{ text: 'Contact Us', link: '/contact' }}
                image="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1374&auto=format&fit=crop"
            />
        </div>
    );
};

export default Home;
