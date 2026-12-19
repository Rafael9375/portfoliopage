import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })
const siteUrl = 'https://portfoliopage-taupe.vercel.app'
const title = 'Rafael de Paula | Engenheiro de Software .NET'
const description = 'Engenheiro de software e analista de sistemas com experiência em consultoria de TI, desenvolvimento backend C# e .NET Core, arquitetura de software, APIs REST, SQL Server e IA generativa.'

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: { canonical: '/' },
    robots: { index: true, follow: true },
    openGraph: {
        type: 'website',
        locale: 'pt_BR',
        url: '/',
        siteName: 'Rafael de Paula | Portfólio',
        title,
        description,
        images: [{
            url: '/images/perfil.jpg',
            width: 676,
            height: 691,
            alt: 'Rafael de Paula'
        }]
    },
    twitter: {
        card: 'summary',
        title,
        description,
        images: ['/images/perfil.jpg']
    }
}

export default function RootLayout({
    children
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="pt-BR">
            <body className={inter.className}>{children}</body>
        </html>
    )
}
