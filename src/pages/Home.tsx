import { useState, useEffect } from "react";
import Logo from "../assets/reservSVG.svg";
import Close from "../assets/close.svg";
import Menu from "../assets/menu.svg";
import Champion from "../assets/champion.svg";
import Check from "../assets/check.svg";
import Star from "../assets/star.png";
import Button from "../components/button";

import "../styles/contact.css";
import "../styles/footer.css";
import "../styles/header.css";
import "../styles/utility.css";
import "../styles/hero.css";
import "../styles/solution.css";
import "../styles/testimonials.css";
import "../styles/pricing.css";

export default function Home() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    const html = document.querySelector("html");
    if (html) html.style.overflow = showMobileMenu ? "hidden" : "auto";
  }, [showMobileMenu]);

  return (
    <>
      <header className="container py-sm">
        <nav className="flex items-center justify-between">
          <img src={Logo} alt="Logo" width={180} />

          <div className="desktop-only">
            <ul className="flex gap-1">
              <li><a href="#hero">Home</a></li>
              <li><a href="#solution">Soluções</a></li>
              <li><a href="#testimonials">Depoimentos</a></li>
              <li><a href="#pricing">Planos</a></li>
              <li><a href="#contact">Contato</a></li>
            </ul>
          </div>

          <div className="desktop-only nav-actions">
      <Button text="Login" secondary />
      <Button text="Cadastre-se" />
    </div>

          <div className="mobile-menu">
            {showMobileMenu ? (
              <div className="mobile-menu-content">
                <div className="container flex">
                  <ul>
                    <li><a onClick={() => setShowMobileMenu(false)} href="#hero">Home</a></li>
                    <li><a onClick={() => setShowMobileMenu(false)} href="#solution">Soluções</a></li>
                    <li><a onClick={() => setShowMobileMenu(false)} href="#testimonials">Depoimentos</a></li>
                    <li><a onClick={() => setShowMobileMenu(false)} href="#pricing">Planos</a></li>
                    <li><a onClick={() => setShowMobileMenu(false)} href="#contact">Contato</a></li>
                  </ul>
                  <span onClick={() => setShowMobileMenu(false)} className="btn-wrapper">
                    <img src={Close} alt="Fechar menu" width={24} />
                  </span>
                </div>
              </div>
            ) : (
              <span onClick={() => setShowMobileMenu(true)} className="btn-wrapper">
                <img src={Menu} alt="Abrir menu" width={24} />
              </span>
            )}
          </div>
        </nav>
      </header>

      <section id="hero">
        <span className="desktop-only">
         </span>
        <div className="container content">
          <p className="desktop-only">Bem-vindo</p>
          <h1>Uma solução simples, direta e eficiente para o seu dia a dia.</h1>
          <p>A plataforma pensada para facilitar sua rotina.</p>
          <div className="flex gap-1">
            <span><Button text="Cadastre-se" /></span>
            <span className="desktop-only"><Button text="Saiba mais" secondary /></span>
          </div>
        </div>
      </section>

      <section className="container" id="solution">
        <header>
          <span>
            <h2>Soluções</h2>
            <span className="desktop-only"><h2>Sob medida para você</h2></span>
          </span>
          <p>
            Nossa plataforma oferece praticidade e agilidade em processos, permitindo que você foque no que realmente importa.
          </p>
        </header>

        <section className="even-columns">
          <div className="card">
            <span><img src={Champion} width={64} /></span>
            <div>
              <h3>Fácil de Usar</h3>
              <p>Interface intuitiva que qualquer pessoa domina em minutos.</p>
              <hr />
            </div>
          </div>

          <div className="card">
            <span><img src={Champion} width={64} /></span>
            <div>
              <h3>Rápido</h3>
              <p>Processos otimizados para eliminar tempo perdido.</p>
              <hr />
            </div>
          </div>

          <div className="card">
            <span><img src={Champion} width={64} /></span>
            <div>
              <h3>Seguro</h3>
              <p>Segurança e confiabilidade para operar sem preocupações.</p>
              <hr />
            </div>
          </div>
        </section>
      </section>

      <section className="carousel">
  <div className="carousel-content">

    <div className="carousel-card">
      <img src="https://i.pravatar.cc/200?u=joao" className="avatar" />
      <span className="testimony"><p>Excelente experiência! Recomendo demais.</p></span>
      <span className="rating"><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /></span>
      <span className="names"><p>João Silva</p><p>Empreendedor</p></span>
    </div>

    <div className="carousel-card">
      <img src="https://i.pravatar.cc/200?u=larissa" className="avatar" />
      <span className="testimony"><p>A plataforma facilitou muito minha rotina no trabalho.</p></span>
      <span className="rating"><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /></span>
      <span className="names"><p>Larissa Mendes</p><p>Gerente de Projetos</p></span>
    </div>

    <div className="carousel-card">
      <img src="https://i.pravatar.cc/200?u=ricardo" className="avatar" />
      <span className="testimony"><p>Simples, prática e eficiente. Atendeu todas as minhas expectativas.</p></span>
      <span className="rating"><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /></span>
      <span className="names"><p>Ricardo Tomé</p><p>Autônomo</p></span>
    </div>

    <div className="carousel-card">
      <img src="https://i.pravatar.cc/200?u=ana" className="avatar" />
      <span className="testimony"><p>O suporte é excelente e o sistema muito intuitivo.</p></span>
      <span className="rating"><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /></span>
      <span className="names"><p>Ana Paula</p><p>Supervisora</p></span>
    </div>

    <div className="carousel-card">
      <img src="https://i.pravatar.cc/200?u=marcus" className="avatar" />
      <span className="testimony"><p>Ajudou muito meu time a ser mais organizado.</p></span>
      <span className="rating"><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /></span>
      <span className="names"><p>Marcus Vinícius</p><p>Coordenador</p></span>
    </div>

    <div className="carousel-card">
      <img src="https://i.pravatar.cc/200?u=juliana" className="avatar" />
      <span className="testimony"><p>Ferramenta prática para o dia a dia.</p></span>
      <span className="rating"><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /></span>
      <span className="names"><p>Juliana Costa</p><p>Docente</p></span>
    </div>

    <div className="carousel-card">
      <img src="https://i.pravatar.cc/200?u=carlos" className="avatar" />
      <span className="testimony"><p>Economiza tempo e esforço. Vale muito a pena.</p></span>
      <span className="rating"><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /></span>
      <span className="names"><p>Carlos Eduardo</p><p>Técnico de TI</p></span>
    </div>

    <div className="carousel-card">
      <img src="https://i.pravatar.cc/200?u=fernanda" className="avatar" />
      <span className="testimony"><p>Gostei da rapidez e facilidade. Muito bom mesmo!</p></span>
      <span className="rating"><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /></span>
      <span className="names"><p>Fernanda Lopes</p><p>Administradora</p></span>
    </div>

    <div className="carousel-card">
      <img src="https://i.pravatar.cc/200?u=paulo" className="avatar" />
      <span className="testimony"><p>Excelente custo-benefício. Me surpreendeu!</p></span>
      <span className="rating"><img src={Star} width={22} /><img src={Star} width={22} /><img src={Star} width={22} /></span>
      <span className="names"><p>Paulo Henrique</p><p>Estudante</p></span>
    </div>
  </div>
</section>

      <section id="pricing" className="container">
        <header>
          <p className="desktop-only">Planos e preços</p>
          <h2>Nossos planos</h2>
        </header>

        <section className="even-columns gap-1.5">

  {/* Básico */}
  <div className="pricing-card">
    <span className="plan"><h3>Básico</h3><p>Ideal para começar</p></span>
    <h2>Grátis</h2>
    <Button text="Começar" secondary />
    <span className="hr" />
    <span className="features"><img src={Check} width={24} /><p>Funcionalidades iniciais</p></span>
    <span className="features"><img src={Check} width={24} /><p>Uso limitado por dia</p></span>
  </div>

  {/* Premium */}
  <div className="pricing-card premium">
    <span className="bonus"><p>Mais popular</p></span>
    <span className="plan"><h3>Premium</h3><p>Para quem quer tudo</p></span>
    <span className="price"><h2>R$ 89,90</h2><p>/mês</p></span>
    <Button text="Assinar" />
    <span className="hr" />
    <span className="features"><img src={Check} width={24} /><p>Suporte exclusivo</p></span>
    <span className="features"><img src={Check} width={24} /><p>Uso ilimitado</p></span>
  </div>

  {/* Full */}
  <div className="pricing-card premium">
    <span className="bonus"><p>Plano Completo</p></span>
    <span className="plan"><h3>Full</h3><p>Para empresas e operações maiores</p></span>
    <span className="price"><h2>R$ 149,90</h2><p>/mês</p></span>
    <Button text="Assinar" />
    <span className="hr" />
    <span className="features"><img src={Check} width={24} /><p>Todos os recursos Premium</p></span>
    <span className="features"><img src={Check} width={24} /><p>Equipe + multiusuários</p></span>
    <span className="features"><img src={Check} width={24} /><p>Suporte prioritário</p></span>
    <span className="features"><img src={Check} width={24} /><p>Consultoria personalizada</p></span>
  </div>
        </section>
      </section>
      <section id="contact" className="contact container">
  <p className="subtitle">Envie sua dúvida</p>
  <h2>Entre em contato</h2>
  <p className="description">
    Entre em contato, estamos disponíveis para tirar qualquer dúvida,<br />
    seja um orçamento, uma dúvida técnica ou alguma de nossos produtos.
    Estamos à disposição para responder 🤝
  </p>

  <form className="contact-form">
    <input type="email" placeholder="Seu melhor e-mail" required />
    <input type="text" placeholder="Motivo do contato" />
    <button type="submit" className="btn-send">Enviar</button>
  </form>
</section>

{/* FOOTER LINKS */}
<section className="footer-links container">

  <div className="footer-column">
    <img src={Logo} width={160} alt="Reserv" />
    <p>Sistema de gestão de equipamentos e ambientes</p>
  </div>

  <div className="footer-column">
    <h4>Empresa</h4>
    <ul>
      <li><a href="#">Sobre nós</a></li>
      <li><a href="#">Política de uso</a></li>
      <li><a href="#">Blog</a></li>
    </ul>
  </div>

  <div className="footer-column">
    <h4>Funcionalidades</h4>
    <ul>
      <li><a href="#">Marketing</a></li>
      <li><a href="#">Análise de dados</a></li>
      <li><a href="#">Painel administrativo</a></li>
    </ul>
  </div>

  <div className="footer-column">
    <h4>Recursos</h4>
    <ul>
      <li><a href="#">iOS & Android</a></li>
      <li><a href="#">Teste e Demo</a></li>
      <li><a href="#">API</a></li>
    </ul>
  </div>

</section>

{/* COPYRIGHT */}
<footer className="footer-copy">
  <p>Feito com 💚 para facilitar sua gestão — Reserv © Todos os direitos reservados.</p>
</footer>
    </>
  )
}
