import React, { useEffect } from 'react';
import premiumImage from './assets/Gemini_Generated_Image_iw709iiw709iiw70.png';
import aboutImage from './assets/Gemini_Generated_Image_vp2qp7vp2qp7vp2q.png';

export default function App() {
  useEffect(() => {
    // ─── NAV scroll ───
    const header = document.getElementById('masthead');
    const scrollTopBtn = document.getElementById('scrollTop');
    
    const handleScroll = () => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 40);
      if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
      
      // Active nav link
      let current = '';
      const sections = document.querySelectorAll('section[id], div[id]');
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
      const navLinks = document.querySelectorAll('.nav-links a');
      navLinks.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === '#' + current) a.classList.add('active');
      });
    };
    window.addEventListener('scroll', handleScroll, {passive:true});

    // ─── Scroll top ───
    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
    }

    // ─── Hamburger ───
    const ham = document.getElementById('hamburger');
    const menu = document.getElementById('mobileMenu');
    if (ham && menu) {
      ham.addEventListener('click', () => {
        const open = menu.classList.toggle('open');
        ham.setAttribute('aria-expanded', open);
      });
      menu.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => menu.classList.remove('open'));
      });
    }

    // ─── Fade-in on scroll ───
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, {threshold:0.12, rootMargin:'0px 0px -32px 0px'});
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // ─── Tabs ───
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        btn.closest('.tabs').querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.closest('.tabs').querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tab-' + tab).classList.add('active');
      });
    });

    // ─── Accordion ───
    document.querySelectorAll('.accordion-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.accordion-item');
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.accordion-item.open').forEach(i => i.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
      });
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      


<header className="site-header" id="masthead">
  <div className="container">
    <nav className="nav-inner">
      <a className="logo" href="https://www.clinicabrasildentistas.com.br/" rel="home" aria-label="Clínica Brasil Dentistas">
        <img src="https://www.clinicabrasildentistas.com.br/wp-content/uploads/2018/09/logo_brancoCB.png" alt="Clínica Brasil Dentistas" />
      </a>
      <div className="nav-links">
        <a href="#home" className="active">Início</a>
        <a href="#sobrenos">Sobre Nós</a>
        <a href="#tratamentos">Tratamentos</a>
        <a href="#especialidades">Especialidades</a>
        <a href="#Cidades">Unidades</a>
        <a href="https://www.clinicabrasildentistas.com.br/trabalheconosco/">Trabalhe Conosco</a>
      </div>
      <div className="nav-cta">
        <a href="#agendar" className="btn btn-primary" style={{fontSize: ".85rem", padding: "10px 22px", }}>
          <i className="fa-regular fa-calendar-check"></i> Agendar
        </a>
      </div>
      <button className="hamburger" id="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </nav>
  </div>
</header>
<div className="mobile-menu" id="mobileMenu">
  <a href="#home">Início</a>
  <a href="#sobrenos">Sobre Nós</a>
  <a href="#tratamentos">Tratamentos</a>
  <a href="#especialidades">Especialidades</a>
  <a href="#Cidades">Unidades</a>
  <a href="https://www.clinicabrasildentistas.com.br/trabalheconosco/">Trabalhe Conosco</a>
  <a href="#agendar" className="btn btn-primary" style={{marginTop: "8px", justifyContent: "center", borderRadius: "50px", }}>
    <i className="fa-regular fa-calendar-check"></i> Agendar Avaliação
  </a>
</div>


<section className="hero" id="home">
  <div className="hero-bg-pattern"></div>
  <div className="hero-glow"></div>
  <div className="hero-glow2"></div>
  <div className="container">
    <div className="hero-inner">
      <div className="hero-content">
        <div className="hero-badge fade-in">
          <span className="badge"><i className="fa-solid fa-circle-check"></i> Desde 2007 — Referência em Odontologia</span>
        </div>
        <h1 className="fade-in stagger-1">
          Seu sorriso saudável começa com especialistas que <span>realmente cuidam</span> de você.
        </h1>
        <p className="hero-sub fade-in stagger-2">
          Tecnologia avançada, equipe especializada e atendimento humanizado. 14 unidades no Rio Grande do Sul para você estar sempre próximo da melhor odontologia.
        </p>
        <div className="hero-ctas fade-in stagger-3">
          <a href="#agendar" className="btn btn-primary">
            <i className="fa-regular fa-calendar-check"></i>
            Agendar Avaliação Gratuita
          </a>
          <a href="#Cidades" className="btn btn-secondary">
            <i className="fa-solid fa-location-dot"></i>
            Encontrar Unidade
          </a>
        </div>
        <div className="trust-bar fade-in stagger-4">
          <div className="trust-item">
            <div className="trust-num">18+</div>
            <div className="trust-label">Anos de Experiência</div>
          </div>
          <div className="trust-item">
            <div className="trust-num">14</div>
            <div className="trust-label">Unidades no RS</div>
          </div>
          <div className="trust-item">
            <div className="trust-num">260+</div>
            <div className="trust-label">Profissionais</div>
          </div>
          <div className="trust-item">
            <div className="trust-num">★ 5.0</div>
            <div className="trust-label">Avaliação Média</div>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-img-wrap">
          <img src={premiumImage} alt="Imagem Premium da Clínica" />
          <div className="hero-badge-float">
            <div className="hero-badge-float-icon"><i className="fa-solid fa-shield-halved"></i></div>
            <div className="hero-badge-float-text">
              <strong>Biossegurança Rigorosa</strong>
              <span>Higienização e esterilização total</span>
            </div>
          </div>
          <div className="hero-badge-float2">
            <strong>28.432</strong>
            <span>Implantes realizados</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="stats-section">
  <div className="container">
    <div className="stats-grid">
      <div className="stat-card fade-in">
        <div className="stat-icon"><i className="fa-solid fa-teeth-open"></i></div>
        <div className="stat-num">36.184</div>
        <div className="stat-label">Aparelhos Ortodônticos Colocados</div>
      </div>
      <div className="stat-card fade-in stagger-1">
        <div className="stat-icon"><i className="fa-solid fa-tooth"></i></div>
        <div className="stat-num">28.432</div>
        <div className="stat-label">Implantes Realizados — Sucesso Total</div>
      </div>
      <div className="stat-card fade-in stagger-2">
        <div className="stat-icon"><i className="fa-solid fa-calendar-days"></i></div>
        <div className="stat-num">6 dias</div>
        <div className="stat-label">Por semana, o ano inteiro, para você</div>
      </div>
      <div className="stat-card fade-in stagger-3">
        <div className="stat-icon"><i className="fa-solid fa-user-doctor"></i></div>
        <div className="stat-num">260+</div>
        <div className="stat-label">Profissionais em Equipe Especializada</div>
      </div>
    </div>
  </div>
</section>


<section className="about-section" id="sobrenos">
  <div className="container">
    <div className="about-grid">
      <div className="about-img-wrap fade-in">
        <div className="about-img-inner">
          <img src={aboutImage} alt="Clínica Brasil Dentistas — Equipe" />
        </div>
        <div className="about-badge">
          <strong>2007</strong>
          <span>Fundada em</span>
        </div>
      </div>
      <div className="about-content fade-in stagger-2">
        <div className="section-tag"><span className="badge"><i className="fa-solid fa-star"></i> Sobre Nós</span></div>
        <h2>Clínica Brasil Dentistas</h2>
        <p>A Clínica Brasil Dentistas, desde sua fundação em 2007, é considerada referência em tratamento dentário. Com o objetivo de oferecer excelência em equipamentos e profissionais, vem conquistando todos os tipos de público, focando a satisfação e qualidade no atendimento dos mais variados serviços odontológicos.</p>
        <p>Em nossas unidades você irá encontrar conforto em ambientes modernos e agradáveis. Colaboradores capacitados e aptos a atender todas as suas necessidades com rigoroso controle de higienização e biossegurança.</p>
        <div className="tabs">
          <div className="tab-btns">
            <button className="tab-btn active" data-tab="missao">Nossa Missão</button>
            <button className="tab-btn" data-tab="visao">Nossa Visão</button>
            <button className="tab-btn" data-tab="valores">Valores</button>
          </div>
          <div className="tab-panel active" id="tab-missao">
            <p>Atender com total excelência o paciente, oferecendo qualidade no serviço prestado, respeito e ética para sua plena satisfação pessoal.</p>
          </div>
          <div className="tab-panel" id="tab-visao">
            <p>Ser referência em produtos e serviços dentários em todas as cidades às quais atuemos, transformando sorrisos e vidas.</p>
          </div>
          <div className="tab-panel" id="tab-valores">
            <div className="values-list">
              <span className="value-tag">Comprometimento</span>
              <span className="value-tag">Ética</span>
              <span className="value-tag">Respeito</span>
              <span className="value-tag">Dedicação</span>
              <span className="value-tag">Qualidade</span>
              <span className="value-tag">Harmonia</span>
              <span className="value-tag">Excelência no Atendimento</span>
              <span className="value-tag">Relacionamento Interpessoal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="treatments-section" id="tratamentos">
  <div className="container">
    <div className="section-head">
      <div className="section-tag"><span className="badge">Tratamentos</span></div>
      <h2>Soluções completas para sua saúde bucal</h2>
      <p>Da prevenção à reabilitação — oferecemos todos os tratamentos com tecnologia de ponta e profissionais experientes.</p>
    </div>
    <div className="treatments-grid">
      <div className="treatment-card fade-in">
        <div className="treatment-icon"><i className="fa-solid fa-tooth"></i></div>
        <h3>Implante Dentário</h3>
        <p>Recupere a função essencial da mastigação e o sorriso completo. O implante substitui a raiz do dente perdido com segurança e resultado natural duradouro.</p>
      </div>
      <div className="treatment-card fade-in stagger-1">
        <div className="treatment-icon"><i className="fa-solid fa-spray-can-sparkles"></i></div>
        <h3>Limpeza Profissional</h3>
        <p>Essencial para manter a boca saudável. Evita doenças periodontais e bucais como gengivites e cáries com profilaxia detalhada em cada dente.</p>
      </div>
      <div className="treatment-card fade-in stagger-2">
        <div className="treatment-icon"><i className="fa-solid fa-teeth"></i></div>
        <h3>Próteses Dentárias</h3>
        <p>Fixas ou removíveis, as próteses são a solução para repor dentes extraídos ou quebrados. A avaliação correta define o tipo ideal para cada caso.</p>
      </div>
      <div className="treatment-card fade-in">
        <div className="treatment-icon"><i className="fa-solid fa-syringe"></i></div>
        <h3>Ácido Hialurônico</h3>
        <p>Tratamento para suavizar rugas e linhas de expressão. Muito utilizado também para tratar o bruxismo — disfunção que afeta 30% da população.</p>
      </div>
      <div className="treatment-card fade-in stagger-1">
        <div className="treatment-icon"><i className="fa-solid fa-star"></i></div>
        <h3>Clareamento Dental</h3>
        <p>A solução estética mais popular: devolve o brilho e o branco natural aos dentes. Ministrado com segurança pelo dentista, avaliando o método ideal para você.</p>
      </div>
      <div className="treatment-card fade-in stagger-2">
        <div className="treatment-icon"><i className="fa-solid fa-hospital"></i></div>
        <h3>Tratamento de Canal</h3>
        <p>Para preservar dentes muito danificados ou infectados. Remove a área danificada e promove a desinfecção, salvando o dente e eliminando a dor.</p>
      </div>
      <div className="treatment-card fade-in">
        <div className="treatment-icon"><i className="fa-solid fa-circle-nodes"></i></div>
        <h3>Aparelho Ortodôntico</h3>
        <p>Metálico, transparente ou de porcelana — alinha e reorganiza a posição dos dentes para saúde e estética. Recomendado em qualquer faixa etária.</p>
      </div>
      <div className="treatment-card fade-in stagger-1">
        <div className="treatment-icon"><i className="fa-solid fa-microscope"></i></div>
        <h3>Raio X Panorâmico</h3>
        <p>Visão completa dos arcos dentários com baixa radiação. Diagnóstico preciso que define o tratamento necessário de forma rápida e eficiente.</p>
      </div>
      <div className="treatment-card fade-in stagger-2">
        <div className="treatment-icon"><i className="fa-solid fa-hand-holding-medical"></i></div>
        <h3>Tratamento Periodontal</h3>
        <p>Tratamos periodontite e gengivite com protocolos modernos, preservando os ligamentos e ossos que sustentam seus dentes e evitando a perda dentária.</p>
      </div>
    </div>
  </div>
</section>


<section className="specialties-section" id="especialidades">
  <div className="container">
    <div className="spec-grid">
      <div className="spec-img-col fade-in">
        <div className="spec-gallery">
          <div className="spec-gallery-item">
            <img src="https://www.clinicabrasildentistas.com.br/wp-content/uploads/2018/08/img_03.jpg" alt="Clínica Brasil" onError={(e) => { e.currentTarget.style.display='none'; e.currentTarget.nextElementSibling.style.display='flex'; }} />
            <i className="fa-regular fa-image" style={{display: "none", }}></i>
          </div>
          <div className="spec-gallery-item">
            <img src="https://www.clinicabrasildentistas.com.br/wp-content/uploads/2018/08/img_01.jpg" alt="Especialidades" onError={(e) => { e.currentTarget.style.display='none'; e.currentTarget.nextElementSibling.style.display='flex'; }} />
            <i className="fa-regular fa-image" style={{display: "none", }}></i>
          </div>
          <div className="spec-gallery-item">
            <img src="https://www.clinicabrasildentistas.com.br/wp-content/uploads/2018/08/img_02.jpg" alt="Equipamentos" onError={(e) => { e.currentTarget.style.display='none'; e.currentTarget.nextElementSibling.style.display='flex'; }} />
            <i className="fa-regular fa-image" style={{display: "none", }}></i>
          </div>
        </div>
      </div>
      <div className="spec-content fade-in stagger-2">
        <div className="section-tag" style={{textAlign: "left", marginBottom: "16px", }}><span className="badge">Especialidades em Detalhe</span></div>
        <h2>Tecnologia e expertise para cada tratamento</h2>
        <div className="accordion" style={{marginTop: "32px", }}>
          <div className="accordion-item open">
            <button className="accordion-btn">
              <div className="accordion-title">
                <i className="fa-solid fa-x-ray"></i>
                <span>Raio-X Panorâmico</span>
              </div>
              <i className="fa-solid fa-plus accordion-icon"></i>
            </button>
            <div className="accordion-body">
              <p>Mostra ampla visão dos ossos da face e dos dentes, com baixa radiação ao paciente e sem causar desconforto — clinicamente muito útil para o diagnóstico preciso do tratamento necessário. Cáries, fraturas dentais, infecções e outras doenças dos ossos que sustentam os dentes podem ser diagnosticadas com precisão. A tecnologia proporciona tratamentos mais rápidos e eficientes.</p>
            </div>
          </div>
          <div className="accordion-item">
            <button className="accordion-btn">
              <div className="accordion-title">
                <i className="fa-solid fa-tooth"></i>
                <span>Implantes Dentários</span>
              </div>
              <i className="fa-solid fa-plus accordion-icon"></i>
            </button>
            <div className="accordion-body">
              <p>Para quem perdeu um dente ou mais, o Implante Dentário é a solução ideal. Realizado no consultório com anestesia local, substitui a raiz do dente perdido de maneira segura e eficaz. É garantia de resgate da sua autoestima e das oportunidades que um sorriso completo e bem cuidado pode lhe trazer. Após executado, resgata as funções físicas e o sorriso naturalmente.</p>
            </div>
          </div>
          <div className="accordion-item">
            <button className="accordion-btn">
              <div className="accordion-title">
                <i className="fa-solid fa-circle-nodes"></i>
                <span>Aparelho Ortodôntico</span>
              </div>
              <i className="fa-solid fa-plus accordion-icon"></i>
            </button>
            <div className="accordion-body">
              <p>Com borrachas coloridas, metálicos, transparentes, de porcelana — são vários os modelos, mas a importância é inegável. O Aparelho Ortodôntico é a solução ideal para alinhar e reorganizar as funções da boca, corrigindo a posição dos dentes mal posicionados. Quanto mais cedo, mais rápida a solução, mas em qualquer idade é indicado pelo benefício que proporciona.</p>
            </div>
          </div>
          <div className="accordion-item">
            <button className="accordion-btn">
              <div className="accordion-title">
                <i className="fa-solid fa-teeth-open"></i>
                <span>Restauração Dentária</span>
              </div>
              <i className="fa-solid fa-plus accordion-icon"></i>
            </button>
            <div className="accordion-body">
              <p>A Restauração Dentária é a reconstrução do dente por cárie, desgaste ou fratura. Previne problemas futuros porque preserva a parte sã e retoma a aparência original do dente, devolvendo função e estética de forma natural e duradoura.</p>
            </div>
          </div>
          <div className="accordion-item">
            <button className="accordion-btn">
              <div className="accordion-title">
                <i className="fa-solid fa-heart-pulse"></i>
                <span>Tratamento Periodontal</span>
              </div>
              <i className="fa-solid fa-plus accordion-icon"></i>
            </button>
            <div className="accordion-body">
              <p>Periodontite é a inflamação e infecção dos ligamentos e ossos que dão suporte aos dentes. É a principal causa de perda de dentes em adultos — mas perfeitamente possível de ser prevenida e tratada. Nossos especialistas atuam no controle e erradicação da doença, preservando sua saúde bucal de longo prazo.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="diff-section">
  <div className="container">
    <div className="section-head">
      <div className="section-tag"><span className="badge"><i className="fa-solid fa-award"></i> Nossos Diferenciais</span></div>
      <h2>Por que a Clínica Brasil é a escolha certa</h2>
      <p>Cada detalhe da nossa clínica foi pensado para proporcionar a melhor experiência em saúde bucal.</p>
    </div>
    <div className="diff-grid">
      <div className="diff-card fade-in">
        <div className="diff-icon"><i className="fa-solid fa-microscope"></i></div>
        <h3>Equipamentos Modernos</h3>
        <p>Investimento constante em tecnologia de ponta — raio-x digital, materiais de última geração e instrumentos de precisão para diagnósticos mais seguros.</p>
      </div>
      <div className="diff-card fade-in stagger-1">
        <div className="diff-icon"><i className="fa-solid fa-heart"></i></div>
        <h3>Atendimento Humanizado</h3>
        <p>Tratamos cada paciente com atenção, respeito e empatia. Nossa equipe é treinada para oferecer uma experiência tranquila e acolhedora em todos os tratamentos.</p>
      </div>
      <div className="diff-card fade-in stagger-2">
        <div className="diff-icon"><i className="fa-solid fa-user-doctor"></i></div>
        <h3>Equipe Especializada</h3>
        <p>Mais de 260 profissionais altamente capacitados, com treinamento contínuo e atualização constante nas melhores práticas odontológicas do mercado.</p>
      </div>
      <div className="diff-card fade-in">
        <div className="diff-icon"><i className="fa-solid fa-shield-halved"></i></div>
        <h3>Biossegurança Rigorosa</h3>
        <p>Controle rigoroso de higienização e esterilização em todas as nossas unidades. Sua segurança é nossa prioridade absoluta em cada procedimento.</p>
      </div>
      <div className="diff-card fade-in stagger-1">
        <div className="diff-icon"><i className="fa-solid fa-credit-card"></i></div>
        <h3>Facilidade de Pagamento</h3>
        <p>Cheques, cartões de crédito ou boleto bancário — você escolhe a forma mais conveniente de realizar seu tratamento sem preocupações financeiras.</p>
      </div>
      <div className="diff-card fade-in stagger-2">
        <div className="diff-icon"><i className="fa-solid fa-map-location-dot"></i></div>
        <h3>Localizações Estratégicas</h3>
        <p>14 unidades distribuídas no Rio Grande do Sul — sempre haverá uma Clínica Brasil próxima de você, facilitando o acesso ao melhor atendimento odontológico.</p>
      </div>
    </div>
  </div>
</section>


<section className="testimonials-section" id="testimonials">
  <div className="container">
    <div className="section-head">
      <div className="section-tag"><span className="badge"><i className="fa-solid fa-comments"></i> Depoimentos</span></div>
      <h2>O que dizem nossos pacientes</h2>
      <p>Avaliações reais de quem transformou o sorriso com a Clínica Brasil Dentistas.</p>
    </div>
    <div className="testimonials-grid">
      <div className="testimonial-card fade-in">
        <div className="stars">
          <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
        </div>
        <p>"Parabéns para toda a equipe, profissionais nota 1000. Muito obrigada ao doutor Tiago — excelente profissional. Estou muito grata pelo atendimento. Super recomendo!"</p>
        <div className="testimonial-author">
          <div className="author-avatar">VD</div>
          <div>
            <div className="author-name">Verônica Dzwieleski</div>
            <div className="author-unit">Paciente — Clínica Brasil Uruguaiana</div>
          </div>
        </div>
      </div>
      <div className="testimonial-card fade-in stagger-1">
        <div className="stars">
          <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
        </div>
        <p>"Muito bom. Ótimo atendimento profissional. Recomendo a todos que buscam qualidade no atendimento odontológico. A equipe é extremamente cuidadosa e atenciosa."</p>
        <div className="testimonial-author">
          <div className="author-avatar">AM</div>
          <div>
            <div className="author-name">Ana Mattos</div>
            <div className="author-unit">Paciente — Clínica Brasil Passo Fundo</div>
          </div>
        </div>
      </div>
      <div className="testimonial-card fade-in stagger-2">
        <div className="stars">
          <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
        </div>
        <p>"Ótimo atendimento, equipe qualificada. Só tenho a agradecer — em especial à dentista Ana Carla Stefanello Moro, que é muito atenciosa e uma excelente profissional!"</p>
        <div className="testimonial-author">
          <div className="author-avatar">IA</div>
          <div>
            <div className="author-name">Ina Alves</div>
            <div className="author-unit">Paciente — Clínica Brasil Cruz Alta</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="clinics-section" id="Cidades">
  <div className="container">
    <div className="clinics-intro">
      <div className="fade-in">
        <div className="section-tag" style={{textAlign: "left", marginBottom: "16px", }}><span className="badge"><i className="fa-solid fa-location-dot"></i> Nossas Clínicas</span></div>
        <h2>Encontre a unidade mais próxima de você</h2>
        <p style={{marginBottom: "16px", }}>Somos uma Clínica Dentária completa. Nossas unidades são capacitadas com excelentes profissionais, ambientes modernos, rigoroso processo de esterilização, tratamentos atualizados e Raio X Panorâmico.</p>
        <p style={{marginBottom: "16px", }}>Você vai encontrar uma Clínica Brasil sempre próxima a você. Somos 14 unidades no estado do Rio Grande do Sul — prontos e aptos a oferecer o tratamento correto para cada necessidade.</p>
        <p style={{marginBottom: "32px", fontWeight: "600", color: "var(--text-dark)", }}>Conheça nossas unidades:</p>
        <select className="city-selector" onChange={(e) => { if(e.target.value) window.location.href = e.target.value; }}>
          <option>📍 Selecione a cidade</option>
          <option value="/bage">Bagé</option>
          <option value="/cruzalta">Cruz Alta</option>
          <option value="/erechim">Erechim</option>
          <option value="/ijui">Ijuí</option>
          <option value="/livramento">Livramento</option>
          <option value="/novohamburgo">Novo Hamburgo</option>
          <option value="/passofundo">Passo Fundo</option>
          <option value="/pelotas">Pelotas</option>
          <option value="/santacruz">Santa Cruz</option>
          <option value="/santamaria">Santa Maria</option>
          <option value="/venancioaires">Venâncio Aires</option>
        </select>
      </div>
      <div className="fade-in stagger-2">
        <div className="clinic-map-placeholder">
          <img src="/wp-content/uploads/2023/06/mapa2023.fw_.png" alt="Mapa das Unidades Clínica Brasil no RS" style={{maxWidth: "100%", borderRadius: "var(--radius-md)", }} onError={(e) => { e.currentTarget.style.display='none'; }} />
          <div id="map-fallback" style={{display: "none", flexDirection: "column", alignItems: "center", gap: "12px", padding: "40px", }}>
            <i className="fa-solid fa-map fa-3x" style={{color: "var(--text-light)", }}></i>
            <span style={{color: "var(--text-mid)", fontWeight: "500", }}>Mapa do Rio Grande do Sul — 14 Unidades</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="news-section" id="blog">
  <div className="container">
    <div className="section-head">
      <div className="section-tag"><span className="badge"><i className="fa-solid fa-newspaper"></i> Notícias</span></div>
      <h2>Conteúdo e dicas de saúde bucal</h2>
      <p>Fique por dentro das novidades sobre odontologia e cuide melhor do seu sorriso.</p>
    </div>
    <div className="news-grid">
      <div className="news-card fade-in">
        <div className="news-img">
          <img src="https://www.clinicabrasildentistas.com.br/wp-content/uploads/2026/01/clareamento.jpg-1920x1076.jpeg" alt="Clareamento Dental" onError={(e) => { e.currentTarget.style.display='none'; }} />
        </div>
        <div className="news-body">
          <div className="news-cat">Odontologia Estética</div>
          <h3><a href="https://www.clinicabrasildentistas.com.br/2026/01/27/clareamento-dental-perguntas-e-respostas/" style={{color: "inherit", textDecoration: "none", }}>Clareamento Dental: perguntas e respostas</a></h3>
          <p>O que é clareamento dental? É um tratamento odontológico que deixa os dentes mais claros, removendo manchas e devolvendo o brilho natural do sorriso. Saiba mais sobre os tipos disponíveis...</p>
          <a className="news-link" href="https://www.clinicabrasildentistas.com.br/2026/01/27/clareamento-dental-perguntas-e-respostas/">Ler artigo <i className="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
      <div className="news-card fade-in stagger-1">
        <div className="news-img">
          <img src="https://www.clinicabrasildentistas.com.br/wp-content/uploads/2026/01/limpeza.jpg-1920x1280.jpeg" alt="Limpeza Dentária" onError={(e) => { e.currentTarget.style.display='none'; }} />
        </div>
        <div className="news-body">
          <div className="news-cat">Prevenção</div>
          <h3><a href="https://www.clinicabrasildentistas.com.br/2026/01/27/limpeza-dentaria-cuide-do-seu-sorriso/" style={{color: "inherit", textDecoration: "none", }}>Limpeza Dentária: cuide do seu sorriso</a></h3>
          <p>Escovar os dentes e usar fio dental todos os dias é essencial, mas não substitui a limpeza dentária profissional. Esse procedimento simples e rápido remove a placa que a higiene em casa não alcança.</p>
          <a className="news-link" href="https://www.clinicabrasildentistas.com.br/2026/01/27/limpeza-dentaria-cuide-do-seu-sorriso/">Ler artigo <i className="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
      <div className="news-card fade-in stagger-2">
        <div className="news-img">
          <img src="https://www.clinicabrasildentistas.com.br/wp-content/uploads/2026/01/protese.jpg-1920x1280.jpeg" alt="Prótese Dentária" onError={(e) => { e.currentTarget.style.display='none'; }} />
        </div>
        <div className="news-body">
          <div className="news-cat">Reabilitação</div>
          <h3><a href="https://www.clinicabrasildentistas.com.br/2026/01/27/protese-dentaria/" style={{color: "inherit", textDecoration: "none", }}>Prótese Dentária: O que você precisa saber</a></h3>
          <p>Perdeu um ou mais dentes e está em dúvida sobre como resolver? A prótese dentária devolve não apenas a estética, mas também a função e o conforto do sorriso de forma completa.</p>
          <a className="news-link" href="https://www.clinicabrasildentistas.com.br/2026/01/27/protese-dentaria/">Ler artigo <i className="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
    <div className="news-more">
      <a href="/noticias" className="btn btn-outline">Ver mais notícias <i className="fa-solid fa-arrow-right"></i></a>
    </div>
  </div>
</section>


<section className="social-section">
  <div className="container">
    <div className="social-inner">
      <div className="social-text fade-in">
        <h2>Nossas redes sociais</h2>
        <p>Siga a Clínica Brasil da sua cidade para receber dicas de saúde bucal, promoções e novidades sobre os nossos serviços.</p>
      </div>
      <div className="fade-in stagger-1" style={{display: "flex", flexDirection: "column", gap: "16px", }}>
        <div>
          <div className="channel-label"><i className="fa-brands fa-facebook" style={{color: "#1877F2", marginRight: "6px", }}></i> Facebook</div>
          <select className="city-selector" onChange={(e) => { if(e.target.value) window.location.href = e.target.value; }}>
            <option>Visite-nos no Facebook</option>
            <option value="https://www.facebook.com/clinicabrasilbage/?ref=br_rs">Bagé</option>
            <option value="https://www.facebook.com/dentistascruzalta/?ref=br_rs">Cruz Alta</option>
            <option value="https://www.facebook.com/clinicabrasilerechim/?ref=br_rs">Erechim</option>
            <option value="https://www.facebook.com/jeanclinicabrasil/?ref=br_rs">Ijuí</option>
            <option value="https://www.facebook.com/clinicabrasilnh/?ref=br_rs">Novo Hamburgo</option>
            <option value="https://www.facebook.com/clinicabrasilpf/?ref=br_rs">Passo Fundo</option>
            <option value="https://www.facebook.com/clinicabrasil.pelotas/?ref=br_rs">Pelotas</option>
            <option value="https://www.facebook.com/clinicabsantacruz/?ref=br_rs">Santa Cruz</option>
            <option value="https://www.facebook.com/clinicabrasilvaires/?ref=br_rs">Venâncio Aires</option>
          </select>
        </div>
        <div>
          <div className="channel-label"><i className="fa-brands fa-whatsapp" style={{color: "#25D366", marginRight: "6px", }}></i> WhatsApp</div>
          <select className="city-selector" onChange={(e) => { if(e.target.value) window.location.href = e.target.value; }}>
            <option>Fale conosco no WhatsApp</option>
            <option value="https://api.whatsapp.com/send?l=pt&phone=5553999986916">Bagé</option>
            <option value="https://api.whatsapp.com/send?l=pt&phone=5555984777924">Cruz Alta</option>
            <option value="https://api.whatsapp.com/send?l=pt&phone=5554984449394">Erechim</option>
            <option value="https://api.whatsapp.com/send?l=pt&phone=5555984570702">Ijuí</option>
            <option value="https://api.whatsapp.com/send?l=pt&phone=5555981676275">Livramento</option>
            <option value="https://api.whatsapp.com/send?l=pt&phone=5551999383272">Novo Hamburgo</option>
            <option value="https://api.whatsapp.com/send?l=pt&phone=5554999000170">Passo Fundo</option>
            <option value="https://api.whatsapp.com/send?l=pt&phone=5553991910538">Pelotas</option>
            <option value="https://api.whatsapp.com/send?l=pt&phone=5551980322035">Santa Cruz</option>
            <option value="https://api.whatsapp.com/send?l=pt&phone=5555984080358">Santa Maria</option>
            <option value="https://api.whatsapp.com/send?l=pt&phone=5551986086022">Venâncio Aires</option>
            <option value="https://api.whatsapp.com/send?l=pt&phone=5555999875181">Uruguaiana</option>
          </select>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="cta-section" id="agendar">
  <div className="cta-glow"></div>
  <div className="container">
    <div className="cta-inner">
      <div className="section-tag"><span className="badge"><i className="fa-regular fa-calendar-check"></i> Agende Agora</span></div>
      <h2>Pronto para transformar o seu sorriso?</h2>
      <p>Agende sua avaliação gratuita hoje mesmo. Nossa equipe está pronta para oferecer o melhor tratamento odontológico para você e sua família.</p>
      <div className="cta-btns">
        <a href="https://api.whatsapp.com/send?l=pt&phone=5554984449394" className="btn btn-whatsapp">
          <i className="fa-brands fa-whatsapp" style={{fontSize: "20px", }}></i>
          Falar no WhatsApp Agora
        </a>
        <a href="#Cidades" className="btn btn-secondary">
          <i className="fa-solid fa-location-dot"></i>
          Encontrar Unidade Mais Próxima
        </a>
      </div>
      <div className="cta-select-wrap">
        <select className="cta-select" onChange={(e) => { if(e.target.value) window.location.href = e.target.value; }}>
          <option>📍 Selecione sua cidade para agendar</option>
          <option value="/bage">Bagé</option>
          <option value="/cruzalta">Cruz Alta</option>
          <option value="/erechim">Erechim</option>
          <option value="/ijui">Ijuí</option>
          <option value="/livramento">Livramento</option>
          <option value="/novohamburgo">Novo Hamburgo</option>
          <option value="/passofundo">Passo Fundo</option>
          <option value="/pelotas">Pelotas</option>
          <option value="/santacruz">Santa Cruz</option>
          <option value="/santamaria">Santa Maria</option>
          <option value="/venancioaires">Venâncio Aires</option>
        </select>
      </div>
    </div>
  </div>
</section>


<footer id="colophon" className="site-footer" role="contentinfo">
  <div className="container">
    <div className="footer-inner">
      <a className="footer-logo" href="https://www.clinicabrasildentistas.com.br/">
        <img src="https://www.clinicabrasildentistas.com.br/wp-content/uploads/2018/09/logo_brancoCB.png" alt="Clínica Brasil Dentistas" />
      </a>
      <div className="footer-cnpj">
        <div>CLINICA DENTARIA BRASIL PASSO FUNDO LTDA – 09.500.011/0001-05</div>
        <div>CLINICA BRASIL URUGUAIANA LTDA – 15.221.760/0001-04</div>
        <div>CLÍNICA BRASIL PELOTAS – CLINICA DENTARIA BRASIL SUL LTDA – 10.309.259/0001-72</div>
      </div>
      <div className="footer-credits">
        <a href="https://www.clinicabrasildentistas.com.br/criacao-site-pelotas/">BrahmSoftware.com</a>
      </div>
    </div>
  </div>
</footer>


<div className="wz-float">
  <a href="https://api.whatsapp.com/send?l=pt&phone=5554984449394" target="_blank" rel="noopener">
    <i className="fa-brands fa-whatsapp"></i>
    <span>WhatsApp</span>
  </a>
</div>
<button className="scroll-top" id="scrollTop" aria-label="Voltar ao topo">
  <i className="fa-solid fa-chevron-up"></i>
</button>



    </>
  );
}
