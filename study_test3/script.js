document.addEventListener('DOMContentLoaded', () => {
    fetch('quiz-data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok ' + response.statusText);
            }
            return response.json();
        })
        .then(quizData => {
            const quizContainer = document.getElementById('quiz-container');
            renderQuiz(quizData, quizContainer);
            setupEventListeners(quizData, quizContainer);
        })
        .catch(error => {
            console.error('Error fetching or parsing quiz data:', error);
            const quizContainer = document.getElementById('quiz-container');
            quizContainer.innerHTML = `<p style="color: red;">Error al cargar los datos del examen. Por favor, asegúrate de que el archivo quiz-data.json existe y que estás ejecutando esto desde un servidor web local.</p>`;
        });
});

function renderQuiz(quizData, quizContainer) {
    quizData.forEach((q, index) => {
        const card = document.createElement('div');
        card.className = 'question-card';
        card.id = `question-${index}`;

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

        const explanation = document.createElement('div');
        explanation.className = 'explanation';
        explanation.innerHTML = `<strong>Explanation:</strong> ${q.explanation}`;
        card.appendChild(explanation);

        quizContainer.appendChild(card);
    });
}

function setupEventListeners(quizData, quizContainer) {
    quizContainer.addEventListener('click', (e) => {
        const selectedOption = e.target.closest('.option');
        if (!selectedOption) return;

        const questionCard = selectedOption.closest('.question-card');
        if (questionCard.classList.contains('answered')) return;

        questionCard.classList.add('answered');
        const questionIndex = parseInt(questionCard.id.split('-')[1]);
        const questionData = quizData[questionIndex];
        const selectedKey = selectedOption.dataset.key;
        const rawAnswer = questionData.correctAnswer;

        // Robust logic to determine correct answer keys
        let correctKeys = [];
        const potentialKeys = rawAnswer
            .replace(/, /g, ' ')
            .replace(/[().:]/g, '')
            .split(/ |and/g)
            .filter(key => /^[a-d]$/.test(key));

        if (potentialKeys.length > 0) {
            correctKeys = potentialKeys;
        } else {
            // Fallback for textual answers like "None of the above"
            for (const key in questionData.options) {
                if (questionData.options[key].toLowerCase().includes(rawAnswer.toLowerCase())) {
                    correctKeys.push(key);
                }
            }
        }

        // Apply classes based on the derived correct keys
        if (correctKeys.includes(selectedKey)) {
            selectedOption.classList.add('correct');
        } else {
            selectedOption.classList.add('incorrect');
        }

        const allOptions = questionCard.querySelectorAll('.option');
        allOptions.forEach(opt => {
            if (correctKeys.includes(opt.dataset.key)) {
                opt.classList.add('correct');
            }
        });

        const explanationDiv = questionCard.querySelector('.explanation');
        explanationDiv.style.display = 'block';
    });
}