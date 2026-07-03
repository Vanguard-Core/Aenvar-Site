import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import { company } from "@/src/content/company";

const inter = Inter({
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
        default: `${company.name} | Desenvolvimento de Software Sob Medida`,
        template: `%s | ${company.name}`,
    },
    description: company.description,
    keywords: [
        "desenvolvimento de software",
        "sistemas web",
        "sites profissionais",
        "APIs",
        "dashboards",
        "e-commerce",
        "React",
        "Next.js",
        "Node.js",
        "Mairiporã",
    ],
    authors: [{ name: company.name }],
    creator: company.name,
    publisher: company.name,
    openGraph: {
        title: `${company.name} | Desenvolvimento de Software Sob Medida`,
        description: company.description,
        type: "website",
        locale: "pt_BR",
        siteName: company.name,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR">
            <body className={inter.className}>
                <Header />
                {children}
                <Footer />
            </body>
        </html>
    );
}