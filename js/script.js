const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');
const leverControl = document.getElementById('lever-control');
const overlay = document.getElementById('overlay');
const winnerMessage = document.getElementById('winner-message');
const winnerText = document.getElementById('winner-text');

// Configuración de los sectores (Colores y IDs deben coincidir con tu HTML)
const sectors = [
    { color: "#FF5733", label: "Capacitación", id: "card-capacitacion" },
    { color: "#3498DB", label: "Desarrollo Soft.", id: "card-desarrollo" },
    { color: "#F1C40F", label: "Gestión Documental", id: "card-gestion" },
    { color: "#9B59B6", label: "Soporte Técnico", id: "card-soporte" },
    { color: "#E74C3C", label: "Ciberseguridad", id: "card-seguridad" },
    { color: "#2ECC71", label: "Administración", id: "card-admin" },
];

const tot = sectors.length;
const arc = (2 * Math.PI) / tot;
let currentAngle = 0; // Ángulo actual de rotación

// Función para dibujar la ruleta
function drawWheel() {
    // Limpiar canvas
    ctx.clearRect(0, 0, 600, 600);

    // --- DIBUJAR BORDE EXTERIOR (EFECTO ORO LUJO) ---
    const rimGradient = ctx.createLinearGradient(100, 100, 500, 500);
    rimGradient.addColorStop(0, "#BF953F"); // Oro oscuro
    rimGradient.addColorStop(0.25, "#FCF6BA"); // Oro claro
    rimGradient.addColorStop(0.5, "#B38728"); // Oro medio
    rimGradient.addColorStop(0.75, "#FBF5B7"); // Oro brillante
    rimGradient.addColorStop(1, "#AA771C"); // Oro oscuro

    ctx.beginPath();
    ctx.arc(300, 300, 300, 0, 2 * Math.PI);
    ctx.fillStyle = rimGradient; 
    ctx.fill();

    // Aro interior oscuro para contraste
    ctx.beginPath();
    ctx.arc(300, 300, 285, 0, 2 * Math.PI);
    ctx.fillStyle = "#1a1a1a"; // Fondo casi negro para resaltar
    ctx.fill();

    // Dibujar sectores (un poco más pequeños para dejar ver el borde)
    const wheelRadius = 280; // Reducimos un poco más el radio
    sectors.forEach((sector, i) => {
        const ang = arc * i;
        ctx.save();
        
        // Dibujar sector (triángulo/arco)
        ctx.beginPath();
        ctx.fillStyle = sector.color;
        ctx.moveTo(300, 300); 
        ctx.arc(300, 300, wheelRadius, ang, ang + arc); 
        ctx.lineTo(300, 300);
        ctx.fill();
        
        // Borde blanco para separar sectores (Mejores estilos)
        ctx.lineWidth = 2; 
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();
        
        // Dibujar Texto
        ctx.translate(300, 300);
        ctx.rotate(ang + arc / 2);
        ctx.textAlign = "right"; // Alineado a la derecha (hacia el borde)
        ctx.fillStyle = "#fff";
        
        // Sombra para que se lea mejor en cualquier color
        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.shadowBlur = 5;
        
        // Ajustamos fuente y posición para que quepan los nombres largos
        ctx.font = "bold 18px 'Poppins', sans-serif"; 
        ctx.textBaseline = "middle"; // Centrado verticalmente perfecto
        ctx.fillText(sector.label, wheelRadius - 40, 0); 
        
        ctx.restore();
    });

    // --- DECORACIÓN: TORNILLOS EN EL BORDE ---
    const totalBolts = 24;
    const angleStep = (2 * Math.PI) / totalBolts;
    for(let i = 0; i < totalBolts; i++){
        const x = 300 + 292 * Math.cos(i * angleStep); 
        const y = 300 + 292 * Math.sin(i * angleStep);
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI);
        ctx.fillStyle = "#555"; // Tornillos oscuros
        ctx.fill();
        ctx.strokeStyle = "#fff"; // Borde blanco al tornillo
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // --- DIBUJAR CENTRO DE LA RULETA (HUB PREMIUM) ---
    // Sombra para dar efecto flotante al centro
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 15;

    // Gradiente del botón central (Oro)
    const hubGradient = ctx.createRadialGradient(300, 300, 10, 300, 300, 60);
    hubGradient.addColorStop(0, "#FCF6BA");
    hubGradient.addColorStop(1, "#BF953F"); 

    ctx.beginPath();
    ctx.arc(300, 300, 60, 0, 2 * Math.PI);
    ctx.fillStyle = hubGradient;
    ctx.fill();
    
    // Anillo interno del hub
    ctx.beginPath();
    ctx.arc(300, 300, 50, 0, 2 * Math.PI);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Resetear sombra
    ctx.shadowBlur = 0;

    // Texto central
    ctx.fillStyle = "#2c3e50";
    ctx.font = "bold 14px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("", 300, 300);
}

// Función para girar
function spin() {
    // Evitar doble clic
    if (leverControl.style.pointerEvents === 'none') return;
    leverControl.style.pointerEvents = 'none';

    // Animación de la palanca
    leverControl.classList.add('pulled');
    setTimeout(() => {
        leverControl.classList.remove('pulled');
    }, 500);

    // Calcular giro aleatorio (entre 3000 y 6000 grados extra)
    const spinAngle = Math.floor(3000 + Math.random() * 3000); 
    currentAngle += spinAngle;
    
    // Aplicar rotación con CSS
    canvas.style.transform = `rotate(${currentAngle}deg)`;

    // Esperar a que termine la animación (4 segundos según CSS)
    setTimeout(() => {
        leverControl.style.pointerEvents = 'auto';
        determineWinner(currentAngle);
    }, 4000);
}

// Función para calcular el ganador y mover la pantalla
function determineWinner(angle) {
    // Normalizar el ángulo a 0-360
    const actualAngle = angle % 360;
    
    const degreesPerSector = 360 / tot;
    // Ajuste matemático para alinear la flecha superior con el sector correcto
    const index = Math.floor(((360 - actualAngle + 270) % 360) / degreesPerSector);
    
    const winner = sectors[index];
    const allCards = document.querySelectorAll('.activities-grid .card');
    const targetCard = document.getElementById(winner.id);
    
    // 1. MOSTRAR MENSAJE FLOTANTE (POPUP)
    if (winnerMessage && winnerText) {
        winnerText.textContent = winner.label; // Poner nombre del ganador
        winnerMessage.classList.add('show'); // Mostrar popup
    }

    // 2. Esperar 2 segundos leyendo el mensaje antes de bajar
    setTimeout(() => {
        // Ocultar mensaje flotante
        if (winnerMessage) winnerMessage.classList.remove('show');

        // Si encontramos la tarjeta ganadora, la resaltamos y hacemos scroll
        if (targetCard) {
            // 3. Bajar suavemente hasta la tarjeta seleccionada
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });

            // 4. Esperar a que termine el scroll (1s) antes de expandir
            setTimeout(() => {
                overlay.classList.add('active');
                targetCard.classList.add('expanded');
            }, 1000);
        }

    }, 2500); // Tiempo para leer el mensaje flotante (2.5s)
}

// Función para cerrar la tarjeta expandida
function closeCard() {
    const expandedCard = document.querySelector('.card.expanded');
    if (expandedCard) {
        expandedCard.classList.remove('expanded');
    }
    overlay.classList.remove('active');
}

// Cerrar también si se hace clic en el fondo oscuro
overlay.addEventListener('click', closeCard);

// Agregar evento de clic a todas las tarjetas para expandirlas manualmente
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', function(e) {
        // Si el clic fue en el botón de cerrar o en un enlace, no hacemos nada
        if (e.target.closest('.close-btn') || e.target.tagName === 'A') return;
        
        overlay.classList.add('active');
        this.classList.add('expanded');
    });
});

// Inicializar
drawWheel();
leverControl.addEventListener('click', spin);

// Efecto de desplazamiento suave (Smooth Scroll) para los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Evita el salto instantáneo

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const headerOffset = 90; // Compensación para que el menú no tape el título
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth" // Esto hace que baje despacio y elegante
            });
        }
    });
});

// --- EFECTO DE ESCRITURA (TYPEWRITER) PARA EL HERO ---
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero h1');
    const heroDesc = document.querySelector('.hero p');
    const heroBtn = document.querySelector('.hero .btn');
    
    if (heroTitle && heroDesc) {
        // 1. Preparar elementos (Limpiar y ocultar)
        heroTitle.innerHTML = ''; 
        heroDesc.innerHTML = '';
        if(heroBtn) heroBtn.style.opacity = '0'; // Ocultar botón inicialmente
        if(heroBtn) heroBtn.style.transition = 'opacity 1s ease';

        // Función para escribir texto progresivamente
        const typeText = (element, text, speed) => {
            return new Promise(resolve => {
                let i = 0;
                function type() {
                    if (i < text.length) {
                        // Usamos textNode para evitar problemas con HTML
                        element.innerHTML += text.charAt(i);
                        i++;
                        setTimeout(type, speed);
                    } else {
                        resolve();
                    }
                }
                type();
            });
        };

        // Secuencia de animación
        async function startTyping() {
            // Parte 1: "Portafolio de "
            await typeText(heroTitle, "Portafolio de ", 50);
            
            // Parte 2: "Evidencias" (con color azul)
            const spanEvidencias = document.createElement('span');
            spanEvidencias.style.color = 'var(--secondary)';
            heroTitle.appendChild(spanEvidencias);
            await typeText(spanEvidencias, "Evidencias", 100);
            
            // Parte 3: Salto de línea
            heroTitle.appendChild(document.createElement('br'));
            
            // Parte 4: "BIOFIX" (con color rosa/rojo)
            const spanBio = document.createElement('span');
            spanBio.style.color = 'var(--accent)';
            heroTitle.appendChild(spanBio);
            await typeText(spanBio, "BIOFIX", 100);

            // Parte 5: Descripción (más rápido)
            await typeText(heroDesc, "Informe de actividades, logros y propuestas tecnológicas desarrolladas durante la etapa productiva.", 20);

            // Parte 6: Aparecer el botón suavemente al final
            if(heroBtn) heroBtn.style.opacity = '1';
        }

        // Iniciar efecto un poco después de cargar
        setTimeout(startTyping, 500);
    }
});