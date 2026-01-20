import React from 'react';
import { motion } from 'framer-motion';
import skillsData from '../../data/skills.json';

const Skills = () => {
    return (
        <section id="skills" style={{ padding: '100px 0', maxWidth: '800px' }}>
            <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                style={{ fontSize: 'var(--fz-heading)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', marginBottom: '40px' }}
            >
                <span style={{ color: 'var(--text-accent)', marginRight: '10px', fontSize: 'var(--fz-xxl)' }}>04.</span>
                Skills & Proficiency
                <span style={{ height: '1px', background: 'var(--bg-tertiary)', flex: 1, marginLeft: '20px' }}></span>
            </motion.h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px' }}>
                {skillsData.map((category, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <h3 style={{ color: 'var(--text-accent)', marginBottom: '20px', fontFamily: 'var(--font-mono)', fontSize: 'var(--fz-lg)' }}>
                            {category.category}
                        </h3>
                        <ul style={{ color: 'var(--text-secondary)' }}>
                            {category.skills.map((skill) => (
                                <li key={skill.name} style={{ marginBottom: '15px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>{skill.name}</span>
                                        <span style={{ fontSize: 'var(--fz-xs)', fontFamily: 'var(--font-mono)', opacity: 0.7 }}>{skill.level}</span>
                                    </div>
                                    <div style={{ fontSize: 'var(--fz-xs)', marginTop: '5px' }}>
                                        {skill.note}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
