const catalog = document.querySelector('#catalog');
const catalogStatus = document.querySelector('#catalog-status');
const questions = document.querySelector('#questions');
const apiStatus = document.querySelector('#api-status');
const button = document.querySelector('#load-api');

// Загружаем каталог из файла
async function loadCatalog() {
    catalogStatus.textContent = 'Загрузка...';
    try {
        const res = await fetch('data.json');
        if (!res.ok) throw new Error('Ошибка HTTP');
        const data = await res.json();

        for (const quiz of data) {
            const card = document.createElement('article');
            card.className = 'card';
            const title = document.createElement('h3');
            title.textContent = quiz.name;
            const info = document.createElement('p');
            info.textContent = quiz.category + ' · Вопросов: ' + quiz.count;
            card.append(title, info);
            catalog.append(card);
        }
        catalogStatus.textContent = 'Загружено викторин: ' + data.length;
    } catch (error) {
        catalogStatus.textContent = 'Ошибка загрузки каталога.';
    }
}

// Получаем вопросы из API
async function loadQuestions() {
    apiStatus.textContent = 'Загрузка...';
    questions.textContent = '';
    button.disabled = true;
    try {
        const url = 'https://opentdb.com/api.php?amount=3&category=9&difficulty=easy&type=multiple&encode=url3986';
        const res = await fetch(url);
        if (!res.ok) throw new Error('Ошибка HTTP');
        const data = await res.json();
        if (data.response_code !== 0) throw new Error('Ошибка API');

        for (const item of data.results) {
            const li = document.createElement('li');
            li.textContent = decodeURIComponent(item.question);
            const details = document.createElement('details');
            const summary = document.createElement('summary');
            summary.textContent = 'Показать ответ';
            const answer = document.createElement('p');
            answer.textContent = decodeURIComponent(item.correct_answer);
            details.append(summary, answer);
            li.append(details);
            questions.append(li);
        }
        apiStatus.textContent = 'Загружено вопросов: ' + data.results.length;
    } catch (error) {
        apiStatus.textContent = 'Ошибка загрузки вопросов. Попробуй позже.';
    } finally {
        // Повторный через 5 секунд
        setTimeout(function () {
            button.disabled = false;
        }, 5000);
    }
}

button.addEventListener('click', loadQuestions);
loadCatalog();
