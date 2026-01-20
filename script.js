const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');
const leverControl = document.getElementById('lever-control');
const overlay = document.getElementById('overlay');

// Configuración de los sectores (Colores y IDs deben coincidir con tu HTML)
const sectors = [
    { color: "#FF5733", label: "Capacitación", id: "card-capacitacion" },
    { color: "#3498DB", label: "Desarrollo", id: "card-desarrollo" },
    { color: "#F1C40F", label: "Gestión Doc", id: "card-gestion" },
    { color: "#9B59B6", label: "Soporte", id: "card-soporte" },
    { color: "#E74C3C", label: "Seguridad", id: "card-seguridad" },
    { color: "#2ECC71", label: "Admin", id: "card-admin" },
];

const tot = sectors.length;
const arc = (2 * Math.PI) / tot;
let currentAngle = 0; // Ángulo actual de rotación

// Función para dibujar la ruleta
function drawWheel() {
    sectors.forEach((sector, i) => {
        const ang = arc * i;
        ctx.save();
        
        // Dibujar sector (triángulo/arco)
        ctx.beginPath();
        ctx.fillStyle = sector.color;
        ctx.moveTo(300, 300); // Nuevo Centro (600x600)
        ctx.arc(300, 300, 300, ang, ang + arc); // Nuevo Radio 300
        ctx.lineTo(300, 300);
        ctx.fill();
        
        // Borde blanco para separar sectores (Mejores estilos)
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();
        
        // Dibujar Texto
        ctx.translate(300, 300);
        ctx.rotate(ang + arc / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#fff";
        
        // Sombra para que se lea mejor en cualquier color
        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.shadowBlur = 4;
        
        ctx.font = "bold 20px Poppins"; // Letra más grande
        ctx.fillText(sector.label, 270, 10); // Ajustado al nuevo radio
        
        // Resetear sombra para lo demás
        ctx.shadowColor = "transparent";
        
        ctx.restore();
    });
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
    
    // 1. Mostrar todos los items por unos segundos
    allCards.forEach(card => card.classList.add('highlight-all'));

    // 2. Después de un tiempo, quitar el efecto y agrandar el ganador
    setTimeout(() => {
        // Quitar el highlight de todas las tarjetas
        allCards.forEach(card => card.classList.remove('highlight-all'));

        // Si encontramos la tarjeta ganadora, la resaltamos y hacemos scroll
        if (targetCard) {
            // 1. Activar fondo oscuro
            overlay.classList.add('active');
            
            // 2. Expandir tarjeta a pantalla completa
            targetCard.classList.add('expanded');
        }

    }, 1500); // El efecto "mostrar todos" dura 1.5 segundos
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