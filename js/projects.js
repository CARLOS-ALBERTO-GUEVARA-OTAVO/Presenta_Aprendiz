document.addEventListener('DOMContentLoaded', () => {
    // --- DATOS DE LOS PROYECTOS ---
    const projectsData = {
        "flotaxa": {
            title: "Flotaxa AGC",
            subtitle: "Gestión Integral de Documentación Vehicular",
            description: `
                <p><strong>Plataforma web integral</strong> diseñada para la gestión vehicular y recordatorios automatizados. Su objetivo principal es evitar olvidos en la renovación de documentos críticos como el SOAT y la Tecnomecánica.</p>
                <p>El sistema recopila información clave mediante formularios intuitivos y, a través de algoritmos internos, calcula las fechas de vencimiento exactas para notificar al usuario oportunamente vía <strong>SMS o correo electrónico</strong>.</p>
                <p>Además de la documentación legal, la plataforma permite:</p>
                <ul style="margin-left: 20px; margin-bottom: 15px;">
                    <li>Consulta de multas de tránsito en tiempo real.</li>
                    <li>Gestión de mantenimiento preventivo (cambio de aceite, desgaste de llantas, frenos).</li>
                    <li>Soporte para múltiples tipos de vehículos: carros, motos, camiones, etc.</li>
                </ul>
                <p>Es una solución completa para mantener tu vehículo al día y evitar sanciones, automatizando procesos que tradicionalmente se hacían de forma manual.</p>
            `,
            images: [
                "img/proyecto_web.png",
                "img/proyecto_web.1.png",
                "img/proyecto_web.1.2.png",
                "img/proyecto_web.1.3.png",
                "img/proyecto_web.1.4.png",
                "img/proyecto_web.1.5.png",
                "img/proyecto_web.1.6.png",
                "img/proyecto_web.1.7.png",
                "img/proyecto_web.1.8.png",
                "img/proyecto_web.1.9.png",
                "img/proyecto_web.1.10.png",
                "img/proyecto_web.1.11.png",
                "img/proyecto_web.1.12.png",
                "img/proyecto_web.1.13.png" // Solo dejamos la que existe por ahora
            ] 
        },
        "soporte": {
            title: "Soporte Biofix",
            subtitle: "Sistema Centralizado de Gestión de Tickets",
            description: `
                <p>Solución de software interna desarrollada para <strong>optimizar la gestión de incidencias</strong> en el área de TICS. Este proyecto nace de la necesidad de organizar las peticiones que anteriormente se dispersaban en correos electrónicos o solicitudes verbales, lo que ocasionaba pérdidas de información y retrasos.</p>
                <p><strong>Características principales:</strong></p>
                <ul style="margin-left: 20px; margin-bottom: 15px;">
                    <li>Centralización de solicitudes en una plataforma única.</li>
                    <li>Flujo de trabajo organizado con estados (Pendiente, En Proceso, Resuelto).</li>
                    <li>Asignación de tareas a técnicos específicos.</li>
                    <li>Historial de incidencias para análisis de problemas recurrentes.</li>
                </ul>
                <p>Su arquitectura escalable permite la futura integración de nuevos módulos según el crecimiento de la empresa, garantizando una respuesta ágil y eficiente a las necesidades tecnológicas de la organización.</p>
            `,
            images: [
                "img/Proyecto1.2.png",
                "img/Proyecto1.3.png",
                "img/Proyecto1.4.png",
                "img/Proyecto1.5.png",
                "img/Proyecto1.6.png",
                "img/Proyecto1.7.png",
                "img/Proyecto1.8.png",
                "img/Proyecto1.9.png",
                "img/Proyecto1.10.png"
            ]
        },
        "gestor": {
            title: "Gestor Documental Biofix",
            subtitle: "API REST para Administración de Archivos",
            description: `
                <p>Sistema robusto diseñado para resolver la complejidad en la búsqueda y administración de archivos en el área de TICS. Esta herramienta elimina la confusión de rutas de almacenamiento mediante una indexación eficiente, permitiendo búsquedas rápidas y precisas.</p>
                <p>El software empodera a los administradores permitiéndoles:</p>
                <ul style="margin-left: 20px; margin-bottom: 15px;">
                    <li>Generar reportes dinámicos sobre el inventario documental.</li>
                    <li>Gestionar permisos de acceso de manera granular basada en roles (RBAC).</li>
                    <li>Organizar la estructura de carpetas de forma lógica y segura.</li>
                </ul>
                <p>Es una pieza clave para asegurar la integridad, seguridad y accesibilidad de la información corporativa crítica.</p>
            `,
            images: [
                "img/Proyecto2.png",
                "img/Proyecto2.1.png",
                "img/Proyecto2.2.png",
                "img/Proyecto2.3.png",
                "img/Proyecto2.4.png",
                "img/Proyecto2.5.png",
                "img/Proyecto2.6.png",
                "img/Proyecto2.7.png"
            ]
        },
        "herramientas": {
            title: "Control de Herramientas CLI",
            subtitle: "Sistema de Inventario por Consola",
            description: `
                <p>Aplicativo especializado para la administración de inventarios en talleres, desarrollado bajo una interfaz de línea de comandos (CLI) para máxima eficiencia y rapidez.</p>
                <p>Este software digitaliza el proceso de <strong>préstamo y devolución de herramientas</strong>, reemplazando los registros manuales en papel que son propensos a errores y pérdidas.</p>
                <p>Ofrece un control en tiempo real del stock, permitiendo identificar rápidamente quién tiene cada herramienta y su estado actual. Es una solución ideal para entornos donde la velocidad y la precisión del inventario son fundamentales para la operatividad diaria.</p>
            `,
            images: [
                "img/Proyecto4.png",
                "img/Proyecto4.1.png"
            ]
        },
        "nextwave": {
            title: "NextWave Technologies",
            subtitle: "Portafolio de Servicios Tecnológicos",
            description: `
                <p>Plataforma corporativa moderna que consolida una oferta integral de servicios tecnológicos, fusionando experiencia en <strong>redes y desarrollo de software</strong>.</p>
                <p>Este proyecto actúa como vitrina de negocio y portafolio profesional, reflejando nuestras capacidades técnicas e identidad. En la plataforma, los usuarios pueden:</p>
                <ul style="margin-left: 20px; margin-bottom: 15px;">
                    <li>Explorar un catálogo detallado de servicios de programación e infraestructura.</li>
                    <li>Conocer nuestra trayectoria y filosofía de trabajo.</li>
                    <li>Visualizar proyectos exitosos realizados con tecnologías de vanguardia.</li>
                </ul>
                <p>Es el punto de contacto directo para clientes potenciales que buscan soluciones tecnológicas a medida, caracterizadas por la calidad y la innovación.</p>
            `,
            images: [
                "img/proyecto3.png",
                "img/proyecto3.1.png",
                "img/proyecto3.2.png",
                "img/proyecto3.3.png",
                "img/proyecto3.4.png"
            ]
        }
    };

    // --- LÓGICA DEL MODAL Y CARRUSEL ---
    const modal = document.getElementById('project-modal');
    const overlay = document.getElementById('overlay'); // Asegúrate de que este ID exista en tu HTML (usualmente compartido con las cards)
    const modalTitle = document.getElementById('modal-title');
    const modalSubtitle = document.getElementById('modal-subtitle');
    const modalDesc = document.getElementById('modal-desc');
    const modalTech = document.getElementById('modal-tech');
    
    // Elementos del Carrusel
    const track = document.getElementById('carousel-track');
    const btnPrev = document.getElementById('carousel-prev');
    const btnNext = document.getElementById('carousel-next');
    const btnFullscreen = document.getElementById('carousel-fullscreen');
    const carouselContainer = document.querySelector('.carousel-container');
    const indicatorsContainer = document.getElementById('carousel-indicators');
    
    let currentSlide = 0;
    let totalSlides = 0;

    // Función para abrir el modal
    window.openProjectModal = (card) => {
        const btn = card.querySelector('.project-details-btn');
        if (!btn) return;
        
        const projectId = btn.getAttribute('data-id');
        const data = projectsData[projectId];

        if (!data) return;

        // 1. Llenar Textos
        modalTitle.textContent = data.title;
        modalSubtitle.textContent = data.subtitle;
        modalDesc.innerHTML = data.description;
        
        // Clonar iconos de tecnología de la tarjeta original
        const techHtml = card.querySelector('.project-flip-footer').innerHTML;
        modalTech.innerHTML = techHtml;

        // 2. Configurar Carrusel
        setupCarousel(data.images);

        // 3. Mostrar Modal
        overlay.classList.add('active');
        modal.classList.add('active');
    };

    function setupCarousel(images) {
        track.innerHTML = '';
        indicatorsContainer.innerHTML = '';
        currentSlide = 0;
        
        // Si no hay imágenes definidas, usar una por defecto
        const imgsToLoad = (images && images.length > 0) ? images : ['img/placeholder.png'];
        totalSlides = imgsToLoad.length;

        imgsToLoad.forEach((src, index) => {
            // Crear Slide
            const img = document.createElement('img');
            img.src = src;
            img.classList.add('carousel-slide');
            // Si la imagen falla, poner un placeholder
            img.onerror = function() { this.src = 'https://via.placeholder.com/800x400?text=Imagen+No+Disponible'; };
            track.appendChild(img);

            // Crear Indicador (puntito)
            const dot = document.createElement('div');
            dot.classList.add('indicator');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            indicatorsContainer.appendChild(dot);
        });

        updateCarousel();
    }

    function goToSlide(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        
        currentSlide = index;
        updateCarousel();
    }

    function updateCarousel() {
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Actualizar puntitos
        const dots = document.querySelectorAll('.indicator');
        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentSlide);
        });
    }

    // Eventos del Carrusel
    if(btnPrev) btnPrev.addEventListener('click', () => goToSlide(currentSlide - 1));
    if(btnNext) btnNext.addEventListener('click', () => goToSlide(currentSlide + 1));

    // Evento Pantalla Completa
    if(btnFullscreen && carouselContainer) {
        btnFullscreen.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                carouselContainer.requestFullscreen().catch(err => {
                    console.error(`Error al intentar pantalla completa: ${err.message}`);
                });
            } else {
                document.exitFullscreen();
            }
        });
    }

    // Función para cerrar
    window.closeProjectModal = () => {
        overlay.classList.remove('active');
        modal.classList.remove('active');
    };

    // Asignar evento a todos los botones "Saber Más"
    document.querySelectorAll('.project-details-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Buscar la tarjeta padre más cercana
            const card = e.target.closest('.project-flip-card');
            openProjectModal(card);
        });
    });

    // Cerrar al dar clic en el overlay
    if(overlay) {
        overlay.addEventListener('click', () => {
            if (modal.classList.contains('active')) {
                closeProjectModal();
            }
        });
    }
});