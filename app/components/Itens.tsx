export type Language = 'pt' | 'en'

export interface Item {
    data: string
    description: string
    title: string
    sub: string
    tasks: string[]
    techs: string
}

export interface Projeto {
    titulo: string
    subtitulo: string
    descricao: string
    youTube?: string
    github?: string
    githubLabel?: string
    image?: string
    imageAlt?: string
}

interface ConteudoType {
    profile: string[]
    headings: {
        experience: string
        skills: string
        projects: string
        activities: string
        techs: string
        languageToggle: string
    }
    skills: string[]
    experience: Item[]
    projects: Projeto[]
}

const conteudos: Record<Language, ConteudoType> = {
    "pt": {
        "profile": [
            "Engenheiro de Software | Analista de Sistemas",
            "C# · .NET Core · JavaScript · SQL Server",
            "Desenvolvimento assistido por IA generativa",
            "Aberto a novas oportunidades profissionais"
        ],
        "headings": {
            "experience": "Experiência profissional",
            "skills": "Competências técnicas",
            "projects": "Projetos",
            "activities": "Atividades",
            "techs": "Tecnologias",
            "languageToggle": "Mudar idioma para inglês"
        },
        "skills": [
            "Arquitetura de software",
            "Vertical Slice Architecture",
            "DDD",
            "SOLID",
            "APIs REST",
            "SQL Server",
            "Testes unitários",
            "CI/CD",
            "IA generativa"
        ],
        "experience": [
            {
                "data": "10/2025 - 12/2026",
                "title": "GFT Brasil Consultoria Informática LTDA",
                "sub": "Analista Desenvolvedor Backend",
                "description": "Consultoria de TI. Atuação no desenvolvimento backend de uma aplicação do setor financeiro, contemplando o gerenciamento de cartões, transações via Pix e configurações de segurança de contas de clientes.",
                "tasks": [
                    "Desenvolvimento e manutenção de funcionalidades backend em .NET Core.",
                    "Aplicação de DDD e Vertical Slice Architecture.",
                    "Desenvolvimento de serviços BFF e testes unitários.",
                    "Análise de requisitos, regras de negócio, correção de bugs e documentação técnica.",
                    "Desenvolvimento assistido por IA generativa."
                ],
                "techs": "C#; .NET Core; GitHub; Azure; AWS; GitHub Copilot; IA generativa"
            },
            {
                "data": "10/2020 - 08/2025",
                "title": "Rerum Engenharia de Sistemas LTDA",
                "sub": "Analista Desenvolvedor Full Stack",
                "description": "Consultoria de TI com alocação de profissionais em projetos de clientes.",
                "tasks": [
                    "Desenvolvimento e manutenção de funcionalidades full stack, abrangendo frontend, backend e banco de dados.",
                    "Correção de bugs identificados pelo time de operações.",
                    "Análise de escopo e estimativa de esforço para novas demandas.",
                    "Versionamento de código com GitHub e Azure."
                ],
                "techs": "C#; .NET; SQL Server; GitHub; Azure; Angular; HTML; CSS; JavaScript"
            },
            {
                "data": "03/2019 - 10/2020",
                "title": "MSITT (Medical Solution IT)",
                "sub": "Analista Desenvolvedor Full Stack",
                "description": "Empresa que oferece um sistema de gestão para clínicas de medicina ocupacional.",
                "tasks": [
                    "Desenvolvimento de funcionalidades full stack, abrangendo frontend, backend e banco de dados.",
                    "Migração de código de sistemas legados para uma nova linguagem.",
                    "Desenvolvimento de APIs para integração com sistemas de terceiros.",
                    "Versionamento de código com Azure."
                ],
                "techs": "C#; .NET; SQL Server; Azure; jQuery; HTML; CSS; JavaScript; ASP Web; Swagger"
            },
            {
                "data": "05/2015 - 01/2018",
                "title": "VivaReal",
                "sub": "Analista de Suporte",
                "description": "Portal imobiliário do Grupo ZAP que oferece uma plataforma de divulgação de imóveis para corretores e construtoras.",
                "tasks": [
                    "Análise de inconsistências nas integrações entre portais.",
                    "Testes unitários para validação de correções de bugs e XMLs de integração.",
                    "Colaboração com engenheiros na identificação de situações críticas de usabilidade.",
                    "Levantamento de relatórios extraídos da base de dados conforme as demandas."
                ],
                "techs": "SQL Server; XML"
            }
        ],
        "projects": [
            {
                "titulo": "Payvelion (Arquitetura Back-end)",
                "subtitulo": "C# - .NET 9 - ASP.NET Core - GitHub Actions",
                "descricao": "Projeto de estudo em evolução, focado em arquitetura backend: Vertical Slice Architecture, princípios de Clean Architecture e SOLID, API REST com Swagger, testes unitários (xUnit/NSubstitute), ADRs, versionamento semântico e CI/CD com deploy local. Desenvolvimento assistido por IA com Claude Code.",
                "github": "https://github.com/Rafael9375/Payvelion",
                "githubLabel": "Ver código no GitHub",
                "image": "/images/payvelion-cover.webp",
                "imageAlt": "Payvelion: arquitetura de software, fluxo de CI/CD e tecnologias"
            },
            {
                "titulo": "Clone do Netflix",
                "subtitulo": "React - Next JS - Node - Tailwind",
                "descricao": "Projeto desenvolvido para fins de estudo, sendo um clone do site Netflix com as principais páginas de navegação.",
                "youTube": "https://www.youtube.com/embed/mfD01qS9TRc?si=ByKCEiTXuhBvopDb"
            }
        ]
    },
    "en": {
        "profile": [
            "Software Engineer | Systems Analyst",
            "C# · .NET Core · JavaScript · SQL Server",
            "Generative AI-assisted software development",
            "Open to new professional opportunities"
        ],
        "headings": {
            "experience": "Professional experience",
            "skills": "Technical skills",
            "projects": "Projects",
            "activities": "Responsibilities",
            "techs": "Technologies",
            "languageToggle": "Switch language to Portuguese"
        },
        "skills": [
            "Software architecture",
            "Vertical Slice Architecture",
            "DDD",
            "SOLID",
            "REST APIs",
            "SQL Server",
            "Unit testing",
            "CI/CD",
            "Generative AI"
        ],
        "experience": [
            {
                "data": "10/2025 - 12/2026",
                "title": "GFT Brasil Consultoria Informática LTDA",
                "sub": "Backend Developer / Systems Analyst",
                "description": "IT consulting. Contributed to the backend development of a financial-sector application covering card management, Pix transactions and customer account security settings.",
                "tasks": [
                    "Development and maintenance of backend features in .NET Core.",
                    "Application of DDD and Vertical Slice Architecture.",
                    "Development of BFF services and unit tests.",
                    "Requirements and business rule analysis, bug fixes and technical documentation.",
                    "Generative AI-assisted software development."
                ],
                "techs": "C#; .NET Core; GitHub; Azure; AWS; GitHub Copilot; Generative AI"
            },
            {
                "data": "10/2020 - 08/2025",
                "title": "Rerum Engenharia de Sistemas LTDA",
                "sub": "Full Stack Developer / Systems Analyst",
                "description": "IT consulting company that assigns professionals to client projects.",
                "tasks": [
                    "Development and maintenance of full stack features across frontend, backend and database.",
                    "Bug fixes based on issues identified by the operations team.",
                    "Scope analysis and effort estimation for new requests.",
                    "Source code versioning with GitHub and Azure."
                ],
                "techs": "C#; .NET; SQL Server; GitHub; Azure; Angular; HTML; CSS; JavaScript"
            },
            {
                "data": "03/2019 - 10/2020",
                "title": "MSITT (Medical Solution IT)",
                "sub": "Full Stack Developer / Systems Analyst",
                "description": "Company offering a management system for occupational medicine clinics.",
                "tasks": [
                    "Development of full stack features across frontend, backend and database.",
                    "Migration of legacy system code to a new programming language.",
                    "API development for integration with third-party systems.",
                    "Source code versioning with Azure."
                ],
                "techs": "C#; .NET; SQL Server; Azure; jQuery; HTML; CSS; JavaScript; ASP Web; Swagger"
            },
            {
                "data": "05/2015 - 01/2018",
                "title": "VivaReal",
                "sub": "Support Analyst",
                "description": "Real estate portal within Grupo ZAP, providing a platform for brokers and construction companies to advertise properties.",
                "tasks": [
                    "Analysis of inconsistencies in integrations between portals.",
                    "Unit tests to validate bug fixes and XML integration updates.",
                    "Collaboration with engineers to identify critical usability issues.",
                    "Database reporting according to business requests."
                ],
                "techs": "SQL Server; XML"
            }
        ],
        "projects": [
            {
                "titulo": "Payvelion (Back-end Architecture)",
                "subtitulo": "C# - .NET 9 - ASP.NET Core - GitHub Actions",
                "descricao": "Ongoing study project focused on backend architecture: Vertical Slice Architecture, Clean Architecture and SOLID principles, REST API with Swagger, unit tests (xUnit/NSubstitute), ADRs, semantic versioning, and CI/CD with local deployment. AI-assisted development with Claude Code.",
                "github": "https://github.com/Rafael9375/Payvelion",
                "githubLabel": "View source on GitHub",
                "image": "/images/payvelion-cover.webp",
                "imageAlt": "Payvelion: software architecture, CI/CD workflow and technologies"
            },
            {
                "titulo": "Netflix Clone",
                "subtitulo": "React - Next JS - Node - Tailwind",
                "descricao": "Project developed for study purposes, being a clone of the Netflix website with the main navigation pages.",
                "youTube": "https://www.youtube.com/embed/mfD01qS9TRc?si=ByKCEiTXuhBvopDb"
            }
        ]
    }
}

export default function Itens(language: Language): ConteudoType {
    return conteudos[language]
}
