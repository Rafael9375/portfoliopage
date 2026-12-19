import Image from 'next/image'
import type { Projeto } from './Itens'

interface Props {
    projetos: Projeto[]
}

export default function ProjectsLayout({ projetos }: Props) {
    return (
        <div className="project-list">
            {projetos.map(project => (
                <article className="project-card" key={project.titulo}>
                    <h3 className="project-title">{project.titulo}</h3>
                    <p className="project-stack">{project.subtitulo}</p>
                    <p className="project-description">{project.descricao}</p>
                    {project.youTube && (
                        <div className="project-video">
                            <iframe
                                src={project.youTube}
                                title={project.titulo}
                                loading="lazy"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                        </div>
                    )}
                    {project.image && (
                        <div className="project-video">
                            <Image
                                src={project.image}
                                alt={project.imageAlt || project.titulo}
                                width={1280}
                                height={720}
                                sizes="(max-width: 640px) 100vw, 500px"
                            />
                        </div>
                    )}
                    {project.github && (
                        <a className="project-link" href={project.github} target="_blank" rel="noopener noreferrer">
                            {project.githubLabel || 'GitHub'}
                        </a>
                    )}
                </article>
            ))}
        </div>
    )
}
