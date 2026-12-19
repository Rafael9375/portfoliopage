'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import perfil from '../public/images/perfil.jpg'
import emailIcon from '../public/images/emailIcon.png'
import gitHubIcon from '../public/images/gitHubIcon.png'
import linkedinIcon from '../public/images/linkedinIcon.png'
import TimeLine from './components/TimeLine'
import Itens, { type Language } from './components/Itens'
import ProjectsLayout from './components/Projects'

export default function Home() {
    const [language, setLanguage] = useState<Language>('pt')
    const content = Itens(language)

    useEffect(() => {
        document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    }, [language])

    return (
        <main className="portfolio">
            <div className="language-control">
                <span>PT</span>
                <button
                    type="button"
                    role="switch"
                    aria-checked={language === 'en'}
                    aria-label={content.headings.languageToggle}
                    className={`language-switch ${language === 'en' ? 'is-english' : ''}`}
                    onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
                >
                    <span />
                </button>
                <span>EN</span>
            </div>

            <header className="hero content-width">
                <Image className="profile-photo" src={perfil} alt="Rafael de Paula" priority sizes="148px" />
                <div className="hero-info">
                    <h1>Rafael de Paula</h1>
                    <p className="professional-title">{content.profile[0]}</p>
                    <p className="profile-stack">{content.profile[1]}</p>
                    <p className="profile-ai">{content.profile[2]}</p>
                    <p className="availability">{content.profile[3]}</p>
                    <nav className="social-links" aria-label={language === 'pt' ? 'Contato e redes profissionais' : 'Contact and professional networks'}>
                        <a href="https://www.linkedin.com/in/rafael-de-paula-59666513a/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                            <Image src={linkedinIcon} alt="" width={28} height={28} />
                        </a>
                        <a href="https://github.com/Rafael9375" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                            <Image src={gitHubIcon} alt="" width={28} height={28} />
                        </a>
                        <a href="mailto:rafael.anexo@gmail.com" aria-label={language === 'pt' ? 'Enviar e-mail' : 'Send email'}>
                            <Image src={emailIcon} alt="" width={28} height={28} />
                        </a>
                    </nav>
                </div>
            </header>

            <section className="content-width portfolio-section" aria-labelledby="experience-heading">
                <h2 className="section-title" id="experience-heading">{content.headings.experience}</h2>
                <TimeLine items={content.experience} activitiesLabel={content.headings.activities} techsLabel={content.headings.techs} />
            </section>

            <section className="content-width portfolio-section" aria-labelledby="skills-heading">
                <h2 className="section-title" id="skills-heading">{content.headings.skills}</h2>
                <ul className="skills-card" aria-label={content.headings.skills}>
                    {content.skills.map(skill => <li className="tech-chip" key={skill}>{skill}</li>)}
                </ul>
            </section>

            <section className="content-width portfolio-section" aria-labelledby="projects-heading">
                <h2 className="section-title" id="projects-heading">{content.headings.projects}</h2>
                <ProjectsLayout projetos={content.projects} />
            </section>
        </main>
    )
}
