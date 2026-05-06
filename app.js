
const app = {
    state: {
        currentQuestionIndex: 0,
        score: 0,
        questions: [],
        isAnswered: false
    },


    questionBank: [
        {
            id: 1,
            categoria: "Hardware",
            pregunta: "¿Qué componente se encarga de procesar todas las instrucciones del sistema?",
            opciones: ["La memoria RAM", "El cerebro (CPU)", "El disco duro", "La fuente de energía"],
            correct: 1
        },
        {
            id: 2,
            categoria: "Comandos",
            pregunta: "¿Cuál es el comando en Linux que usamos para ver qué hay en una carpeta?",
            opciones: ["dir", "ls", "cd", "list"],
            correct: 1
        },
        {
            id: 3,
            categoria: "Redes",
            pregunta: "¿Qué máscara de subred usamos por defecto en una red Clase C?",
            opciones: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "127.0.0.1"],
            correct: 2
        },
        {
            id: 4,
            categoria: "Contenedores",
            pregunta: "¿Qué comando usamos para bajarnos una imagen de Docker Hub?",
            opciones: ["docker push", "docker build", "docker pull", "docker run"],
            correct: 2
        },
        {
            id: 5,
            categoria: "Hardware",
            pregunta: "¿Cómo se llama la memoria que se borra al apagar el ordenador?",
            opciones: ["SSD", "ROM", "RAM", "BIOS"],
            correct: 2
        }
    ],


    init() {
        this.state.currentQuestionIndex = 0;
        this.state.score = 0;
        this.state.isAnswered = false;
        this.render();
    },


    render() {
        const root = document.getElementById('content-root');
        const scoreBadge = document.getElementById('score-badge');
        const progressText = document.getElementById('progress-text');

        scoreBadge.textContent = `Aciertos: ${this.state.score}`;
        progressText.textContent = `Vamos por la ${this.state.currentQuestionIndex + 1} de ${this.questionBank.length}`;

        if (this.state.currentQuestionIndex < this.questionBank.length) {
            const currentQuestion = this.questionBank[this.state.currentQuestionIndex];
            root.innerHTML = TarjetaTest(currentQuestion);
        } else {
            root.innerHTML = VistaResultados(this.state.score, this.questionBank.length);
            progressText.textContent = "¡Prueba terminada!";
        }
    },


    checkAnswer(optionIndex) {
        if (this.state.isAnswered) return;

        this.state.isAnswered = true;
        const currentQuestion = this.questionBank[this.state.currentQuestionIndex];
        const isCorrect = optionIndex === currentQuestion.correct;

        if (isCorrect) {
            this.state.score++;
        }

        const buttons = document.querySelectorAll('.option-btn');
        buttons[optionIndex].classList.add(isCorrect ? 'correct' : 'wrong');
        
        if (!isCorrect) {
            buttons[currentQuestion.correct].classList.add('correct');
        }

        setTimeout(() => {
            this.state.currentQuestionIndex++;
            this.state.isAnswered = false;
            this.render();
        }, 1500);
    }
};


document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
