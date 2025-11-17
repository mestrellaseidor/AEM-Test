const fs = require('fs');
const path = require('path');

const markdownFilePath = path.join(__dirname, 'AEM Test 2.md');
const jsonFilePath = path.join(__dirname, 'quiz-data.json');

const escapeHTML = (str) => {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
};

fs.readFile(markdownFilePath, 'utf8', (err, data) => {
    if (err) {
        console.error("Error reading the markdown file:", err);
        return;
    }

    const questions = data.split(/\n---\n/);
    const quizData = [];

    questions.forEach(qText => {
        if (qText.trim() === '') return;

        const lines = qText.trim().split('\n');
        let questionNumber = '';
        const questionTextLines = [];
        const options = {};
        let correctAnswer = '';
        let explanation = '';

        let readingState = 'question'; // states: question, options, answer, explanation

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;

            if (line.startsWith('###')) {
                const match = line.match(/###\s*(\d+)\.\s*(.*)/);
                if (match) {
                    questionNumber = match[1];
                    questionTextLines.push(match[2]);
                }
                readingState = 'question';
                continue;
            }

            if (line.match(/^\s*[a-d]\)/) || line.match(/^\s*\*\*[a-d]\)/)) {
                readingState = 'options';
            }

            if (line.startsWith('**Answer:')) {
                readingState = 'answer';
            }

            if (line.startsWith('**Explanation:')) {
                readingState = 'explanation';
                explanation = line.substring(15).trim();
                continue;
            }

            switch (readingState) {
                case 'question':
                    if (!line.startsWith('a)')) {
                         questionTextLines.push(line);
                    }
                    break;
                case 'options':
                    const optionMatch = line.match(/^\s*(\*{0,2})([a-z])\) (.*)/);
                    if (optionMatch) {
                        const key = optionMatch[2];
                        let value = optionMatch[3].replace(/\*\*/g, '').trim();
                        if (value.includes('<') && value.includes('>')){
                            value = `<pre><code>${escapeHTML(value)}</code></pre>`;
                        }
                        options[key] = value;
                    }
                    break;
                case 'answer':
                     if (line.startsWith('**Answer:')) {
                        correctAnswer = line.substring(10).trim();
                     } 
                    break;
                case 'explanation':
                    explanation += ' ' + line;
                    break;
            }
        }
        
        let fullQuestion = questionTextLines.join('\n').trim();
        if (fullQuestion.includes('```')) {
            fullQuestion = fullQuestion
                .replace(/```javascript/g, '<br><pre><code>')
                .replace(/```/g, '</code></pre>');
        }

        quizData.push({
            number: questionNumber,
            question: fullQuestion,
            options,
            correctAnswer,
            explanation: explanation.trim()
        });
    });

    fs.writeFile(jsonFilePath, JSON.stringify(quizData, null, 4), 'utf8', (err) => {
        if (err) {
            console.error("Error writing the JSON file:", err);
            return;
        }
        console.log('Successfully created quiz-data.json with question numbers!');
    });
});