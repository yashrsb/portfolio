import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" style={{ padding: '100px 0', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <p style={{ color: 'var(--text-accent)', fontFamily: 'var(--font-mono)', marginBottom: '20px' }}>05. What's Next?</p>
                <h2 style={{ fontSize: 'clamp(40px, 5vw, 50px)', color: 'var(--text-primary)', marginBottom: '20px', fontWeight: 'bold' }}>Get In Touch</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fz-lg)', marginBottom: '50px' }}>
                    I'm currently looking for new opportunities in backend and distributed systems.
                    Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <a href="mailto:jane.doe@example.com" style={{
                    padding: '1.25rem 1.75rem',
                    border: '1px solid var(--text-accent)',
                    borderRadius: '4px',
                    color: 'var(--text-accent)',
                    fontSize: 'var(--fz-sm)',
                    fontFamily: 'var(--font-mono)',
                    display: 'inline-block',
                    marginBottom: '50px'
                }}>
                    Say Hello
                </a>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', fontSize: '24px' }}>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }}>
                        <FaGithub />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }}>
                        <FaLinkedin />
                    </a>
                    <a href="mailto:jane.doe@example.com" style={{ color: 'var(--text-secondary)' }}>
                        <FaEnvelope />
                    </a>
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
