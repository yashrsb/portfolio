import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaChevronUp, FaBriefcase, FaCalendar, FaLayerGroup } from 'react-icons/fa';
import experienceData from '../../data/experience.json';

const Experience = () => {
    // State to track expanded company
    const [expandedCompany, setExpandedCompany] = useState(experienceData[0].id);

    const toggleCompany = (id) => {
        setExpandedCompany(expandedCompany === id ? null : id);
    };

    return (
        <section id="experience" style={{ padding: '100px 0', maxWidth: '1000px' }}>
            <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                style={{ fontSize: 'var(--fz-heading)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', marginBottom: '40px' }}
            >
                <span style={{ color: 'var(--text-accent)', marginRight: '10px', fontSize: 'var(--fz-xxl)' }}>02.</span>
                Experience
                <span style={{ height: '1px', background: 'var(--bg-tertiary)', flex: 1, marginLeft: '20px' }}></span>
            </motion.h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {experienceData.map((job) => (
                    <CompanyCard
                        key={job.id}
                        job={job}
                        isExpanded={expandedCompany === job.id}
                        onToggle={() => toggleCompany(job.id)}
                    />
                ))}
            </div>
        </section>
    );
};

const CompanyCard = ({ job, isExpanded, onToggle }) => {
    return (
        <div style={{ border: '1px solid var(--bg-tertiary)', borderRadius: '8px', overflow: 'hidden', backgroundColor: 'var(--bg-secondary)' }}>
            <div
                onClick={onToggle}
                style={{
                    padding: '20px',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: isExpanded ? 'rgba(100, 255, 218, 0.05)' : 'transparent',
                    transition: 'var(--transition)'
                }}
            >
                <div>
                    <h3 style={{ fontSize: 'var(--fz-xl)', color: 'var(--text-primary)', marginBottom: '5px' }}>
                        {job.role} <span style={{ color: 'var(--text-accent)' }}>@ {job.company}</span>
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fz-xs)', display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><FaCalendar /> {job.duration}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><FaBriefcase /> {job.domain}</span>
                    </p>
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                    {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                </div>
            </div>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div style={{ padding: '20px', borderTop: '1px solid var(--bg-tertiary)' }}>
                            <p style={{ marginBottom: '15px', color: 'var(--text-secondary)' }}>
                                <strong style={{ color: 'var(--text-accent)' }}>Core Responsibilities:</strong>
                                <ul style={{ listStyle: 'disc', marginLeft: '20px', marginTop: '10px' }}>
                                    {job.responsibilities.map((resp, idx) => (
                                        <li key={idx} style={{ marginBottom: '5px' }}>{resp}</li>
                                    ))}
                                </ul>
                            </p>

                            <h4 style={{ color: 'var(--text-primary)', marginTop: '30px', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <FaLayerGroup /> Key Projects
                            </h4>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                {job.projects.map((project, idx) => (
                                    <ProjectBlock key={idx} project={project} />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const ProjectBlock = ({ project }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={{ border: '1px solid var(--bg-tertiary)', borderRadius: '6px', backgroundColor: 'var(--bg-primary)' }}>
            <div
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    padding: '15px',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}
            >
                <h5 style={{ fontSize: 'var(--fz-md)', color: 'var(--text-primary)' }}>{project.name}</h5>
                <span style={{ fontSize: 'var(--fz-xs)', color: 'var(--text-accent)', border: '1px solid var(--text-accent)', padding: '2px 8px', borderRadius: '12px' }}>
                    {isOpen ? 'Close' : 'View Details'}
                </span>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                    >
                        <div style={{ padding: '0 15px 15px 15px', color: 'var(--text-secondary)', fontSize: 'var(--fz-sm)' }}>
                            <div style={{ marginBottom: '10px' }}>
                                <strong style={{ color: 'var(--text-primary)' }}>Problem:</strong> {project.problem}
                            </div>
                            <div style={{ marginBottom: '10px' }}>
                                <strong style={{ color: 'var(--text-primary)' }}>Solution:</strong>
                                <ul style={{ listStyle: 'circle', marginLeft: '20px', marginTop: '5px' }}>
                                    {project.solution.map((sol, i) => <li key={i}>{sol}</li>)}
                                </ul>
                            </div>
                            <div style={{ marginBottom: '10px' }}>
                                <strong style={{ color: 'var(--text-primary)' }}>Impact:</strong> {project.impact}
                            </div>
                            <div style={{ marginTop: '15px', display: 'flex', flexWrap: 'wrap', gap: '10px', fontSize: 'var(--fz-xs)', fontFamily: 'var(--font-mono)' }}>
                                {project.tech.map(t => (
                                    <span key={t} style={{ color: 'var(--text-accent)' }}>#{t}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Experience;
