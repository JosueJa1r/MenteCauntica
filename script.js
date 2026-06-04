// Mente Cuántica - Premium Logic Sheet

// 1. Dataset for Services & Modales
const servicesData = {
    biotrohn: {
        title: "Zapper Biotrohn",
        tagline: "Estimulación Celular por Biofrecuencias contra Patógenos",
        desc: "El Zapper Biotrohn es una avanzada tecnología de resonancia bioeléctrica basada en las investigaciones de la Dra. Hulda Clark y el Dr. Robert Beck. Funciona transmitiendo micro-corrientes eléctricas seguras y precisas que estimulan los órganos internos, mejoran el sistema inmune y neutralizan patógenos como bacterias, virus, parásitos y hongos de forma inmediata y sin necesidad de medicamentos sintéticos.",
        hasSearch: true
    },
    prana: {
        title: "Energía Vital Prana",
        tagline: "Armonización del flujo energético universal en cuerpo y espíritu",
        desc: "El Prana es la esencia invisible de la vida que respiramos y absorbemos del universo. Mediante terapias de canalización pránica, balanceamos tu cuerpo energético para liberar tensiones profundas, revitalizar órganos y desvanecer bloqueos emocionales acumulados. Esta terapia restablece la conexión natural entre tu cuerpo físico y tu ser espiritual, promoviendo vitalidad y paz mental.",
        hasSearch: false
    },
    campos: {
        title: "Campos Electromagnéticos Pulsantes",
        tagline: "Restauración celular profunda mediante la Cama Magnética CCMP",
        desc: "La Cama de Campos Magnéticos Pulsantes (CCMP) emite ondas electromagnéticas de baja frecuencia que actúan a nivel celular. Restablece la polaridad eléctrica de las células (homeostasis), mejorando la absorción de nutrientes, acelerando la regeneración de tejidos y aliviando dolores musculares y articulares crónicos. Ayuda a regular el sistema nervioso y a estabilizar el sistema endocrino.",
        hasSearch: false
    },
    biomagnetismo: {
        title: "Biomagnetismo Terapéutico",
        tagline: "Par Biomagnético y Kinesiología para el Balance Biológico",
        desc: "Desarrollada por el Dr. Isaac Goiz, la técnica del Par Biomagnético utiliza imanes de mediana intensidad para equilibrar el pH de zonas específicas del cuerpo. Combinado con el test neuromuscular de la Kinesiología cuántica, detecta desequilibrios físicos y emocionales, buscando la causa (el Bio-Shock emocional) para neutralizar virus, bacterias, hongos y parásitos a nivel global.",
        hasSearch: false
    },
    barras: {
        title: "Barras Access",
        tagline: "Liberación de pensamientos, ideas y limitaciones conscientes",
        desc: "Las barras de Access consisten en tocar suavemente 32 puntos específicos en la cabeza. Al activarse, estas barras disipan electromagnéticamente la carga de pensamientos, creencias limitantes, emociones reprimidas y juicios acumulados a lo largo de tu vida. Es equivalente a limpiar el disco duro de tu mente para crear espacio para la paz, la creatividad y la abundancia infinita.",
        hasSearch: false
    },
    facelift: {
        title: "Facelift Access",
        tagline: "Rejuvenecimiento energético facial y celular sin cirugía",
        desc: "El Facelift Energético de Access es un proceso dinámico que restaura, aviva y rejuvenece las células de la cara y el cuello. A través de un toque sutil y nutritivo, se activan flujos de energía que liberan tensiones faciales, reducen arrugas y disuelven los juicios de envejecimiento que has proyectado en tu rostro. Brinda un aspecto radiante y una sensación de ligereza en todo el organismo.",
        hasSearch: false
    },
    vortex: {
        title: "Quantum Vortex",
        tagline: "Conexión energética y resonancia subatómica",
        desc: "Quantum Vortex se basa en la teoría cuántica de que todo el universo está interconectado por campos de energía. A través de la sintonización de frecuencias subatómicas, restablecemos el flujo de tu red energética individual, alineándola con el flujo universal. Permite sanar a nivel celular y espiritual, ayudando a resolver desequilibrios que trascienden el tiempo y el espacio ordinarios.",
        hasSearch: false
    },
    equilibrio: {
        title: "Equilibrio Celular",
        tagline: "Homeostasis metabólica y regulación de energía",
        desc: "Es el soporte biológico mediante el cual tu cuerpo equilibra su producción y consumo de energía para un óptimo funcionamiento de los órganos. Mediante la terapia de equilibrio celular, apoyamos los sistemas que regulan tu metabolismo, optimizamos la conversión de alimentos en energía celular, ayudamos a regular hormonas como la insulina y el glucagón, y estabilizamos tu homeostasis.",
        hasSearch: false
    }
};

// 2. Dataset for Biotrohn Conditions
const biotrohnConditions = [
    "MALASSEZIA FURFUR", "DETOX DR. BECK", "ZAPPER DRA. CLARK", "GLÓBULOS BLANCOS", 
    "CIRCULACIÓN SANGUÍNEA", "SISTEMA LINFÁTICO", "ESTIMULO INMUNE", "ESTABILIZACIÓN INMUNE", 
    "ANTI CONVULSIÓN", "ARTRITIS", "REUMA", "LUPUS ERITEMATOSO", "FATIGA CRÓNICA", 
    "FIBROMIALGIA", "PSORIASIS", "ESCLEROSIS MÚLTIPLE", "ELA / LOU GERIG", 
    "HIPERTIROIDISMO", "HIPOTIROIDISMO", "PANCREATITIS", "HEPATITIS", "VERRUGAS", 
    "ÚLCERAS", "PÓLIPOS UTERINOS", "TUMORES MALIGNOS", "SARCOMA", "TEMBLOR DE MANOS", 
    "HEMORROIDES", "OBESIDAD", "FLATULENCIA", "ANGINA DE PECHO", "ESTÍMULO HIGADO", 
    "ESTÍMULO RENAL", "GLANDULA SUPRARRENAL", "VESICULA BILIAR", "PROSTATITIS", 
    "ADICCIONES", "ANOREXIA", "INFERTILIDAD", "MENOPAUSIA", "LÍQUEN", "POLIPOS", 
    "PERIODONTITIS", "GINGIVITIS", "ACNÉ", "AMIGDALITIS", "AUTISMO - T.E.A.", "SARAMPIÓN"
];

// 3. Dataset for Therapy Recommender Widget
const recommendations = {
    mental: {
        therapyId: "barras",
        title: "Barras Access",
        subtitle: "Recomendado para liberar estrés, ansiedad y mente saturada",
        desc: "Para disipar el estrés mental acumulado y las creencias limitantes, la terapia de Barras Access es idónea. Al tocar suavemente los 32 puntos en tu cabeza, liberarás la sobrecarga electromagnética de pensamientos y juicios, devolviendo paz, claridad e inspirando nuevas posibilidades.",
        waMsg: "Hola,%20me%20interesa%20agendar%20una%20cita%20de%20Barras%20Access%20para%20reducir%20el%20estrés%20y%20la%20ansiedad."
    },
    physical: {
        therapyId: "biotrohn",
        title: "Zapper Biotrohn",
        subtitle: "Recomendado para infecciones, virus, bacterias y patógenos",
        desc: "Si buscas tratar afecciones físicas específicas o desintoxicar tu organismo, el Zapper Biotrohn ofrece frecuencias bioeléctricas que estimulan los órganos y eliminan patógenos de forma segura. Es un excelente estimulante inmune para patologías crónicas e infecciosas.",
        waMsg: "Hola,%20quisiera%20agendar%20una%20sesión%20de%20Zapper%20Biotrohn%20para%20atender%20un%20malestar%20físico."
    },
    cellular: {
        therapyId: "campos",
        title: "Campos Electromagnéticos Pulsantes (CCMP)",
        subtitle: "Recomendado para la homeostasis energética celular y dolores crónicos",
        desc: "Para regular tu metabolismo, aliviar dolores corporales severos y restaurar la carga eléctrica natural de tus células, la Cama de Campos Magnéticos Pulsantes (CCMP) ayuda a rebalancear el sistema celular completo, influyendo sobre el sistema endocrino y el sistema nervioso central.",
        waMsg: "Hola,%20me%20gustaría%20saber%20más%20y%20agendar%20una%20cita%20para%20la%20Cama%20de%20Campos%20Electromagnéticos%20Pulsantes."
    },
    emotional: {
        therapyId: "biomagnetismo",
        title: "Biomagnetismo y Kinesiología Cuántica",
        subtitle: "Recomendado para sanar shocks emocionales y equilibrar el pH corporal",
        desc: "Si sientes bloqueos emocionales recurrentes (Bio-Shock) o desequilibrios orgánicos, combinamos el Par Biomagnético con Kinesiología cuántica. A través del test neuromuscular, leemos las respuestas del cuerpo y colocamos imanes de equilibrio para alinear tu bienestar físico y emocional.",
        waMsg: "Hola,%20quisiera%20agendar%20un%20tratamiento%20de%20Biomagnetismo%20y%20Kinesiología%20para%20sanar%20bloqueos%20emocionales."
    },
    beauty: {
        therapyId: "facelift",
        title: "Facelift Access",
        subtitle: "Recomendado para el rejuvenecimiento y la renovación celular facial",
        desc: "Para rejuvenecer tu rostro y liberar los juicios estéticos de tu cuerpo, el Facelift de Access estimula las células de la cara y el cuello mediante toques gentiles. Restaura la vitalidad celular y suaviza las líneas de expresión de manera natural.",
        waMsg: "Hola,%20me%20gustaría%20agendar%20una%20cita%20de%20Facelift%20Access%20para%20rejuvenecimiento%20energético."
    }
};

// 4. Mobile Drawer Navigation Toggle
const menuTrigger = document.getElementById('mobile-menu-trigger');
const mobileDrawer = document.getElementById('mobile-drawer');
const drawerOverlay = document.getElementById('drawer-overlay');
const closeDrawer = document.getElementById('close-drawer');
const drawerLinks = document.querySelectorAll('.drawer-link');

function openMenu() {
    mobileDrawer.classList.add('active');
    drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeMenu() {
    mobileDrawer.classList.remove('active');
    drawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

if (menuTrigger) menuTrigger.addEventListener('click', openMenu);
if (closeDrawer) closeDrawer.addEventListener('click', closeMenu);
if (drawerOverlay) drawerOverlay.addEventListener('click', closeMenu);

drawerLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

// 5. Header scroll effect
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 6. Intersection Observer for Fade-in-up animations
const fadeSections = document.querySelectorAll('.fade-in-section');
const observerOptions = {
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // Animation runs once
        }
    });
}, observerOptions);

fadeSections.forEach(section => {
    observer.observe(section);
});

// 7. Active Navigation Link Tracker based on Scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// 8. Interactive Therapy Recommender Logic
const selectorButtons = document.querySelectorAll('.selector-opt-btn');
const resultContainer = document.getElementById('selector-result');

selectorButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Toggle active button class
        selectorButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const category = button.getAttribute('data-category');
        const data = recommendations[category];
        
        if (data) {
            renderRecommenderResult(data);
        }
    });
});

function renderRecommenderResult(data) {
    resultContainer.innerHTML = `
        <div class="selector-result-card">
            <div class="result-card-header">
                <h3>${data.title}</h3>
                <span class="result-tag">Recomendación Ideal</span>
            </div>
            <p class="selector-prompt" style="font-size: 1rem; text-align: left; margin-bottom: 8px; font-weight: 500;">
                ${data.subtitle}
            </p>
            <p>${data.desc}</p>
            <div class="result-actions">
                <a href="https://wa.me/525618507408?text=${data.waMsg}" target="_blank" class="btn btn-whatsapp">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.03 2c-5.52 0-10 4.48-10 10a9.96 9.96 0 001.25 4.87l-.02.04-1.2 4.38 4.49-1.18a9.86 9.86 0 005.48 1.89c5.52 0 10-4.48 10-10s-4.48-10-10-10zm5.7 13.91c-.24.68-1.24 1.25-1.7 1.29-.46.04-.91.22-2.92-.58-2.58-1.02-4.22-3.65-4.35-3.82-.13-.17-1.04-1.38-1.04-2.63 0-1.25.65-1.86.88-2.1.23-.24.5-.3.67-.3.17 0 .34.01.49.02.16.01.37-.06.58.44.22.52.75 1.83.82 1.97.07.14.12.3.02.49-.1.19-.15.3-.3.47-.15.18-.32.4-.46.54-.16.15-.33.32-.14.65.19.32.84 1.39 1.81 2.25.97.86 1.78 1.13 2.11 1.29.33.16.53.13.73-.1.2-.23.85-.99 1.08-1.33.23-.34.46-.28.78-.16.32.12 2.04 1.01 2.39 1.18.35.17.58.25.67.4.09.15.09.87-.15 1.55z"/></svg>
                    Reservar esta Terapia
                </a>
                <button class="btn-text-gold" onclick="openDetails('${data.therapyId}')">Ver Detalles Técnicos &rarr;</button>
            </div>
        </div>
    `;
}

// 9. Details Modal Logic
const modal = document.getElementById('details-modal');
const modalOverlay = document.getElementById('modal-overlay');
const closeModalBtn = document.getElementById('close-modal');
const modalBody = document.getElementById('modal-body');

// Bind to card buttons
document.querySelectorAll('.service-card').forEach(card => {
    const btn = card.querySelector('.open-modal-btn');
    if (btn) {
        btn.addEventListener('click', () => {
            const serviceId = card.getAttribute('data-service-id');
            openDetails(serviceId);
        });
    }
});

if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

function openDetails(serviceId) {
    const data = servicesData[serviceId];
    if (!data) return;
    
    // Construct html inside modal
    let html = `
        <h2>${data.title}</h2>
        <p class="modal-tagline">${data.tagline}</p>
        <p class="modal-desc">${data.desc}</p>
    `;
    
    // Add Biotrohn special condition widget
    if (data.hasSearch) {
        html += `
            <div class="biotrohn-search-container">
                <h4>Buscador de Padecimientos Tratados</h4>
                <p>Ingresa tu padecimiento o síntoma para verificar si existen frecuencias Biotrohn disponibles.</p>
                <div class="search-input-wrapper">
                    <input type="text" id="biotrohn-search-input" placeholder="Buscar padecimiento (ej. Artritis, Fibromialgia, Acné)..." oninput="filterConditions(this.value)">
                </div>
                <div class="conditions-results" id="biotrohn-results">
                    ${biotrohnConditions.map(cond => `<span class="condition-badge" data-name="${cond.toLowerCase()}">${cond}</span>`).join('')}
                </div>
            </div>
        `;
    }
    
    // Add Action Buttons
    html += `
        <div class="modal-actions">
            <a href="https://wa.me/525618507408?text=Hola,%20me%20gustaría%20agendar%20una%20sesión%20de%20${encodeURIComponent(data.title)}" target="_blank" class="btn btn-whatsapp">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.03 2c-5.52 0-10 4.48-10 10a9.96 9.96 0 001.25 4.87l-.02.04-1.2 4.38 4.49-1.18a9.86 9.86 0 005.48 1.89c5.52 0 10-4.48 10-10s-4.48-10-10-10zm5.7 13.91c-.24.68-1.24 1.25-1.7 1.29-.46.04-.91.22-2.92-.58-2.58-1.02-4.22-3.65-4.35-3.82-.13-.17-1.04-1.38-1.04-2.63 0-1.25.65-1.86.88-2.1.23-.24.5-.3.67-.3.17 0 .34.01.49.02.16.01.37-.06.58.44.22.52.75 1.83.82 1.97.07.14.12.3.02.49-.1.19-.15.3-.3.47-.15.18-.32.4-.46.54-.16.15-.33.32-.14.65.19.32.84 1.39 1.81 2.25.97.86 1.78 1.13 2.11 1.29.33.16.53.13.73-.1.2-.23.85-.99 1.08-1.33.23-.34.46-.28.78-.16.32.12 2.04 1.01 2.39 1.18.35.17.58.25.67.4.09.15.09.87-.15 1.55z"/></svg>
                Agendar por WhatsApp
            </a>
            <button class="btn btn-outline" onclick="closeModal()">Cerrar Ventana</button>
        </div>
    `;
    
    modalBody.innerHTML = html;
    
    modal.classList.add('active');
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Make openDetails available globally for inline onclick handlers
window.openDetails = openDetails;
window.closeModal = closeModal;

// 10. Filter Conditions inside Biotrohn Widget
function filterConditions(query) {
    const cleanQuery = query.toLowerCase().trim();
    const badges = document.querySelectorAll('.condition-badge');
    const resultsContainer = document.getElementById('biotrohn-results');
    
    let matchesCount = 0;
    
    badges.forEach(badge => {
        const name = badge.getAttribute('data-name');
        
        if (cleanQuery === '') {
            badge.style.display = '';
            badge.classList.remove('matched');
        } else if (name.includes(cleanQuery)) {
            badge.style.display = '';
            badge.classList.add('matched');
            matchesCount++;
        } else {
            badge.style.display = 'none';
            badge.classList.remove('matched');
        }
    });
}
window.filterConditions = filterConditions;
