import { useEffect, useState } from "react";
import Logo from "../assets/logo-adriano.png";
import Close from "../assets/close.svg";
import Menu from "../assets/menu.svg";

import InstalacaoImg from "../assets/servico-instalacao.png";
import RestauracaoImg from "../assets/reforma-assoalho.png";
import LixamentoImg from "../assets/servico-lixamento.png";

import "../styles/header.css";
import "../styles/utility.css";
import "../styles/hero.css";
import "../styles/solution.css";
import "../styles/testimonials.css";
import "../styles/contact.css";
import "../styles/footer.css";

import Button from "../components/Button";
import Card from "../components/Card";
import TestimonialCard from "../components/TestimonialCard";

export default function Home() {
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    useEffect(() => {
        const html = document.querySelector("html");
        if (html) {
            html.style.overflow = showMobileMenu ? "hidden" : "auto";
        }
    }, [showMobileMenu]);

    const [email, setEmail] = useState("");
const [message, setMessage] = useState("");

async function sendContactEmail(e: React.FormEvent) {
    e.preventDefault();
    try {
        const response = await fetch("/api/send-email", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email,
                message,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Erro ao enviar e-mail");
        }

        alert("Mensagem enviada com sucesso!");

        setEmail("");
        setMessage("");
    } catch (error) {
        console.error(error);
        alert("Erro ao enviar mensagem. Tente novamente.");
    }
}

    return (
        <>
            <header className="container py-sm">
                <nav className="flex items-center justify-between">
                    <img src={Logo} alt="Adriano Pisos de Madeira" width={140} height={70} />

                    <div className="desktop-only">
                        <ul className="flex gap-1">
                            <li><a href="#hero">Início</a></li>
                            <li><a href="#solution">Serviços</a></li>
                            <li><a href="#testimonials">Depoimentos</a></li>
                            <li><a href="#contact">Contato</a></li>
                        </ul>
                    </div>

                    <div className="desktop-only">
                        <a
                            href="https://wa.me/5545999850261"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Button text="Solicitar Orçamento" />
                        </a>
                    </div>

                    <div className="mobile-menu">
                        {showMobileMenu ? (
                            <div className="mobile-menu-content">
                                <div className="container flex">
                                    <ul>
                                        <li><a onClick={() => setShowMobileMenu(false)} href="#hero">Início</a></li>
                                        <li><a onClick={() => setShowMobileMenu(false)} href="#solution">Serviços</a></li>
                                        <li><a onClick={() => setShowMobileMenu(false)} href="#testimonials">Depoimentos</a></li>
                                        <li><a onClick={() => setShowMobileMenu(false)} href="#contact">Contato</a></li>
                                    </ul>

                                    <span
                                        onClick={() => setShowMobileMenu(false)}
                                        className="btn-wrapper"
                                    >
                                        <img src={Close} alt="Fechar menu" width={24} height={24} />
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <span
                                onClick={() => setShowMobileMenu(true)}
                                className="btn-wrapper"
                            >
                                <img src={Menu} alt="Abrir menu" width={24} height={24} />
                            </span>
                                            )}
                                       </div>
                             </nav>
                                 </header>

                                    <section id="hero">
                            <div className="container content">
                    <p className="desktop-only">Cascavel - PR e Região</p>

                    <h1>Transforme seu ambiente com pisos de madeira de alta qualidade</h1>

                    <p>
                        Especialistas em instalação, restauração, lixamento e acabamento de pisos e assoalhos de madeira em Cascavel e região.
                    </p>

                    <div className="flex gap-1">
                        <a
                            href="https://wa.me/5545999850261"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Button text="Solicitar Orçamento" />
                        </a>

                        <span className="desktop-only">
                            <a href="#solution">
                                <Button text="Nossos Serviços" secondary />
                            </a>
                        </span>
                    </div>
                    <div className="hero-benefits">
                       <span>✓ Atendimento em Cascavel e Região</span>
                          <span>✓ Orçamento sem compromisso</span>
                        <span>✓ Acabamento profissional</span>
                    </div>
                </div>
            </section>

            <section className="container" id="solution">
                <header>
                    <span>
                        <h2>Nossos Serviços</h2>
                        <span className="desktop-only">
                            <h2>Soluções em Pisos de Madeira</h2>
                        </span>
                    </span>

                    <p>
                        Atendimento profissional para residências, empresas e
                        ambientes comerciais em Cascavel e região.
                    </p>
                </header>

                <section className="even-columns">
                <Card
                    imagem={InstalacaoImg}
                    imagemAlt="Instalação de Assoalhos"
                    titulo="Instalação de Assoalhos"
                    descricao="Instalação profissional de pisos e assoalhos de madeira."
                />

                <Card
                    imagem={RestauracaoImg}
                    imagemAlt="Reforma e Restauração"
                    titulo="Reforma e Restauração"
                    descricao="Recuperação completa de pisos desgastados e antigos."
                />

                <Card
                    imagem={LixamentoImg}
                    imagemAlt="Lixamento e Acabamento"
                    titulo="Lixamento e Acabamento"
                    descricao="Proteção e valorização da madeira com acabamento profissional."
                />
                </section>
            </section>

            <section id="testimonials">
                <header>
                    <span>
                        <p className="desktop-only">Clientes Satisfeitos</p>
                        <h2>O que nossos clientes dizem</h2>
                    </span>

                    <p>
                        Qualidade, compromisso e atenção aos detalhes em cada projeto.
                    </p>
                </header>

               <section className="carousel">

    {/* PRIMEIRO GRUPO */}
    <div className="carousel-content">

        <TestimonialCard
            nome="Carlos Almeida"
            cargo="Cliente Residencial"
            imagem="https://i.pravatar.cc/150?img=1"
            descricao="Excelente acabamento e atendimento impecável."
            nota={5}
        />

        <TestimonialCard
            nome="Fernanda Souza"
            cargo="Cliente"
            imagem="https://i.pravatar.cc/150?img=5"
            descricao="Serviço realizado dentro do prazo e com muita qualidade."
            nota={5}
        />

        <TestimonialCard
            nome="João Ribeiro"
            cargo="Cliente"
            imagem="https://i.pravatar.cc/150?img=8"
            descricao="Meu piso ficou como novo após a restauração."
            nota={5}
        />

        <TestimonialCard
            nome="Marcos Oliveira"
            cargo="Cliente"
            imagem="https://i.pravatar.cc/150?img=12"
            descricao="Atendimento rápido e acabamento impecável."
            nota={5}
        />

        <TestimonialCard
            nome="Patrícia Santos"
            cargo="Cliente"
            imagem="https://i.pravatar.cc/150?img=15"
            descricao="Superou minhas expectativas. Recomendo."
            nota={5}
        />

    </div>

    {/* SEGUNDO GRUPO - REPETIÇÃO */}
    <div className="carousel-content">

        <TestimonialCard
            nome="Carlos Almeida"
            cargo="Cliente Residencial"
            imagem="https://i.pravatar.cc/150?img=1"
            descricao="Excelente acabamento e atendimento impecável."
            nota={5}
        />

        <TestimonialCard
            nome="Fernanda Souza"
            cargo="Cliente"
            imagem="https://i.pravatar.cc/150?img=5"
            descricao="Serviço realizado dentro do prazo e com muita qualidade."
            nota={5}
        />

        <TestimonialCard
            nome="João Ribeiro"
            cargo="Cliente"
            imagem="https://i.pravatar.cc/150?img=8"
            descricao="Meu piso ficou como novo após a restauração."
            nota={5}
        />

        <TestimonialCard
            nome="Marcos Oliveira"
            cargo="Cliente"
            imagem="https://i.pravatar.cc/150?img=12"
            descricao="Atendimento rápido e acabamento impecável."
            nota={5}
        />

        <TestimonialCard
            nome="Patrícia Santos"
            cargo="Cliente"
            imagem="https://i.pravatar.cc/150?img=15"
            descricao="Superou minhas expectativas. Recomendo."
            nota={5}
        />
                    </div>
                </section>
            </section>

            <section id="contact" className="container">
                <header>
                    <p className="desktop-only">Solicite seu orçamento</p>

                    <h2>Entre em contato</h2>

                    <p>
                        Atendemos Cascavel e região. Solicite um orçamento sem compromisso.
                    </p>
                </header>

                <form className="contact-form" onSubmit={sendContactEmail}>
                    <input
                        type="email"
                        placeholder="Seu e-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Descreva o serviço que você precisa"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                    />

                    <Button text="Enviar" />
                </form>
            </section>

            <footer>
                <div className="container footer-content">
                    <div className="footer-brand">
                        <img
                        src={Logo}
                        alt="Adriano Pisos de Madeira"
                        style={{
                            width: "220px",
                            height: "auto"
                        }}
                        />

                        <div>
                            <p><strong>WhatsApp:</strong> (45) 99985-0261</p>
                            <p><strong>Instagram:</strong> @adrianopisosdemadeira</p>
                            <p><strong>Cidade:</strong> Cascavel - PR</p>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom container">
                    <p>
                        © 2026 Adriano Pisos de Madeira - Todos os direitos reservados.
                    </p>
                </div>
            </footer>

            <a
    href="https://wa.me/5545999850261"
    target="_blank"
    rel="noopener noreferrer"
    className="whatsapp-float"
>
    <img
        src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
        alt="WhatsApp"
    />
</a>
        </>
    );
}
