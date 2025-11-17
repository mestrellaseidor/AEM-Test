# AEM Test Repository

This repository contains study and practice material for an AEM (Adobe Experience Manager) exam.

## Repository Structure

The repository is organized into two types of folders:

-   `study_test*`: These folders contain tests designed for **studying**. You can take your time to review the questions and answers.
-   `final_test*`: These folders contain tests designed to **simulate a real exam**. The idea is for you to try to answer the questions without help, measuring your time and knowledge.

## What's in each folder?

Each test folder (`study_test1`, `final_test2`, etc.) contains the following files:

-   `AEM Test X.md`: A Markdown file containing the exam questions and answers in a readable format. You can use this file to study directly.
-   `quiz-data.json`: A JSON file containing the quiz data. This file is used by the web application to display the questions.
-   `index.html`: The main file for the quiz web application.
-   `script.js`: Contains the logic for displaying questions, validating answers, and showing results.
-   `style.css`: Defines the visual styles for the quiz.
-   `parser.js`: A script used to convert the questions from the `.md` file to the `.json` format.

## How to use the tests?

### For Studying (`study_test*` Folders)

If your goal is to learn and review without pressure:

1.  **Review questions and answers directly:** Open the `AEM Test X.md` file located inside any `study_test` folder. There you will see the full content.
2.  **Use the interactive quiz:** Inside a `study_test` folder, run `npx serve` and open the URL in your browser to practice interactively.

### For Practice (`final_test*` Folders)

If you want to simulate an exam and test your knowledge:

1.  Navigate to the desired `final_test` folder.
2.  Run `npx serve` in your terminal.
3.  Open the indicated URL in your browser.
4.  Take the exam. The correct answers will be shown only at the end.