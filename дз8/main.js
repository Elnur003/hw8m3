let user = {
    name: 'Elnur',
    age: 20,
}

let userJson = JSON.stringify(user);
console.log(user.age);
console.log(userJson);

let returnJson = JSON.parse(userJson);
console.log(returnJson);

localStorage.setItem('username', 'Elnur');
localStorage.setItem('age', 40);
localStorage.setItem('user', userJson);

let userElnur = localStorage.getItem('username');
let user1 = localStorage.getItem('user');

console.log(userElnur);
console.log(user1);

let userObj = JSON.parse(user1);
console.log(userObj);

let dark = document.getElementById('dark');
let light = document.getElementById('light');

const theme = (theme) => {
    if(theme === 'dark'){
        document.body.style.backgroundColor = 'black';
        document.body.style.color = 'white';
        dark.style.color = 'white';
        dark.style.border = '1px solid white';
        light.style.color = 'white';
        light.style.border = '1px solid white';
        localStorage.setItem('theme', 'dark');
    }else if(theme === 'light'){
        document.body.style.backgroundColor = 'white';
        document.body.style.color = 'black';
        dark.style.color = 'black';
        dark.style.border = '1px solid black';
        light.style.color = 'black';
        light.style.border = '1px solid black';
        localStorage.setItem('theme', 'light');
    } else if(theme === 'custom'){
        let bg = localStorage.getItem('bgColor');
        let text = localStorage.getItem('textColor');

        if(bg && text){
            document.body.style.backgroundColor = bg;
            document.body.style.color = text;

            dark.style.border = `1px solid ${text}`;
            dark.style.color = text;

            light.style.border = `1px solid ${text}`;
            light.style.color = text;
        }

        localStorage.setItem('theme', 'custom');
    }
}

dark.onclick = () => theme('dark');
light.onclick = () => theme('light');

let bgInput = document.getElementById('bgColor');
let textInput = document.getElementById('textColor');
let save = document.getElementById('saveColors');


save.onclick = () => {
    let bg = bgInput.value;
    let text = textInput.value;

    localStorage.setItem('bgColor', bg);
    localStorage.setItem('textColor', text);

    theme('custom'); 
};


const getTheme = () => {
    let themeLocal = localStorage.getItem('theme');
    theme(themeLocal);
}

getTheme();