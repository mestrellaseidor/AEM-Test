document.addEventListener('DOMContentLoaded', () => {
    const quizContainer = document.getElementById('quiz-container');
    const nextButton = document.getElementById('next-btn');
    const resultsContainer = document.getElementById('results-container');
    const scoreText = document.getElementById('score-text');
    const percentageText = document.getElementById('percentage-text');
    const restartButton = document.getElementById('restart-btn');
    const navigationContainer = document.getElementById('navigation-container');

    let quizData = [];
    let currentQuestionIndex = 0;
    let userAnswers = [];

    fetch('quiz-data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok ' + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            quizData = data;
            startQuiz();
        })
        .catch(error => {
            console.error('Error fetching or parsing quiz data:', error);
            quizContainer.innerHTML = `<p style="color: red;">Error al cargar los datos del examen. Por favor, asegúrate de que el archivo quiz-data.json existe y que estás ejecutando esto desde un servidor web local.</p>`;
        });

    function startQuiz() {
        currentQuestionIndex = 0;
        userAnswers = new Array(quizData.length).fill(null);
        resultsContainer.style.display = 'none';
        quizContainer.style.display = 'block';
        navigationContainer.style.display = 'block';
        loadQuestion();
    }

    function loadQuestion() {
        if (currentQuestionIndex >= quizData.length) {
            showResults();
            return;
        }

        const q = quizData[currentQuestionIndex];
        quizContainer.innerHTML = ''; // Limpiar contenedor
        nextButton.disabled = true;

        const card = document.createElement('div');
        card.className = 'question-card';
        card.id = `question-${currentQuestionIndex}`;

        // Add animation class
        card.classList.add('slide-down');

        const header = document.createElement('div');
        header.className = 'question-header';

        const questionNumber = document.createElement('div');
        questionNumber.className = 'question-number';
        questionNumber.textContent = q.number;
        header.appendChild(questionNumber);

        const questionText = document.createElement('div');
        questionText.className = 'question-text';
        questionText.innerHTML = q.question;
        header.appendChild(questionText);

        card.appendChild(header);

        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'options-container';

        for (const key in q.options) {
            const option = document.createElement('div');
            option.className = 'option';
            option.dataset.key = key;

            const optionLetter = document.createElement('span');
            optionLetter.className = 'option-letter';
            optionLetter.textContent = key.toUpperCase();
            option.appendChild(optionLetter);

            const optionText = document.createElement('span');
            optionText.className = 'option-text';
            if (q.options[key].includes('<pre><code>')) {
                optionText.innerHTML = q.options[key];
            } else {
                optionText.textContent = q.options[key];
            }
            option.appendChild(optionText);
            
            optionsContainer.appendChild(option);
        }

        card.appendChild(optionsContainer);
        
        quizContainer.appendChild(card);

        setupOptionListeners(card);
    }

    function setupOptionListeners(questionCard) {
        const options = questionCard.querySelectorAll('.option');
        let selectedOption = null;

        options.forEach(option => {
            option.addEventListener('click', () => {
                if (questionCard.classList.contains('answered')) return;

                // Deselect previous option if one was selected
                if (selectedOption) {
                    selectedOption.classList.remove('selected');
                }

                // Select the new option
                option.classList.add('selected');
                selectedOption = option;

                const selectedKey = option.dataset.key;
                userAnswers[currentQuestionIndex] = selectedKey;

                nextButton.disabled = false;
            });
        });
    }
    
    function getCorrectKeys(questionData) {
        const rawAnswer = questionData.correctAnswer;
        let correctKeys = [];
        const potentialKeys = rawAnswer
            .replace(/, /g, ' ')
            .replace(/[().:*]/g, '')
            .trim()
            .split(/ |and/g)
            .filter(key => /^[a-d]$/.test(key.trim()));

        if (potentialKeys.length > 0) {
            correctKeys = potentialKeys.map(k => k.trim());
        } else {
            for (const key in questionData.options) {
                if (questionData.options[key].toLowerCase().includes(rawAnswer.toLowerCase())) {
                    correctKeys.push(key);
                }
            }
        }
        return correctKeys;
    }

    function showResults() {
        quizContainer.style.display = 'none';
        navigationContainer.style.display = 'none';
        resultsContainer.style.display = 'block';

        let score = 0;
        quizData.forEach((question, index) => {
            const correctKeys = getCorrectKeys(question);
            const userAnswer = userAnswers[index];
            
            // For multiple choice, we check if the user's answer is one of the correct ones.
            // This logic assumes single-answer questions for scoring.
            if (userAnswer && correctKeys.includes(userAnswer)) {
                score++;
            }
        });

        const percentage = ((score / quizData.length) * 100).toFixed(2);
        scoreText.textContent = `Tuviste ${score} de ${quizData.length} preguntas correctas.`;
        percentageText.textContent = `Puntaje: ${percentage}%`;
    }

    nextButton.addEventListener('click', () => {
        currentQuestionIndex++;
        loadQuestion();
    });

    restartButton.addEventListener('click', startQuiz);
});
