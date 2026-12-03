const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const button = document.querySelector("#suggestion-button");
const suggestionStatus = document.querySelector("#suggestion-status");
const simulateError = document.querySelector("#simulate-error");

const DELAY = 1000;
const DRAFTS_KEY = 'drafts';

const saveInLocalstorage = (key, value) => {
    try {
        localStorage.setItem(key, value);
    } catch(err) {
        console.log('Не удалось записать значения в хранилище!');
    }
}


const getInLocalstorage = (key) => {
    try {
      return  localStorage.getItem(key);
    } catch(err) {
          console.log('Не удалось прочитать значение из хранилища!');
    }
}

const createElement = (parentElement, text) => {
    const item = document.createElement('li');
    item.textContent = text;
    parentElement.append(item);
}

const tasks = getInLocalstorage(DRAFTS_KEY) ? JSON.parse(getInLocalstorage(DRAFTS_KEY)) : []; 

if(tasks.length) {
    tasks.map((task) => {
        createElement(taskList, task);
    })
}


const onCreateTaskItem = (text) => {
    createElement(taskList, text);
    tasks.push(text);
    saveInLocalstorage(DRAFTS_KEY, JSON.stringify(tasks));
    taskInput.value = "";
    taskInput.focus();
}


form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = taskInput.value.trim();

    if(!text) return;
    
    onCreateTaskItem(text);
})

const getSuggestion = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
           simulateError.checked ? reject('Подсказка недоступна') : resolve("Повторить Javascript!");   
        }, DELAY)
    })
}

button.addEventListener('click', async () => {
    button.disabled = true;
    suggestionStatus.textContent = 'Ждем подсказку...';
    try {
        taskInput.value = await getSuggestion();
         suggestionStatus.textContent = '';
    } catch(err) {
        suggestionStatus.textContent = 'Подсказка недоступна'
    } finally {
        button.disabled = false;
    }
     
})