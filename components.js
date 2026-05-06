
const MultimediaPregunta = (categoria) => {
    const icons = {
        'hardware': '🔌',
        'comandos': '⌨️',
        'redes': '🌐',
        'contenedores': '🐳'
    };
    
    return `
        <div class="question-media" id="media-${categoria}">
            <span style="font-size: 4rem; display: block; margin-bottom: 1.5rem;">
                ${icons[categoria.toLowerCase()] || '❓'}
            </span>
        </div>
    `;
};


const TarjetaTest = (data) => {
    const { id, categoria, pregunta, opciones } = data;
    
    const opcionesHtml = opciones.map((opt, index) => `
        <button class="option-btn" onclick="app.checkAnswer(${index})" id="opt-${index}">
            <span class="option-index">${String.fromCharCode(65 + index)}</span>
            ${opt}
        </button>
    `).join('');

    return `
        <article class="card" id="question-${id}">
            <div class="question-header">
                <span class="question-category">Sección de ${categoria}</span>
                <h2 class="question-text">${pregunta}</h2>
            </div>
            
            ${MultimediaPregunta(categoria)}
            
            <div class="options-grid">
                ${opcionesHtml}
            </div>
        </article>
    `;
};


const VistaResultados = (puntuacion, total) => {
    const porcentaje = (puntuacion / total) * 100;
    let mensaje = "";
    
    if (porcentaje === 100) {
        mensaje = "¡Increíble! Lo has bordado, Marco y Sebas están orgullosos de ti.";
    } else if (porcentaje >= 70) {
        mensaje = "¡Muy bien! Se nota que has estudiado bastante.";
    } else if (porcentaje >= 50) {
        mensaje = "¡Aprobado! Por los pelos, pero aprobado. ¡Sigue así!";
    } else {
        mensaje = "Vaya... hoy no ha sido tu día. ¡No te rindas y vuelve a intentarlo!";
    }

    return `
        <div class="card results-container" id="results-view">
            <h2 class="question-text">¡Ya hemos terminado!</h2>
            <div class="final-score">${puntuacion} de ${total}</div>
            <p class="question-category">${mensaje}</p>
            <button class="restart-btn" onclick="app.init()">¿Echamos otra?</button>
        </div>
    `;
};
