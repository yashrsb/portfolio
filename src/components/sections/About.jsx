import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" style={{ padding: '100px 0', maxWidth: '900px' }}>
            <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                style={{
                    fontSize: 'var(--fz-heading)',
                    color: 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '40px'
                }}
            >
                <span style={{ color: 'var(--text-accent)', marginRight: '10px', fontSize: 'var(--fz-xxl)' }}>01.</span>
                About Me
                <span style={{ height: '1px', background: 'var(--bg-tertiary)', flex: 1, marginLeft: '20px' }}></span>
            </motion.h2>

            <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '50px' }}>
                <div>
                    <p style={{ marginBottom: '20px', color: 'var(--text-secondary)' }}>
                        Hello! My name is Jane and I enjoy building things that live on the internet. My interest in backend engineering started back in 2018 when I tried to optimize a slow API and fell down the rabbit hole of distributed systems.
                    </p>
                    <p style={{ marginBottom: '20px', color: 'var(--text-secondary)' }}>
                        Fast-forward to today, and I’ve had the privilege of working at an <span style={{ color: 'var(--text-accent)' }}>advertising agency</span>, a <span style={{ color: 'var(--text-accent)' }}>start-up</span>, and a <span style={{ color: 'var(--text-accent)' }}>huge corporation</span>. My main focus these days is building accessible, inclusive products and digital experiences at Upstatement.
                    </p>

                    <h3 style={{ fontSize: 'var(--fz-xl)', color: 'var(--text-primary)', marginTop: '30px', marginBottom: '15px' }}>Engineering Philosophy</h3>
                    <ul style={{ color: 'var(--text-secondary)' }}>
                        <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                            <span style={{ color: 'var(--text-accent)', marginRight: '10px' }}>▹</span> Clarity over cleverness
                        </li>
                        <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                            <span style={{ color: 'var(--text-accent)', marginRight: '10px' }}>▹</span> Design for scale, optimize later
                        </li>
                        <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                            <span style={{ color: 'var(--text-accent)', marginRight: '10px' }}>▹</span> Observability is non-negotiable
                        </li>
                    </ul>
                </div>

                {/* Optional Image or "Outside Work" column */}
                <div>
                    <h3 style={{ fontSize: 'var(--fz-xl)', color: 'var(--text-primary)', marginBottom: '15px' }}>Outside Work</h3>
                    <ul style={{ color: 'var(--text-secondary)' }}>
                        <li style={{ marginBottom: '10px' }}>Content Creation (Blog)</li>
                        <li style={{ marginBottom: '10px' }}>Mentoring Juniors</li>
                        <li style={{ marginBottom: '10px' }}>System Design Study Group</li>
                    </ul>

                    <div style={{ marginTop: '30px', padding: '20px', border: '1px solid var(--text-accent)', borderRadius: '4px' }}>
                        <p style={{ color: 'var(--text-accent)', fontWeight: 'bold' }}>Currently Learning:</p>
                        <p style={{ color: 'var(--text-primary)' }}>Rust & WebAssembly</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
