import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import '../../styles/variables.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', path: '/#about' },
        { name: 'Experience', path: '/#experience' },
        { name: 'Projects', path: '/#projects' },
        { name: 'Contact', path: '/#contact' },
    ];

    const toggleMenu = () => setIsOpen(!isOpen);

    // Styles defined here or in a separate CSS module. 
    // Using inline/style object for simplicity in this artifact, or I can create a CSS file.
    // I will use direct style objects for now or standard CSS classes defined in index.css or a new file.
    // Actually, let's keep it simple with classes and I'll add a Navbar.css later if needed, 
    // but for now I'll use inline styles or just basic clean structure with global classes.
    // Let's use a style object for the dynamic parts.

    const navStyle = {
        height: 'var(--nav-height)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 24px',
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 100,
        backgroundColor: scrolled ? 'rgba(10, 25, 47, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        transition: 'var(--transition)',
        boxShadow: scrolled ? '0 10px 30px -10px rgba(2, 12, 27, 0.7)' : 'none',
    };

    return (
        <nav style={navStyle}>
            <div className="logo" style={{ color: 'var(--text-accent)', fontWeight: 'bold', fontSize: '1.5rem' }}>
                <NavLink to="/">P.</NavLink>
            </div>

            {/* Desktop Menu */}
            <ul style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-menu">
                {navLinks.map((link, index) => (
                    <motion.li
                        key={link.name}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <a href={link.path} style={{ color: 'var(--text-primary)', fontSize: 'var(--fz-sm)' }}>
                            <span style={{ color: 'var(--text-accent)', marginRight: '5px' }}>0{index + 1}.</span>
                            {link.name}
                        </a>
                    </motion.li>
                ))}
                <motion.li
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <a href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            border: '1px solid var(--text-accent)',
                            color: 'var(--text-accent)',
                            padding: '0.75rem 1rem',
                            borderRadius: '4px',
                            fontSize: 'var(--fz-sm)'
                        }}>
                        Resume
                    </a>
                </motion.li>
            </ul>

            {/* Mobile Menu Toggle - Implementation simplified for now, hidden on desktop via CSS typically */}
            {/* I will add a media query in styles later to handle responsive hiding */}
        </nav>
    );
};

export default Navbar;
