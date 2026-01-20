import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFolder } from 'react-icons/fa';
import projectsData from '../../data/projects.json';

const Projects = () => {
    return (
        <section id="projects" style={{ padding: '100px 0', maxWidth: '1000px' }}>
            <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                style={{ fontSize: 'var(--fz-heading)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', marginBottom: '40px' }}
            >
                <span style={{ color: 'var(--text-accent)', marginRight: '10px', fontSize: 'var(--fz-xxl)' }}>03.</span>
                Some Things I've Built
                <span style={{ height: '1px', background: 'var(--bg-tertiary)', flex: 1, marginLeft: '20px' }}></span>
            </motion.h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {projectsData.map((project, idx) => (
                    <ProjectCard key={project.id} project={project} index={idx} />
                ))}
            </div>
        </section>
    );
};

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            style={{
                backgroundColor: 'var(--bg-secondary)',
                padding: '2rem',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                boxShadow: '0 10px 30px -15px rgba(2,12,27,0.7)'
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <FaFolder style={{ fontSize: '40px', color: 'var(--text-accent)' }} />
                <div style={{ display: 'flex', gap: '15px' }}>
                    {project.links.github && (
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-primary)', fontSize: '20px' }}>
                            <FaGithub />
                        </a>
                    )}
                    {project.links.demo && (
                        <a href={project.links.demo} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-primary)', fontSize: '20px' }}>
                            <FaExternalLinkAlt />
                        </a>
                    )}
                </div>
            </div>

            <h3 style={{ fontSize: 'var(--fz-xl)', color: 'var(--text-primary)', marginBottom: '10px' }}>
                {project.name}
            </h3>

            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fz-sm)', flex: 1, marginBottom: '20px' }}>
                {project.description}
            </p>

            {project.highlight && (
                <div style={{
                    marginBottom: '15px',
                    padding: '10px',
                    backgroundColor: 'rgba(100, 255, 218, 0.05)',
                    borderLeft: '2px solid var(--text-accent)',
                    fontSize: 'var(--fz-xs)',
                    color: 'var(--text-primary)'
                }}>
                    <strong>Highlight:</strong> {project.highlight}
                </div>
            )}

            <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', padding: 0, marginTop: 'auto', fontSize: 'var(--fz-xs)', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                ))}
            </ul>
        </motion.div>
    );
};

export default Projects;
