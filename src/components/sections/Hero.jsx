import React from 'react';
import { motion } from 'framer-motion';
import { FaNodeJs, FaPython, FaAws, FaDatabase, FaServer, FaCode } from 'react-icons/fa';
import { SiMongodb, SiPostgresql, SiRedis, SiGo } from 'react-icons/si';

const Hero = () => {
    // Animation for staggered children
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section id="hero" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: 'var(--nav-height)' }}>
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                style={{ maxWidth: '1000px', margin: '0 0' }}
            >
                <motion.p variants={item} style={{ color: 'var(--text-accent)', fontFamily: 'var(--font-mono)', fontSize: 'var(--fz-md)', marginBottom: '20px' }}>
                    Hi, my name is
                </motion.p>
                <motion.h1 variants={item} style={{ fontSize: 'clamp(40px, 8vw, 80px)', fontWeight: 'bold', color: 'var(--text-primary)', lineHeight: 1.1, marginBottom: '10px' }}>
                    Jane Doe.
                </motion.h1>
                <motion.h2 variants={item} style={{ fontSize: 'clamp(30px, 5vw, 60px)', fontWeight: 'bold', color: 'var(--text-secondary)', lineHeight: 1.1, marginBottom: '20px' }}>
                    I build scalable backend systems.
                </motion.h2>
                <motion.p variants={item} style={{ maxWidth: '540px', color: 'var(--text-secondary)', fontSize: 'var(--fz-lg)', marginBottom: '50px' }}>
                    Senior Software Engineer specializing in Node.js, AWS, and Distributed Systems.
                    4+ years of experience building high-performance architectures that handle millions of requests.
                    Obsessed with clean code & performance optimization.
                </motion.p>

                <motion.div variants={item} style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '80px' }}>
                    <a href="#experience" style={{
                        padding: '1.25rem 1.75rem',
                        border: '1px solid var(--text-accent)',
                        borderRadius: '4px',
                        color: 'var(--text-accent)',
                        fontSize: 'var(--fz-sm)',
                        fontFamily: 'var(--font-mono)'
                    }}>
                        Check out my implementation details!
                    </a>
                    <a href="#projects" style={{
                        padding: '1.25rem 1.75rem',
                        backgroundColor: 'rgba(100, 255, 218, 0.1)',
                        borderRadius: '4px',
                        color: 'var(--text-accent)',
                        fontSize: 'var(--fz-sm)',
                        border: '1px solid transparent',
                        fontFamily: 'var(--font-mono)'
                    }}>
                        View Projects
                    </a>
                </motion.div>

                <motion.div variants={item} style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '20px',
                    borderTop: '1px solid var(--bg-tertiary)',
                    paddingTop: '30px'
                }}>

                    {/* Tech Stack Snapshot */}
                    <div>
                        <h3 style={{ fontSize: 'var(--fz-md)', color: 'var(--text-primary)', marginBottom: '15px', fontFamily: 'var(--font-mono)' }}>Tech Stack</h3>
                        <div style={{ display: 'flex', gap: '15px', fontSize: '24px', color: 'var(--text-secondary)' }}>
                            <FaNodeJs title="Node.js" />
                            <FaPython title="Python" />
                            <SiGo title="Go" />
                            <FaAws title="AWS" />
                            <SiMongodb title="MongoDB" />
                            <SiPostgresql title="PostgreSQL" />
                            <SiRedis title="Redis" />
                        </div>
                    </div>

                    {/* Highlights */}
                    <div>
                        <h3 style={{ fontSize: 'var(--fz-md)', color: 'var(--text-primary)', marginBottom: '15px', fontFamily: 'var(--font-mono)' }}>Highlights</h3>
                        <ul style={{ color: 'var(--text-secondary)', fontSize: 'var(--fz-sm)', lineHeight: '1.6' }}>
                            <li>🚀 4+ Years Experience</li>
                            <li>🏗️ 10+ Systems Designed</li>
                            <li>⚡ Millions of Requests/Day</li>
                        </ul>
                    </div>
                </motion.div>

            </motion.div>
        </section>
    );
};

export default Hero;
