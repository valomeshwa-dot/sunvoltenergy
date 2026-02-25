import { Link, useLocation } from 'react-router-dom';
import { Sun, Search, User, Menu } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Residential', path: '/residential' },
        { name: 'Commercial', path: '/commercial' },
        { name: 'Calculator', path: '/calculator' },
        { name: 'Blog', path: '/blog' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' }
    ];

    return (
        <header className="sticky top-0 z-50 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10 px-4 md:px-10 lg:px-40 py-4">
            <div className="flex items-center justify-between max-w-[1200px] mx-auto">
                <div className="flex items-center gap-8">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-background-dark">
                            <span className="material-symbols-outlined text-2xl font-bold filled-icon">wb_sunny</span>
                        </div>
                        <h2 className="text-xl font-bold tracking-tight">Sunvera Energy</h2>
                    </Link>
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.slice(1, 6).map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`text-sm font-semibold hover:text-primary transition-colors ${location.pathname === link.path ? 'text-primary' : 'text-slate-600 dark:text-slate-300'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden sm:flex items-center bg-primary/10 rounded-full px-4 py-2 border border-primary/20">
                        <Search className="text-primary size-5" />
                        <input
                            type="text"
                            className="bg-transparent border-none focus:ring-0 text-sm placeholder:text-slate-500 ml-2 w-32 lg:w-48"
                            placeholder="Search..."
                        />
                    </div>
                    <button className="flex items-center justify-center rounded-full size-10 bg-primary/20 text-primary hover:bg-primary hover:text-background-dark transition-all">
                        <User className="size-5" />
                    </button>
                    <button
                        className="md:hidden text-slate-600 dark:text-slate-300"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <Menu className="size-6" />
                    </button>
                </div>
            </div>
            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-background-dark border-b border-primary/10 p-4 space-y-4 shadow-xl">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsMenuOpen(false)}
                            className="block text-lg font-bold hover:text-primary"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </header>
    );
};

export default Header;
