// js/dolly.js - Cerebro Central Inteligente de Dolly para la Suite SoiWork

const DOLLY_CONFIGS = {
    doct: {
        name: "Dolly (Redactora)",
        greeting: "¡Hola! Soy Dolly, tu asistente de redacción en Doct. 📝",
        buttonText: "Revisar Ortografía",
        action: function() {
            const pages = document.querySelectorAll('.a4-page');
            let fullText = "";
            pages.forEach(p => fullText += p.innerText + " ");
            const msgBox = document.getElementById('dollyText');
            const cleanText = fullText.trim();
            const lowerText = cleanText.toLowerCase();

            let encontrados = [];
            if (cleanText.length > 0 && cleanText[0] !== cleanText[0].toUpperCase() && isNaN(cleanText[0])) {
                encontrados.push("• <b>Inicio</b>: Empieza con mayúscula.");
            }

            const erroresComunes = [
                { error: "tambien", sugerencia: "¿Quisiste decir 'también'?" },
                { error: "por que", sugerencia: "Usa 'por qué' o 'porque'." },
                { error: "q", sugerencia: "Evita usar 'q' por 'que'." },
                { error: "k", sugerencia: "Cambia la 'k' por 'que'." },
                { error: "avion", sugerencia: "'avión' lleva tilde." },
                { error: "exito", sugerencia: "'éxito' lleva tilde." },
                { error: "ademas", sugerencia: "'además' lleva tilde." }
            ];

            erroresComunes.forEach(item => {
                if (lowerText.includes(item.error)) {
                    encontrados.push(`• <b>${item.error}</b>: ${item.sugerencia}`);
                }
            });

            const words = cleanText === "" ? 0 : cleanText.split(/\s+/).length;

            if (cleanText.length < 5) {
                msgBox.innerHTML = "📝 ¡Escribe un poco más en tu documento para poder revisarlo!";
            } else if (encontrados.length > 0) {
                msgBox.innerHTML = "⚠️ <b>Detalles detectados:</b><br>" + encontrados.join('<br>');
            } else {
                msgBox.innerHTML = `🎉 ¡Análisis OK!<br>• Palabras: ${words}<br>• ¡Todo luce excelente!`;
            }
        }
    },
    wereset: {
        name: "Dolly (Presentadora)",
        greeting: "¡Hola! Soy Dolly, lista para organizar tus diapositivas en Wereset. 📊",
        buttonText: "Verificar Diapositivas",
        action: function() {
            const msgBox = document.getElementById('dollyText');
            msgBox.innerHTML = "💡 <b>Consejo Wereset:</b> Asegúrate de usar pocos textos y buenas imágenes por diapositiva.";
        }
    },
    caltx: {
        name: "Dolly (Matemática)",
        greeting: "¡Hola! Soy Dolly, tu asistente de cálculos en Caltx. 🧮",
        buttonText: "Revisar Fórmulas",
        action: function() {
            const msgBox = document.getElementById('dollyText');
            msgBox.innerHTML = "📐 <b>Caltx Cerebro:</b> Revisa que tus rangos de celdas comiencen con '=' correctamente.";
        }
    },
    hath: {
        name: "Dolly (Formularios)",
        greeting: "¡Hola! Soy Dolly, optimizando tus formularios en Hath. 📋",
        buttonText: "Validar Campos",
        action: function() {
            const msgBox = document.getElementById('dollyText');
            msgBox.innerHTML = "🔍 <b>Hath:</b> Tus preguntas están guardadas localmente en el sistema con éxito.";
        }
    },
    default: {
        name: "Dolly",
        greeting: "¡Hola! Bienvenid@ a la suite SoiWork. ✨",
        buttonText: "Saludar",
        action: function() {
            const msgBox = document.getElementById('dollyText');
            msgBox.innerHTML = "🌟 ¡SoiWork está funcionando a toda máquina!";
        }
    }
};

function initDolly() {
    // 1. Cargar el CSS de Dolly automáticamente si no está cargado
    if (!document.getElementById('dolly-css')) {
        const link = document.createElement('link');
        link.id = 'dolly-css';
        link.rel = 'stylesheet';
        const isInViews = window.location.pathname.includes('/views/');
        link.href = isInViews ? '../css/dolly.css' : 'css/dolly.css';
        document.head.appendChild(link);
    }

    // 2. Detectar en qué sistema estamos según la URL (doct, wereset, caltx, hath)
    const path = window.location.pathname.toLowerCase();
    let currentSystem = 'default';
    
    if (path.includes('doct')) currentSystem = 'doct';
    else if (path.includes('wereset')) currentSystem = 'wereset';
    else if (path.includes('caltx')) currentSystem = 'caltx';
    else if (path.includes('hath')) currentSystem = 'hath';

    const config = DOLLY_CONFIGS[currentSystem];

    // 3. Inyectar la estructura visual inteligente en la página
    const dollyContainer = document.createElement('div');
    dollyContainer.className = 'dolly-container';
    dollyContainer.innerHTML = `
        <div class="dolly-avatar" title="¡Haz clic en mí!" onclick="dollyReact()"></div>
        <div class="dolly-speech-bubble">
            <div id="dollyText">${config.greeting}</div>
            <button class="dolly-action-btn" onclick="executeDollyAction('${currentSystem}')">${config.buttonText}</button>
        </div>
    `;
    document.body.appendChild(dollyContainer);
}

// Ejecuta la acción específica del sistema actual sin cruzar cables
function executeDollyAction(systemKey) {
    const config = DOLLY_CONFIGS[systemKey] || DOLLY_CONFIGS['default'];
    if (typeof config.action === 'function') {
        config.action();
    }
}

// Reacción general al hacer clic en el avatar
function dollyReact() {
    const bubbleText = document.getElementById('dollyText');
    const messages = [
        "¡SoiWork y tú hacen un equipo imparable! 🚀", 
        "¡Analizando el entorno con Frutiger Aero! ✨", 
        "¡Todo en orden por aquí!", 
        "¡Sigue creando sin parar!"
    ];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    
    bubbleText.innerHTML = randomMsg;
    
    setTimeout(() => { 
        // Restaura el saludo del sistema actual tras unos segundos
        const path = window.location.pathname.toLowerCase();
        let currentSystem = 'default';
        if (path.includes('doct')) currentSystem = 'doct';
        else if (path.includes('wereset')) currentSystem = 'wereset';
        else if (path.includes('caltx')) currentSystem = 'caltx';
        else if (path.includes('hath')) currentSystem = 'hath';
        
        bubbleText.innerHTML = DOLLY_CONFIGS[currentSystem].greeting; 
    }, 4000);
}

// Auto-inicializar cuando cargue la página
window.addEventListener('DOMContentLoaded', () => {
    initDolly();
});