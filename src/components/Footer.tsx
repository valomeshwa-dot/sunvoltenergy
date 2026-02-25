import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const sections = [
        {
            title: 'Solutions',
            links: [
                { name: 'Residential Solar', path: '/residential' },
                { name: 'Commercial Systems', path: '/commercial' },
                { name: 'EV Charging', path: '/services' },
                { name: 'Energy Storage', path: '/services' }
            ]
        },
        {
            title: 'Resources',
            links: [
                { name: 'Solar Calculator', path: '/calculator' },
                { name: 'Government Subsidies', path: '/residential' },
                { name: 'FAQs', path: '/about' },
                { name: 'Case Studies', path: '/projects' }
            ]
        },
        {
            title: 'Company',
            links: [
                { name: 'About Us', path: '/about' },
                { name: 'Meet the Team', path: '/about' },
                { name: 'Contact Support', path: '/contact' },
                { name: 'Careers', path: '/careers' }
            ]
        }
    ];

    return (
        <footer className="bg-brand-dark pt-32 pb-12 relative overflow-hidden border-t border-white/5">
            {/* Top Glow Accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-400/50 to-transparent"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
                    {/* Brand Meta */}
                    <div className="lg:col-span-5">
                        <Link to="/" className="flex items-center gap-3 mb-8 group">
                            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-yellow-600 rounded-2xl flex items-center justify-center shadow-2xl group-hover:rotate-12 transition-transform duration-500">
                                <span className="material-symbols-outlined text-brand-dark filled-icon text-2xl">solar_power</span>
                            </div>
                            <span className="text-3xl font-black tracking-tighter text-white">
                                SUN<span className="text-amber-400">VOLT</span>
                            </span>
                        </Link>
                        <p className="text-xl text-gray-400 leading-relaxed mb-10 max-w-md">
                            Architecting the future of sustainable energy with premium solar infrastructure and smart grid intelligence.
                        </p>
                        <div className="flex gap-6">
                            {['facebook', 'instagram', 'linkedin', 'x'].map((social) => (
                                <motion.a
                                    key={social}
                                    href="#"
                                    whileHover={{ y: -5, scale: 1.1 }}
                                    className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-gray-400 hover:text-amber-400 hover:border-amber-400 transition-all duration-300"
                                >
                                    <i className={`fab fa-${social} text-xl`}></i>
                                    {/* Using Material symbols as fallback for icons if font-awesome is missing */}
                                    <span className="material-symbols-outlined text-xl">share</span>
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-12">
                        {sections.map((section) => (
                            <div key={section.title}>
                                <h4 className="text-white font-black text-lg uppercase tracking-[0.2em] mb-8">{section.title}</h4>
                                <ul className="space-y-4">
                                    {section.links.map((link) => (
                                        <li key={link.name}>
                                            <Link
                                                to={link.path}
                                                className="text-gray-400 hover:text-amber-400 transition-colors duration-300 flex items-center gap-2 group"
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full bg-amber-400/0 group-hover:bg-amber-400 transition-all duration-300"></span>
                                                <span className="text-lg font-medium">{link.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-gray-500 font-medium text-sm">
                        © {currentYear} Sunvolt Solar Systems Private Limited. All rights reserved.
                    </div>
                    <div className="flex gap-10 text-sm font-bold text-gray-400">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>

            {/* Background Aesthetic */}
            <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 w-[800px] h-[800px] bg-amber-500/5 blur-[200px] rounded-full"></div>
        </footer>
    );
};

export default Footer;
