let string = "";
let memory=0;
let btns = document.querySelectorAll('.btn');
Array.from(btns).forEach((btn) => {
    btn.addEventListener('click', (e) => {
        if (e.target.innerHTML == '=') {
            string = eval(string);
            document.querySelector('input').value = string;
        }
        else if (e.target.innerHTML == 'AC') {
            string = "";
            document.querySelector('input').value = string;
        }
        else if (e.target.innerHTML == '←') {
            string = string.slice(0, -1);
            document.querySelector('input').value = string;
        }
        else if (e.target.innerHTML == '+/-') {
            string = -string;
            document.querySelector('input').value = string;
        }
        else if (e.target.innerHTML == 'mc') {
            memory=0;
            document.querySelector('input').value = memory;
        }
        else if (e.target.innerHTML == 'm+') {
            let currentValue = Number(string);
            memory = memory + currentValue;
            document.querySelector('input').value = memory;
        }
        else if (e.target.innerHTML == 'm-') {
            let currentValue = Number(string);
            memory = memory - currentValue;
            document.querySelector('input').value = memory;
        }
        else if (e.target.innerHTML == 'mr') {
            // let display = memory;
            document.querySelector('input').value = memory;
        }
        else {
            console.log(e.target)
            string = string + e.target.innerHTML;
            document.querySelector('input').value = string;
        }
    })
})