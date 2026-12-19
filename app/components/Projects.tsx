import type { Projeto } from './Itens'

interface Projetos {
    projetos: Projeto[]
}

export default function ProjectsLayout({projetos}: Projetos) {
    return (
        <div className='w-full grid justify-items-center gap-6 px-5 pb-16 relative'>
            {projetos.map((pro) => (
                <div key={pro.titulo} className='w-full max-w-[700px] rounded-lg bg-[#272831] p-6 md:p-10'>
                    <h2 className='w-full text-2xl text-white'>{pro.titulo}</h2>
                    <div className='w-full text-[#26c226] underline'>{pro.subtitulo}</div>
                    <p className='w-full text-[#b8b8b8] mt-10'>{pro.descricao}</p>

                    {pro.youTube && (
                        <div className='mt-8 pb-6 flex justify-center'>
                            <iframe className='w-full max-w-[500px] aspect-video md:h-[315px] rounded-xl'
                                src={pro.youTube}
                                title={pro.titulo}
                                loading="lazy"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                        </div>
                    )}

                    {pro.github && (
                        <a className='mt-6 inline-block rounded-md border border-[#26c226] px-4 py-2 text-[#26c226] hover:bg-[#26c226] hover:text-[#272831] transition-colors'
                            href={pro.github}
                            target="_blank"
                            rel="noopener noreferrer">
                            {pro.githubLabel || 'GitHub'}
                        </a>
                    )}
                </div>
            ))}
        </div>
    )
}
