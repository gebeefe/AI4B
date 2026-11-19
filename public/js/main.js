/* main.js - VERSÃO FINAL COM TUDO INCLUÍDO */

// --- 4. SISTEMA DE TRADUÇÃO ---
const translations = {
    pt: {
        cta_header: "COMECE JÁ",
        hero_sub: "Otimizando processos para aumentar a eficiência dos negócios. Inteligência artificial avançada para automatizar e expandir sua empresa.",
        hero_cta: "SAIBA MAIS",
        car_1_tit: "Soluções", car_1_desc: "Automação inteligente.",
        car_2_tit: "Educação", car_2_desc: "Treinamento em IA.",
        car_3_tit: "Integrações", car_3_desc: "APIs de última geração.",
        car_btn: "Saber Mais",
        tag_who: "QUEM SOMOS",
        qs_tit: "Soluções de TI inteligentes.",
        qs_desc: "Fornecemos soluções que permitem que você trabalhe de forma mais inteligente.",
        who_list_1_tit: "Desenvolvimento de aplicativos", who_list_1_desc: "Software personalizado desenvolvido para alto desempenho.",
        who_list_2_tit: "Marketing Digital e Branding", who_list_2_desc: "Estratégias que posicionam sua marca à frente.",
        tag_miss: "NOSSA ESSÊNCIA",
        tit_miss: "Nossa Missão & Visão",
        box_1_lbl: "NOSSA MISSÃO", box_1_tit: "Domínio de TI Gerenciada", box_1_txt: "Aprimorando as operações com suporte especializado para capacitar as empresas.",
        box_2_lbl: "NOSSA VISÃO", box_2_tit: "Criando as soluções de amanhã", box_2_txt: "Ser a referência global em integração de IA para eficiência e inovação corporativa.",
        tag_how: "COMO TRABALHAMOS",
        tit_how: "Uma metodologia enxuta, segura e mensurável.",
        step_1_tit: "Diagnóstico", step_1_txt: "Realizamos um mapeamento profundo de pontos problemáticos.",
        step_2_tit: "Desenvolvimento", step_2_txt: "Criação de modelos, avisos e automações seguros.",
        step_3_tit: "Implementação", step_3_txt: "Integração de sistemas e transição de equipe.",
        step_4_tit: "Otimização", step_4_txt: "Testes A/B contínuos e evolução baseada em sprints.",
        vis_1: "Análise", vis_2: "Build", vis_3: "Deploy", vis_4: "Evolução",
        tag_serv: "NOSSOS SERVIÇOS",
        tit_serv: "Deixe-nos fazer o trabalho.",
        txt_serv: "Concentre-se no seu negócio principal enquanto nós cuidamos da tecnologia.",
        prog_1: "Programação", prog_2: "Design Gráfico", prog_3: "Integração de IA",
        sat_txt: "Satisfação do Cliente",
        tag_offer: "O QUE OFERECEMOS", tit_offer: "Nossas Soluções",
        card_lead: "Prospecção automática de clientes qualificados.",
        card_lara: "Assistente de agendamento humanizado.",
        card_noc: "Monitoramento 24/7 com IA.",
        card_hermes: "Preservação de legado corporativo.",
        card_trilogy: "Transformando vídeos em estratégias únicas.",
        card_salmos: "Gera esboços de sermões transformadores.",
        card_web: "Construindo ecossistemas web escaláveis.",
        card_soc: "Risk identification and neutralization.",
        card_pen: "Real attack simulation.",
        btn_learn: "Learn More",
        tag_depo: "TESTIMONIALS", tit_depo: "Client Feedback"
    },
    en: {
        cta_header: "START NOW",
        hero_sub: "Optimizing processes to increase business efficiency. Advanced artificial intelligence to automate and expand your company.",
        hero_cta: "LEARN MORE",
        car_1_tit: "Solutions", car_1_desc: "Smart automation.",
        car_2_tit: "Education", car_2_desc: "AI Training.",
        car_3_tit: "Integrations", car_3_desc: "Next-gen APIs.",
        car_btn: "Learn More",
        tag_who: "WHO WE ARE",
        qs_tit: "Intelligent IT Solutions.",
        qs_desc: "We provide solutions that allow you to work smarter.",
        who_list_1_tit: "App Development", who_list_1_desc: "Custom software built for high performance.",
        who_list_2_tit: "Digital Marketing & Branding", who_list_2_desc: "Strategies that position your brand ahead.",
        tag_miss: "OUR ESSENCE",
        tit_miss: "Our Mission & Vision",
        box_1_lbl: "OUR MISSION", box_1_tit: "Managed IT Mastery", box_1_txt: "Enhancing operations with specialized support to empower businesses.",
        box_2_lbl: "OUR VISION", box_2_tit: "Creating tomorrow's solutions", box_2_txt: "To be the global reference in AI integration for corporate efficiency and innovation.",
        tag_how: "HOW WE WORK",
        tit_how: "A lean, secure, and measurable methodology.",
        step_1_tit: "Diagnosis", step_1_txt: "We perform deep mapping of pain points.",
        step_2_tit: "Development", step_2_txt: "Creation of secure models and automations.",
        step_3_tit: "Implementation", step_3_txt: "System integration and team transition.",
        step_4_tit: "Optimization", step_4_txt: "Continuous A/B testing and monthly sprints.",
        vis_1: "Analyze", vis_2: "Build", vis_3: "Deploy", vis_4: "Evolve",
        tag_serv: "OUR SERVICES",
        tit_serv: "Let us do the work.",
        txt_serv: "Focus on your core business while we handle the tech.",
        prog_1: "Programming", prog_2: "Graphic Design", prog_3: "AI Integration",
        sat_txt: "Client Satisfaction",
        tag_offer: "WHAT WE OFFER", tit_offer: "Our Solutions",
        card_lead: "Automatic prospecting of qualified clients.",
        card_lara: "Humanized scheduling assistant.",
        card_noc: "24/7 Monitoring with AI.",
        card_hermes: "Preserving corporate legacy.",
        card_trilogy: "Transforming videos into unique strategies.",
        card_salmos: "Generating transformational sermon outlines.",
        card_web: "Building scalable web ecosystems.",
        card_soc: "Risk identification and neutralization.",
        card_pen: "Real attack simulation.",
        btn_learn: "Learn More",
        tag_depo: "TESTIMONIALS", tit_depo: "Client Feedback"
    }
};

window.changeLanguage = function(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if(translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.lang-btn[onclick="changeLanguage('${lang}')"]`).classList.add('active');
    
    // Atualiza Typewriters
    const qsH2 = document.querySelector(".typewriter-qs");
    if(qsH2) qsH2.innerText = translations[lang].qs_tit;
    const qsP = document.querySelector(".typewriter-sub-qs");
    if(qsP) qsP.innerText = translations[lang].qs_desc;
    const missH2 = document.querySelector(".typewriter-mission");
    if(missH2) missH2.innerText = translations[lang].tit_miss;
    const howH2 = document.querySelector(".clean-typewriter");
    if(howH2) howH2.innerText = translations[lang].tit_how;
};

document.addEventListener("DOMContentLoaded", () => {
    
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        if(preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => { preloader.style.display = 'none'; }, 800);
        }
        ScrollTrigger.refresh();
    });

    if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smooth: true });
        function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
        requestAnimationFrame(raf);
        window.lenisObj = lenis;
    }
    gsap.registerPlugin(ScrollTrigger, TextPlugin, ScrollToPlugin);

    const bgLayer = document.querySelector("#bg-solid-layer");
    const body = document.body;

    // --- RESET INICIAL ---
    gsap.set(".robot-wrapper-left", { x: "-50%", autoAlpha: 0 }); 
    gsap.set(".animate-qs", { y: 50, autoAlpha: 0 });
    gsap.set(".opacity-init", { autoAlpha: 0 }); 
    gsap.set(".content-right-text", { opacity: 1 }); 
    gsap.set(".typewriter-mission", { text: { value: "" }, autoAlpha: 1 }); 
    gsap.set(".section-tag.gsap-hidden", { autoAlpha: 0 }); 
    gsap.set(".title-hiding", { autoAlpha: 0, y: 20 }); 
    gsap.set(".clean-typewriter", { text: { value: "" } });
    gsap.set(".reveal-img", { autoAlpha: 0, xPercent: 120 }); 
    gsap.set(".col-content > *", { autoAlpha: 0, y: 30 }); 
    gsap.set(".progress-fill", { width: "0%" }); 
    gsap.set(".roi-card-glued", { autoAlpha: 0, y: 20 }); 
    gsap.set(bgLayer, { backgroundColor: "rgba(0,0,0,0)" });

    // RESET CUBOS E ONDAS
    gsap.set("#side-cube-layer", { xPercent: 100, autoAlpha: 1 });
    gsap.set("#side-wave-layer", { xPercent: -100, autoAlpha: 1 });

    // --- 1. CARROSSEL HERO ---
    const carouselRotator = document.querySelector('.carousel-3d-rotator');
    const carouselItems = document.querySelectorAll('.carousel-item-3d');
    const carouselContainer = document.querySelector('.carousel-3d-scene');
    
    if (carouselRotator && carouselItems.length > 0) {
        let currentRotation = 0; let isDragging = false; let startX = 0; let lastRotation = 0; let isHovering = false; let resumeTimeout; let hasMoved = false; const autoSpeed = 0.05; const dragSensitivity = 0.5; const radius = 220; const theta = 360 / carouselItems.length;
        carouselItems.forEach((item, index) => { const itemAngle = theta * index; item.style.transform = `rotateY(${itemAngle}deg) translateZ(${radius}px)`; });
        if (carouselContainer) {
            carouselContainer.addEventListener('mousedown', (e) => { isDragging = true; hasMoved = false; startX = e.clientX; lastRotation = currentRotation; carouselContainer.style.cursor = 'grabbing'; clearTimeout(resumeTimeout); });
            window.addEventListener('mousemove', (e) => { if (!isDragging) return; const deltaX = e.clientX - startX; if (Math.abs(deltaX) > 5) hasMoved = true; currentRotation = lastRotation + (deltaX * dragSensitivity); });
            window.addEventListener('mouseup', () => { if (isDragging) { isDragging = false; carouselContainer.style.cursor = 'grab'; resumeTimeout = setTimeout(() => { isHovering = false; }, 3000); } });
            carouselContainer.addEventListener('mouseenter', () => { isHovering = true; clearTimeout(resumeTimeout); });
            carouselContainer.addEventListener('mouseleave', () => { if (!isDragging) resumeTimeout = setTimeout(() => { isHovering = false; }, 3000); });
        }
        function animateCarousel() { if (!isDragging && !isHovering) { currentRotation -= autoSpeed; } carouselRotator.style.transform = `rotateY(${currentRotation}deg)`; requestAnimationFrame(animateCarousel); }
        animateCarousel();
    }

    // --- 2. NEBULOSA & VIDEO ---
    const canvas = document.getElementById('neural-canvas');
    const ctx = canvas.getContext('2d');
    let width, height;
    const smokeImage = new Image(); smokeImage.src = 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/95637/smoke.png';
    const clouds = [];
    class NebulaCloud { constructor(scale, opacity, rotationSpeed) { this.x = width / 2; this.y = height / 2; this.rotation = Math.random() * Math.PI * 2; this.scale = (width > height ? width : height) * scale; this.opacity = opacity; this.rotationSpeed = rotationSpeed * (Math.random() > 0.5 ? 1 : -1); } update() { this.rotation += this.rotationSpeed; } draw() { ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.rotation); ctx.globalAlpha = this.opacity; ctx.drawImage(smokeImage, -this.scale / 2, -this.scale / 2, this.scale, this.scale); ctx.restore(); } }
    function initNebula() { width = canvas.width = window.innerWidth; height = canvas.height = window.innerHeight; clouds.length = 0; clouds.push(new NebulaCloud(1.8, 0.15, 0.0002)); clouds.push(new NebulaCloud(1.4, 0.25, 0.0004)); clouds.push(new NebulaCloud(1.1, 0.35, 0.0007)); }
    function animateNebula() { ctx.clearRect(0, 0, width, height); const bgGradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width); bgGradient.addColorStop(0, '#080b14'); bgGradient.addColorStop(1, '#000000'); ctx.fillStyle = bgGradient; ctx.fillRect(0, 0, width, height); ctx.globalCompositeOperation = 'lighter'; clouds.forEach(cloud => { cloud.update(); cloud.draw(); }); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(255, 107, 53, 0.15)'; ctx.fillRect(0, 0, width, height); requestAnimationFrame(animateNebula); }
    window.addEventListener('resize', initNebula); smokeImage.onload = () => { initNebula(); animateNebula(); };

    gsap.to("#bg-video-layer", {
        opacity: 0,
        scrollTrigger: { trigger: "#sequence-wrapper", start: "top bottom", end: "top top", scrub: true }
    });

    // --- 3. TEXT REVEAL HERO ---
    gsap.to(".reveal-text-inner", {
        y: "0%", duration: 1.2, ease: "power4.out", stagger: 0.1,
        scrollTrigger: { trigger: "#hero", start: "top 80%" }
    });

    // --- 4. SEQUENCE: QUEM SOMOS -> MISSÃO ---
    const tlSeq = gsap.timeline({
        scrollTrigger: { trigger: "#sequence-wrapper", start: "top top", end: "+=4500", pin: true, scrub: 1 }
    });

    // FASE 1: QUEM SOMOS (FUNDO 0.7)
    tlSeq.to(bgLayer, { backgroundColor: "rgba(0,0,0,0.7)", duration: 1 }, 0) 
         .to(".robot-wrapper-left", { x: "0%", autoAlpha: 1, duration: 1 }, 0)
         .to(".animate-qs", { y: 0, autoAlpha: 1, stagger: 0.2, duration: 1 }, 0)
         .to(".opacity-init", { autoAlpha: 1, duration: 0.5 }, 0.5);

    // Typewriter
    gsap.to(".typewriter-qs", { text: { value: translations.pt.qs_tit }, duration: 1.5, ease: "none", scrollTrigger: { trigger: "#sequence-wrapper", start: "top top", scrub: 1, end: "+=800" } });
    gsap.to(".typewriter-sub-qs", { text: { value: translations.pt.qs_desc }, duration: 2, ease: "none", scrollTrigger: { trigger: "#sequence-wrapper", start: "top top", scrub: 1, end: "+=1000" } });

    // ENROLADA
    tlSeq.to({}, { duration: 3.0 }); 

    // FASE 2: TRANSIÇÃO PARA MISSÃO (FUNDO PRETO)
    tlSeq.to(bgLayer, { backgroundColor: "#000000", duration: 1 }, "-=0.5") 
         .to(".robot-wrapper-left", { y: -100, autoAlpha: 0, duration: 1 }, "<")
         .to(".content-right-text", { y: -100, autoAlpha: 0, duration: 1 }, "<")
         .to("#mission", { autoAlpha: 1, duration: 0.5 }) 
         .fromTo(".animate-mission-box", { y: 100, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.3, duration: 1 })
         .fromTo(".animate-mission-robot", { x: "50%", autoAlpha: 0 }, { x: "0%", autoAlpha: 1, duration: 1 }, "<");

    tlSeq.to(".typewriter-mission", { text: { value: translations.pt.tit_miss }, duration: 1.5, ease: "none" });

    tlSeq.to({}, { duration: 2 }); 


    // --- 5. COMO TRABALHAMOS (COR #EEEEEE + DELAY NOS CUBOS) ---
    const tlHow = gsap.timeline({
        scrollTrigger: {
            trigger: "#how-we-work",
            start: "top 60%", 
            end: "bottom 60%",
            onEnter: () => {
                // COR: #eeeeee
                gsap.to(bgLayer, { backgroundColor: "#eeeeee", duration: 0.8 });
                body.classList.add("light-mode");
                
                // ANIMAÇÃO DE ENTRADA (CUBOS VÊM DA DIREITA COM DELAY)
                gsap.fromTo("#side-cube-layer", 
                    { xPercent: 100 }, 
                    { 
                        xPercent: 0, 
                        duration: 1.2, 
                        ease: "power2.out", 
                        overwrite: true,
                        delay: 0.5 // Delay solicitado
                    }
                );
            },
            onLeaveBack: () => {
                gsap.to(bgLayer, { backgroundColor: "#000000", duration: 0.8 });
                body.classList.remove("light-mode");
                
                // Saída imediata ao voltar
                gsap.to("#side-cube-layer", { 
                    xPercent: 100, duration: 0.8, overwrite: true 
                });
            }
        }
    });

    // Animação de entrada do título
    tlHow.to(".gsap-hidden", { autoAlpha: 1, duration: 0.5 })
         .to(".title-hiding", { autoAlpha: 1, y: 0, duration: 0.5 }, "<")
         .to(".clean-typewriter", { text: { value: translations.pt.tit_how }, duration: 1.5 }, "<");

    const steps = document.querySelectorAll('.step-text');
    const visuals = document.querySelectorAll('.visual-state');

    if(steps.length > 0) {
        steps.forEach((step, index) => {
            ScrollTrigger.create({
                trigger: step,
                start: "top center",
                end: "bottom center",
                onEnter: () => {
                    steps.forEach(s => s.classList.remove('active'));
                    step.classList.add('active');
                    visuals.forEach(v => v.classList.remove('active'));
                    if(visuals[index]) visuals[index].classList.add('active');
                },
                onEnterBack: () => {
                    steps.forEach(s => s.classList.remove('active'));
                    step.classList.add('active');
                    visuals.forEach(v => v.classList.remove('active'));
                    if(visuals[index]) visuals[index].classList.add('active');
                }
            });
        });
    }


    // --- 6. SERVIÇOS (SAÍDA DOS CUBOS) ---
    const tlServices = gsap.timeline({
        scrollTrigger: {
            trigger: "#services",
            start: "top top",
            end: "+=3500", 
            pin: true,
            scrub: 1,
            onEnter: () => {
                // Remove os cubos ao entrar em serviços
                gsap.to("#side-cube-layer", { 
                    xPercent: 100, duration: 1, ease: "power2.in", overwrite: true 
                });
            },
            onLeaveBack: () => {
                // Traz os cubos de volta ao subir para "Como Trabalhamos"
                gsap.to("#side-cube-layer", { 
                    xPercent: 0, duration: 1, ease: "power2.out", overwrite: true 
                });
            }
        }
    });
    
    tlServices
        .to(".reveal-img", { autoAlpha: 1, xPercent: 0, duration: 1.5, ease: "power2.out" })
        .to(".roi-card-glued", { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.5")
        .to(".col-content > *", { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1 }, "-=1") 
        .to(".progress-fill", { 
            width: (i, target) => target.getAttribute("data-width"), 
            duration: 2, 
            ease: "power1.out" 
        }, "<"); 

    tlServices.to({}, { duration: 2 });

    ScrollTrigger.create({
        trigger: "#services", start: "top top", once: true,
        onEnter: () => {
            let obj = { val: 0 };
            const counterEl = document.querySelector(".satisfaction-count");
            if(counterEl) gsap.to(obj, { val: 97, duration: 3, roundProps: "val", onUpdate: () => counterEl.innerText = obj.val + "%" });
        }
    });

    // --- 7. OUTROS ---
    const words = document.querySelectorAll('.word-rotator .word');
    let wIdx = 0;
    setInterval(() => {
        words[wIdx].classList.remove('active'); wIdx = (wIdx + 1) % words.length; words[wIdx].classList.add('active');
    }, 2500);

    gsap.to(".hero-content", {
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
        opacity: 0, y: -50
    });

    const track = document.querySelector(".cards-track");
    if(track) {
        setTimeout(() => {
            const trackWidth = track.scrollWidth; 
            const windowWidth = window.innerWidth;
            const moveDistance = trackWidth - windowWidth + 100;
            const horizontalTl = gsap.timeline();
            horizontalTl.to(track, { x: -moveDistance, ease: "none", duration: 1 });

            ScrollTrigger.create({
                trigger: "#offer", 
                start: "top top", 
                end: () => "+=" + (moveDistance * 4), 
                pin: true, 
                scrub: 1, 
                animation: horizontalTl, 
                invalidateOnRefresh: true,
                onUpdate: (self) => { gsap.to(".nav-progress", { width: (self.progress * 100) + "%", duration: 0.1 }); },
                
                // === NOVO: ANIMAÇÃO DA IMAGEM DAS ONDAS ===
                onEnter: () => {
                    gsap.fromTo("#side-wave-layer", 
                        { xPercent: -100 }, 
                        { xPercent: 0, duration: 1.2, ease: "power2.out", overwrite: true }
                    );
                },
                onLeaveBack: () => {
                    gsap.to("#side-wave-layer", { 
                        xPercent: -100, duration: 0.8, ease: "power2.in", overwrite: true 
                    });
                },
                onLeave: () => {
                     gsap.to("#side-wave-layer", { 
                        xPercent: -100, duration: 0.8, ease: "power2.in", overwrite: true 
                    });
                }
            });
        }, 800); 
    }

    const testTrack = document.querySelector('.testimonials-track');
    const testPrev = document.querySelector('.test-prev');
    const testNext = document.querySelector('.test-next');
    if (testTrack && testPrev && testNext) {
        let currentIndex = 0; const totalCards = document.querySelectorAll('.testimonial-grid-card').length; const cardsToShow = 3; 
        function updateCarousel() { const effectiveMax = totalCards - cardsToShow; if (currentIndex > effectiveMax) currentIndex = 0; if (currentIndex < 0) currentIndex = effectiveMax; const cardWidth = document.querySelector('.testimonial-grid-card').offsetWidth; const gap = 30; const moveX = currentIndex * (cardWidth + gap); testTrack.style.transform = `translateX(-${moveX}px)`; }
        testNext.addEventListener('click', () => { currentIndex++; updateCarousel(); });
        testPrev.addEventListener('click', () => { currentIndex--; updateCarousel(); });
    }
});