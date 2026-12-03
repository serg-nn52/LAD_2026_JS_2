const postsList = document.querySelector("#posts-list");
const postsNotification = document.querySelector("#posts-notification");
const loader = document.querySelector('#loader');
const refreshPostBtn = document.querySelector('#refresh-post');
const userForm = document.querySelector('#user-form');
const userLogin = document.querySelector('#user-login');
const userPassword = document.querySelector('#user-password');
const userSubmitBtn = document.querySelector('#user-submit');

console.log(userSubmitBtn.disabled);

const getPosts = async() => {
    postsList.innerHTML = null;
    loader.classList.add('visible');
    try {
        const result = await fetch('https://jsonplaceholder.typicode.com/posts');
        if(!result.ok) {
            if(result.status === 404) {
                postsNotification.textContent = 'Данные не найдены!';
            } else {
                postsNotification.textContent = 'Получение данных невозможно, попробуйте позже!';
            }
        }
        const posts = await result.json();
        posts.map((post) => {
            const li = document.createElement('li');
            li.textContent = post.title;
            postsList.append(li);
        })
        console.log(posts);
    } catch (err) {
        postsNotification.textContent = 'В настоящий момент получение данных невозможно!';
    } finally {
        loader.classList.remove('visible');
    }
}

let isUserSending = false;
const sendUser = async(payload) => {
    isUserSending = true;
    userSubmitBtn.disabled = true;
    console.log(userSubmitBtn.disabled);
    try {
        const result = await fetch( 'https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
    } catch(err) {
        console.log('Не удалось отправить данные: ', err);
    } finally {
        isUserSending = false;
        userSubmitBtn.disabled = false;
    }
}

getPosts();

refreshPostBtn.addEventListener('click', () => {
    getPosts();
})

userForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const payload = {
        login: userLogin.value,
        password: userPassword.value,
    }
    sendUser(payload);
})