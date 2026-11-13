
"use strict";

/* =====================================================
   BOGOTÁ EN EL TIEMPO
   Experiencia histórica e interactiva
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const $ = (selector, parent = document) => parent.querySelector(selector);
    const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

    /* 1. MENÚ */

    const menuToggle = $("#menu-toggle");
    const navLinks = $("#nav-links");

    if (menuToggle && navLinks) {
        const closeMenu = () => {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");
            menuToggle.textContent = "☰";
        };

        menuToggle.addEventListener("click", () => {
            const open = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(open));
            menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
            menuToggle.textContent = open ? "×" : "☰";
        });

        $$("a", navLinks).forEach(link => link.addEventListener("click", closeMenu));
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu();
        });
        window.addEventListener("resize", () => {
            if (window.innerWidth > 700) closeMenu();
        });
    }

    /* 2. ANIMACIONES AL DESPLAZARSE */

    const observeReveals = (root = document) => {
        const elements = $$(".reveal:not([data-reveal-ready])", root);

        if (!("IntersectionObserver" in window)) {
            elements.forEach(el => el.classList.add("visible"));
            return;
        }

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

        elements.forEach((element, index) => {
            element.dataset.revealReady = "true";
            element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 80}ms`);
            observer.observe(element);
        });
    };

    observeReveals();

    /* 3. PROGRESO DE LECTURA */

    const progressBar = $("#reading-progress");

    function updateReadingProgress() {
        if (!progressBar) return;

        const total = document.documentElement.scrollHeight - window.innerHeight;
        const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
        progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }

    window.addEventListener("scroll", updateReadingProgress, { passive: true });
    window.addEventListener("resize", updateReadingProgress);
    updateReadingProgress();

    /* 4. VISOR DE FOTOGRAFÍAS */

    const lightbox = $("#lightbox");
    const lightboxImage = $("#lightbox-image");
    const lightboxCaption = $("#lightbox-caption");
    const lightboxCount = $("#lightbox-count");
    const closeButton = $("#lightbox-close");
    const previousButton = $("#lightbox-prev");
    const nextButton = $("#lightbox-next");

    const galleryItems = $$(".gallery-item");
    const galleryImages = galleryItems.map(item => {
        const image = $("img", item);
        if (!image) return null;

        return {
            source: image.getAttribute("src"),
            alt: image.alt || "Fotografía de Bogotá",
            caption: $("figcaption", item)?.textContent.trim() || image.alt
        };
    }).filter(Boolean);

    let currentImageIndex = 0;
    let lastFocusedElement = null;

    function showImage(index) {
        if (!lightbox || !lightboxImage || !galleryImages.length) return;

        currentImageIndex = (index + galleryImages.length) % galleryImages.length;
        const item = galleryImages[currentImageIndex];

        lightboxImage.src = item.source;
        lightboxImage.alt = item.alt;
        lightboxCaption.textContent = item.caption;
        lightboxCount.textContent =
            `${String(currentImageIndex + 1).padStart(2, "0")} / ${String(galleryImages.length).padStart(2, "0")}`;
    }

    function openLightbox(index) {
        if (!lightbox || !galleryImages.length) return;

        lastFocusedElement = document.activeElement;
        showImage(index);
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeButton?.focus();
    }

    function closeLightbox() {
        if (!lightbox?.classList.contains("open")) return;

        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        if (lightboxImage) lightboxImage.src = "";
        lastFocusedElement?.focus?.();
    }

    galleryItems.forEach((item, index) => {
        item.setAttribute("tabindex", "0");
        item.setAttribute("role", "button");
        item.setAttribute("aria-label", `Ampliar fotografía ${index + 1}`);

        item.addEventListener("click", () => openLightbox(index));
        item.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(index);
            }
        });
    });

    closeButton?.addEventListener("click", closeLightbox);
    nextButton?.addEventListener("click", () => showImage(currentImageIndex + 1));
    previousButton?.addEventListener("click", () => showImage(currentImageIndex - 1));

    lightbox?.addEventListener("click", event => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", event => {
        if (!lightbox?.classList.contains("open")) return;

        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowRight") showImage(currentImageIndex + 1);
        if (event.key === "ArrowLeft") showImage(currentImageIndex - 1);
    });

    let touchStartX = 0;

    lightbox?.addEventListener("touchstart", event => {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    lightbox?.addEventListener("touchend", event => {
        const distance = event.changedTouches[0].screenX - touchStartX;
        if (Math.abs(distance) < 50) return;
        showImage(currentImageIndex + (distance < 0 ? 1 : -1));
    }, { passive: true });

    /* 5. DETECTAR IMÁGENES */

    $$("img").forEach(image => {
        image.addEventListener("error", () => {
            image.classList.add("image-missing");
            console.warn("No se pudo cargar:", image.src);
        });
        image.addEventListener("load", () => image.classList.remove("image-missing"));
    });

    /* 6. VIDEO DE PORTADA */

    const heroVideo = $(".hero-video");

    if (heroVideo) {
        heroVideo.muted = true;

        const playVideo = () => {
            if (document.hidden) return;
            heroVideo.play()?.catch(() => {});
        };

        playVideo();

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) heroVideo.pause();
            else playVideo();
        });
    }

    /* =================================================
       7. CONTENIDO HISTÓRICO INTERACTIVO
       ================================================= */

    const historicalContent = {
        museo: {
            eyebrow: "EXPLORA EL PATRIMONIO",
            title: "El oro cuenta historias que van mucho más allá de su brillo.",
            intro: "Las piezas arqueológicas permiten conocer las ideas, habilidades y formas de vida de distintas sociedades indígenas.",
            topics: [
                {
                    title: "¿Qué significaba el oro para los pueblos indígenas?",
                    text: "El oro podía tener un sentido espiritual, político y ceremonial. Su valor no se limitaba a lo material: también estaba relacionado con el prestigio, las creencias y la representación del poder."
                },
                {
                    title: "¿Qué culturas trabajaron los metales?",
                    text: "En el actual territorio colombiano se desarrollaron tradiciones metalúrgicas diversas. Entre las sociedades y regiones con importantes trabajos orfebres se encuentran los muiscas, quimbayas, taironas y comunidades del suroccidente."
                },
                {
                    title: "¿Cómo se elaboraban las piezas?",
                    text: "Los orfebres empleaban técnicas como el martillado, la fundición y la cera perdida. Estos conocimientos permitían crear figuras, adornos y objetos con detalles complejos."
                },
                {
                    title: "¿Qué podemos aprender de ellas?",
                    text: "Los objetos ofrecen pistas sobre las prácticas ceremoniales, las redes de intercambio, los conocimientos técnicos y las formas de organización de las sociedades que los elaboraron."
                }
            ],
            facts: [
                "El Museo del Oro forma parte del Banco de la República.",
                "La colección reúne objetos de distintas regiones y periodos arqueológicos.",
                "La orfebrería prehispánica también es una expresión de conocimiento técnico y artístico."
            ]
        },
        plaza: {
            eyebrow: "DESCUBRE EL CENTRO HISTÓRICO",
            title: "Una plaza que ha sido escenario de la vida pública.",
            intro: "La Plaza de Bolívar reúne arquitectura, instituciones, celebraciones, protestas y encuentros ciudadanos.",
            topics: [
                {
                    title: "¿Por qué es tan importante?",
                    text: "Es uno de los principales espacios simbólicos de Colombia. En su entorno se concentran instituciones políticas, religiosas y administrativas que representan distintas dimensiones de la historia nacional."
                },
                {
                    title: "¿Qué edificios la rodean?",
                    text: "Entre sus construcciones más reconocidas están la Catedral Primada, el Capitolio Nacional, el Palacio Liévano y el Palacio de Justicia. Cada edificio tiene una función y una historia arquitectónica particular."
                },
                {
                    title: "¿Cómo ha cambiado su función?",
                    text: "Ha pasado por distintas configuraciones y usos: mercado, lugar de ceremonias, espacio de encuentro y escenario de acontecimientos públicos. Su aspecto actual es resultado de múltiples transformaciones."
                },
                {
                    title: "¿Qué representa hoy?",
                    text: "Es un lugar de encuentro entre habitantes, visitantes e instituciones. Allí se manifiestan distintas formas de participación y expresión de la vida ciudadana."
                }
            ],
            facts: [
                "La plaza está ubicada en el centro histórico de Bogotá.",
                "Su entorno reúne edificios de gran importancia institucional.",
                "Es escenario de actos oficiales, manifestaciones y encuentros culturales."
            ]
        },
        monserrate: {
            eyebrow: "CONOCE LA MONTAÑA",
            title: "Monserrate conecta la geografía con la memoria de Bogotá.",
            intro: "El cerro es un referente paisajístico, religioso y turístico que permite observar la relación entre la ciudad y sus montañas.",
            topics: [
                {
                    title: "¿Por qué es un símbolo de Bogotá?",
                    text: "Su presencia domina parte del paisaje oriental de la ciudad. Para muchas personas es un punto de referencia geográfico y un lugar asociado con la identidad bogotana."
                },
                {
                    title: "¿Qué importancia tiene el santuario?",
                    text: "El santuario del Señor Caído ha convertido al cerro en un destino de peregrinación. Las visitas religiosas y las tradiciones asociadas hacen parte de su significado cultural."
                },
                {
                    title: "¿Cómo se puede subir?",
                    text: "El acceso se realiza mediante sendero peatonal y sistemas de transporte como funicular y teleférico, sujetos a horarios y condiciones de operación."
                },
                {
                    title: "¿Qué revela su paisaje?",
                    text: "Desde el cerro se aprecia la extensión urbana, la forma del valle y la relación de Bogotá con los cerros orientales. Es una perspectiva útil para comprender el crecimiento de la ciudad."
                }
            ],
            facts: [
                "Monserrate forma parte del paisaje de los cerros orientales.",
                "Es un lugar de interés religioso, turístico y paisajístico.",
                "Desde sus miradores se obtiene una panorámica amplia de Bogotá."
            ]
        },
        ciudad: {
            eyebrow: "BOGOTÁ Y SUS ESPACIOS VERDES",
            title: "Los parques también cuentan la historia de una ciudad.",
            intro: "Los espacios verdes permiten entender cómo Bogotá ha incorporado recreación, deporte y naturaleza a su vida urbana.",
            topics: [
                {
                    title: "¿Qué importancia tiene el parque?",
                    text: "El Parque Metropolitano Simón Bolívar es uno de los grandes espacios públicos de Bogotá. Ofrece zonas para caminar, hacer deporte, descansar y participar en actividades culturales."
                },
                {
                    title: "¿Qué actividades se pueden realizar?",
                    text: "Sus espacios permiten realizar actividades recreativas, deportivas y culturales. El lago, los senderos y las zonas abiertas hacen parte de su atractivo."
                },
                {
                    title: "¿Cómo se relaciona con la ciudad?",
                    text: "El parque es parte de un sistema de espacios públicos y equipamientos urbanos que conecta recreación, movilidad y vida comunitaria."
                },
                {
                    title: "¿Por qué cuidar estos lugares?",
                    text: "Los parques ayudan a conservar biodiversidad urbana, ofrecen espacios de bienestar y fortalecen la convivencia. Su cuidado depende tanto de la gestión pública como del comportamiento de quienes los visitan."
                }
            ],
            facts: [
                "Es uno de los parques metropolitanos más reconocidos de Bogotá.",
                "El lago es uno de sus elementos paisajísticos más conocidos.",
                "Es escenario de actividades recreativas y eventos masivos."
            ]
        }
    };

    function createExplorer(id, data) {
        const section = document.getElementById(id);
        if (!section || section.querySelector(".history-explorer")) return;

        const wrapper = document.createElement("section");
        wrapper.className = "history-explorer reveal";
        wrapper.setAttribute("aria-label", `Explora la historia: ${id}`);

        const heading = document.createElement("div");
        heading.className = "explorer-heading";
        heading.innerHTML = `
            <span class="section-kicker">${data.eyebrow}</span>
            <h3>${data.title}</h3>
            <p>${data.intro}</p>
        `;

        const accordion = document.createElement("div");
        accordion.className = "history-accordion";

        data.topics.forEach((topic, index) => {
            const item = document.createElement("article");
            item.className = "accordion-item";

            const button = document.createElement("button");
            button.className = "accordion-trigger";
            button.type = "button";
            button.setAttribute("aria-expanded", "false");
            button.innerHTML = `
                <span class="accordion-number">${String(index + 1).padStart(2, "0")}</span>
                <span class="accordion-title">${topic.title}</span>
                <span class="accordion-symbol" aria-hidden="true">+</span>
            `;

            const panel = document.createElement("div");
            panel.className = "accordion-panel";
            panel.hidden = true;

            const paragraph = document.createElement("p");
            paragraph.textContent = topic.text;
            panel.appendChild(paragraph);

            button.addEventListener("click", () => {
                const isOpen = button.getAttribute("aria-expanded") === "true";

                $$(".accordion-trigger", accordion).forEach(other => {
                    other.setAttribute("aria-expanded", "false");
                    $(".accordion-panel", other.parentElement).hidden = true;
                    $(".accordion-symbol", other).textContent = "+";
                });

                if (!isOpen) {
                    button.setAttribute("aria-expanded", "true");
                    panel.hidden = false;
                    $(".accordion-symbol", button).textContent = "−";
                }
            });

            item.append(button, panel);
            accordion.appendChild(item);
        });

        const facts = document.createElement("div");
        facts.className = "fact-cards";
        facts.innerHTML = `
            <div class="fact-heading">
                <span class="section-kicker">PEQUEÑOS DESCUBRIMIENTOS</span>
                <h4>¿Sabías que...?</h4>
            </div>
            ${data.facts.map((fact, index) => `
                <article class="fact-card">
                    <span>0${index + 1}</span>
                    <p>${fact}</p>
                </article>
            `).join("")}
        `;

        wrapper.append(heading, accordion, facts);

        const gallery = $(".gallery-heading", section);
        const feature = $(".feature-layout, .plaza-feature, .mountain-hero, .city-intro", section);
        const insertionPoint = gallery || feature;

        if (insertionPoint) {
            insertionPoint.before(wrapper);
        } else {
            section.querySelector(".section-shell")?.appendChild(wrapper);
        }
    }

    Object.entries(historicalContent).forEach(([id, data]) => {
        createExplorer(id, data);
    });

    /* =================================================
       8. LÍNEA DEL TIEMPO DE BOGOTÁ
       ================================================= */

    function createTimeline() {
        const intro = $("#introduccion");
        if (!intro || $("#timeline-section")) return;

        const timeline = document.createElement("section");
        timeline.id = "timeline-section";
        timeline.className = "timeline-section section-shell reveal";

        timeline.innerHTML = `
            <div class="timeline-heading">
                <span class="section-kicker">UN VIAJE POR LAS ÉPOCAS</span>
                <h2>Bogotá a través <em>del tiempo.</em></h2>
                <p>Selecciona una época para descubrir algunos momentos que marcaron la transformación de la ciudad.</p>
            </div>

            <div class="timeline-track" role="tablist" aria-label="Épocas de Bogotá">
                <button class="timeline-tab active" type="button" role="tab" aria-selected="true" data-period="0">
                    <span>Antes de 1538</span><small>Territorio muisca</small>
                </button>
                <button class="timeline-tab" type="button" role="tab" aria-selected="false" data-period="1">
                    <span>1538–1810</span><small>Época colonial</small>
                </button>
                <button class="timeline-tab" type="button" role="tab" aria-selected="false" data-period="2">
                    <span>Siglo XIX</span><small>Transformaciones</small>
                </button>
                <button class="timeline-tab" type="button" role="tab" aria-selected="false" data-period="3">
                    <span>Siglo XX</span><small>Expansión urbana</small>
                </button>
                <button class="timeline-tab" type="button" role="tab" aria-selected="false" data-period="4">
                    <span>Actualidad</span><small>Ciudad diversa</small>
                </button>
            </div>

            <article class="timeline-detail" aria-live="polite">
                <span class="timeline-detail-number">01 / 05</span>
                <h3>El territorio antes de la ciudad colonial</h3>
                <p>Antes de la fundación hispánica, el altiplano cundiboyacense estaba habitado por comunidades muiscas. Su vida incluía agricultura, intercambio, organización política y prácticas ceremoniales vinculadas al territorio.</p>
            </article>
        `;

        intro.after(timeline);

        const periods = [
            {
                title: "El territorio antes de la ciudad colonial",
                text: "Antes de la fundación hispánica, el altiplano cundiboyacense estaba habitado por comunidades muiscas. Su vida incluía agricultura, intercambio, organización política y prácticas ceremoniales vinculadas al territorio."
            },
            {
                title: "La formación de Santafé",
                text: "Durante el periodo colonial se estableció Santafé como centro administrativo y religioso. La plaza principal, las iglesias y las instituciones dieron forma al núcleo urbano del que crecería Bogotá."
            },
            {
                title: "Una ciudad en transformación",
                text: "Durante el siglo XIX, Bogotá vivió cambios políticos y sociales asociados con la independencia, la formación de la República y nuevas formas de organización urbana."
            },
            {
                title: "El crecimiento de una capital",
                text: "En el siglo XX la ciudad amplió sus barrios, vías, servicios e instituciones. El crecimiento demográfico y la expansión hacia nuevos sectores transformaron profundamente su paisaje."
            },
            {
                title: "Una metrópoli en movimiento",
                text: "La Bogotá contemporánea reúne múltiples culturas, sistemas de transporte, espacios públicos, instituciones y expresiones artísticas. Su historia continúa construyéndose con sus habitantes."
            }
        ];

        const tabs = $$(".timeline-tab", timeline);
        const number = $(".timeline-detail-number", timeline);
        const title = $(".timeline-detail h3", timeline);
        const text = $(".timeline-detail p", timeline);

        tabs.forEach((tab, index) => {
            tab.addEventListener("click", () => {
                tabs.forEach((other, i) => {
                    const active = i === index;
                    other.classList.toggle("active", active);
                    other.setAttribute("aria-selected", String(active));
                });

                number.textContent = `${String(index + 1).padStart(2, "0")} / 05`;
                title.textContent = periods[index].title;
                text.textContent = periods[index].text;
            });
        });
    }

    createTimeline();

    /* =================================================
       9. COMPARADOR VISUAL
       ================================================= */

    function createComparisons() {
        const section = $("#museo");
        if (!section || $("#visual-comparison")) return;

        const comparisons = document.createElement("section");
        comparisons.id = "visual-comparison";
        comparisons.className = "comparison-section reveal";

        comparisons.innerHTML = `
            <div class="comparison-heading">
                <span class="section-kicker">OBSERVA LOS CAMBIOS</span>
                <h3>Un mismo lugar, distintas miradas.</h3>
                <p>Alterna entre dos fotografías del archivo visual para observar detalles y perspectivas.</p>
            </div>

            <div class="comparison-grid">
                <article class="comparison-card">
                    <div class="comparison-image">
                        <img src="imagenes/fachada oro antigua.jpg" alt="Primera vista del Museo del Oro" loading="lazy">
                        <span>VISTA 01</span>
                    </div>
                    <h4>Museo del Oro</h4>
                    <p>Observa su arquitectura y los detalles de su entorno.</p>
                    <button type="button" class="comparison-switch" data-first="imagenes/fachada oro antigua.jpg" data-second="imagenes/fachada oro.jpg" data-alt-first="Vista de archivo del Museo del Oro" data-alt-second="Otra vista del Museo del Oro">Cambiar fotografía ↗</button>
                </article>

                <article class="comparison-card">
                    <div class="comparison-image">
                        <img src="imagenes/plaza bolivar.jpg" alt="Primera vista de la Plaza de Bolívar" loading="lazy">
                        <span>VISTA 01</span>
                    </div>
                    <h4>Plaza de Bolívar</h4>
                    <p>Compara las perspectivas de uno de los espacios más conocidos del centro.</p>
                    <button type="button" class="comparison-switch" data-first="imagenes/plaza bolivar.jpg" data-second="imagenes/plaza moderno.jpg" data-alt-first="Vista de la Plaza de Bolívar" data-alt-second="Otra vista de la Plaza de Bolívar">Cambiar fotografía ↗</button>
                </article>

                <article class="comparison-card">
                    <div class="comparison-image">
                        <img src="imagenes/monserrate medio.jpg" alt="Primera vista de Monserrate" loading="lazy">
                        <span>VISTA 01</span>
                    </div>
                    <h4>Monserrate</h4>
                    <p>Explora distintas vistas del cerro y su relación con la ciudad.</p>
                    <button type="button" class="comparison-switch" data-first="imagenes/monserrate medio.jpg" data-second="imagenes/monserrate moderno.jpg" data-alt-first="Vista del cerro de Monserrate" data-alt-second="Otra vista del cerro de Monserrate">Cambiar fotografía ↗</button>
                </article>

                <article class="comparison-card">
                    <div class="comparison-image">
                        <img src="imagenes/lago medio.jpg" alt="Primera vista del Parque Simón Bolívar" loading="lazy">
                        <span>VISTA 01</span>
                    </div>
                    <h4>Parque Simón Bolívar</h4>
                    <p>Descubre diferentes perspectivas de este espacio verde.</p>
                    <button type="button" class="comparison-switch" data-first="imagenes/lago medio.jpg" data-second="imagenes/lago moderno.jpg" data-alt-first="Vista del parque y su lago" data-alt-second="Otra vista del parque y su lago">Cambiar fotografía ↗</button>
                </article>
            </div>
            <p class="comparison-disclaimer">Nota: las fotografías ofrecen perspectivas diferentes; no todas constituyen registros fechados de una comparación histórica exacta.</p>
        `;

        const timeline = $("#timeline-section");
        if (timeline) timeline.after(comparisons);
        else section.after(comparisons);

        $$(".comparison-switch", comparisons).forEach(button => {
            let showingSecond = false;
            button.addEventListener("click", () => {
                const card = button.closest(".comparison-card");
                const image = $("img", card);
                const label = $(".comparison-image span", card);

                showingSecond = !showingSecond;
                image.classList.add("changing");

                window.setTimeout(() => {
                    image.src = showingSecond ? button.dataset.second : button.dataset.first;
                    image.alt = showingSecond ? button.dataset.altSecond : button.dataset.altFirst;
                    label.textContent = showingSecond ? "VISTA 02" : "VISTA 01";
                    image.classList.remove("changing");
                }, 160);
            });
        });
    }

    createComparisons();

    /* =================================================
       10. CUESTIONARIO INTERACTIVO
       ================================================= */

    function createQuiz() {
        const closing = $(".closing");
        if (!closing || $("#history-quiz")) return;

        const quiz = document.createElement("section");
        quiz.id = "history-quiz";
        quiz.className = "quiz-section reveal";

        quiz.innerHTML = `
            <div class="quiz-intro">
                <span class="section-kicker">PON A PRUEBA LO QUE APRENDISTE</span>
                <h2>¿Cuánto conoces <em>Bogotá?</em></h2>
                <p>Responde estas preguntas y descubre cuánto recuerdas de este recorrido.</p>
            </div>

            <div class="quiz-card">
                <div class="quiz-topline">
                    <span id="quiz-progress-label">PREGUNTA 01 DE 05</span>
                    <span id="quiz-score-label">0 PUNTOS</span>
                </div>
                <div class="quiz-progress"><span id="quiz-progress-fill"></span></div>
                <h3 id="quiz-question">¿Qué institución administra el Museo del Oro?</h3>
                <div class="quiz-options" id="quiz-options"></div>
                <p class="quiz-feedback" id="quiz-feedback" aria-live="polite"></p>
                <div class="quiz-controls">
                    <button type="button" id="quiz-next" disabled>Siguiente pregunta →</button>
                </div>
            </div>
        `;

        closing.before(quiz);

        const questions = [
            {
                q: "¿Qué institución administra el Museo del Oro?",
                options: ["Banco de la República", "Alcaldía de Bogotá", "Ministerio de Transporte"],
                answer: 0,
                explanation: "El Museo del Oro es administrado por el Banco de la República."
            },
            {
                q: "¿Qué culturas habitaron el altiplano cundiboyacense antes de la colonia?",
                options: ["Muiscas", "Incas", "Mapuches"],
                answer: 0,
                explanation: "Los muiscas habitaron territorios del altiplano cundiboyacense."
            },
            {
                q: "¿Cuál de estos edificios está junto a la Plaza de Bolívar?",
                options: ["Capitolio Nacional", "Estadio El Campín", "Biblioteca Virgilio Barco"],
                answer: 0,
                explanation: "El Capitolio Nacional forma parte del conjunto arquitectónico que rodea la plaza."
            },
            {
                q: "¿Qué representa Monserrate para Bogotá?",
                options: ["Un referente paisajístico y religioso", "Un puerto marítimo", "Una zona de cultivo de café"],
                answer: 0,
                explanation: "Monserrate es un referente geográfico, paisajístico, turístico y religioso."
            },
            {
                q: "¿Qué función cumple el Parque Simón Bolívar?",
                options: ["Recreación, deporte y encuentro", "Centro de operaciones portuarias", "Zona minera"],
                answer: 0,
                explanation: "Es un gran espacio público para actividades recreativas, deportivas y culturales."
            }
        ];

        let current = 0;
        let score = 0;
        let answered = false;

        const question = $("#quiz-question", quiz);
        const options = $("#quiz-options", quiz);
        const feedback = $("#quiz-feedback", quiz);
        const next = $("#quiz-next", quiz);
        const progressLabel = $("#quiz-progress-label", quiz);
        const scoreLabel = $("#quiz-score-label", quiz);
        const progressFill = $("#quiz-progress-fill", quiz);

        function renderQuestion() {
            answered = false;
            const item = questions[current];

            progressLabel.textContent = `PREGUNTA ${String(current + 1).padStart(2, "0")} DE 05`;
            scoreLabel.textContent = `${score} PUNTOS`;
            progressFill.style.width = `${(current / questions.length) * 100}%`;
            question.textContent = item.q;
            feedback.textContent = "";
            next.disabled = true;
            next.textContent = current === questions.length - 1 ? "Ver resultado →" : "Siguiente pregunta →";
            options.innerHTML = "";

            item.options.forEach((option, index) => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "quiz-option";
                button.textContent = option;

                button.addEventListener("click", () => {
                    if (answered) return;
                    answered = true;

                    const correct = index === item.answer;
                    if (correct) score++;

                    $$(".quiz-option", options).forEach((choice, i) => {
                        choice.disabled = true;
                        if (i === item.answer) choice.classList.add("correct");
                        else if (i === index) choice.classList.add("incorrect");
                    });

                    feedback.textContent = `${correct ? "¡Muy bien!" : "Esta vez no."} ${item.explanation}`;
                    scoreLabel.textContent = `${score} PUNTOS`;
                    next.disabled = false;
                });

                options.appendChild(button);
            });
        }

        next.addEventListener("click", () => {
            if (!answered) return;

            if (current < questions.length - 1) {
                current++;
                renderQuestion();
                return;
            }

            progressFill.style.width = "100%";
            progressLabel.textContent = "RECORRIDO COMPLETADO";
            question.textContent = `Obtuviste ${score} de ${questions.length} respuestas correctas.`;
            options.innerHTML = "";
            feedback.textContent =
                score === 5
                    ? "¡Excelente! Tienes una gran memoria histórica."
                    : score >= 3
                        ? "¡Buen recorrido! Ya conoces varios detalles de Bogotá."
                        : "¡Sigue explorando! Puedes volver a leer las secciones y aprender más.";
            next.disabled = false;
            next.textContent = "Volver a intentar ↻";
            next.onclick = () => {
                current = 0;
                score = 0;
                next.onclick = null;
                renderQuestion();
            };
        });

        renderQuestion();
    }

    createQuiz();

    /* 11. EFECTO SUAVE EN TARJETAS */

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        $$(".fact-card, .comparison-card, .history-card").forEach(card => {
            card.addEventListener("pointermove", event => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width;
                const y = (event.clientY - rect.top) / rect.height;
                card.style.setProperty("--pointer-x", `${x * 100}%`);
                card.style.setProperty("--pointer-y", `${y * 100}%`);
            });
        });
    }

    /* 12. REVELAR LOS MÓDULOS NUEVOS */

    observeReveals(document);

    /* 13. AÑO DEL FOOTER */

    const footerYear = $(".site-footer > span");
    if (footerYear) {
        footerYear.textContent = `© ${new Date().getFullYear()} · BOGOTÁ EN EL TIEMPO`;
    }

    document.body.classList.add("page-loaded");

    console.log("Bogotá en el Tiempo: experiencia interactiva cargada.");
});
