const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyBtn = document.querySelector("[data-copyBtn]");
const copyMsg = document.querySelector("[data-copyMsg]");
const passwordLengthDisplay = document.querySelector("[data-passwordLengthDisplay]");
const lenghtSlider = document.querySelector("[data-lenghtSlider]");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector("[data-generateBtn]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numbersCheck = document.querySelector("#numbers");
const symbolsCheck = document.querySelector("#symbols");
const allcheckbox = document.querySelectorAll("input[type=checkbox]");


let password = "";
let passwordLength = 10;
let checkcount = 0;
handleSlider();
setIndicator("#ccc");


function handleSlider(){
    lenghtSlider.value = passwordLength;
    passwordLengthDisplay.innerText = passwordLength;
    
}


function setIndicator(color){
    indicator.style.backgroundColor = color;
    indicator.style.boxShadow = `0px 0px 12px 1px ${color}`;
}


function generateRandInteger(min, max){
    return Math.floor(Math.random() * (max - min)) + min;
}



function generateUppercase(){
    return String.fromCharCode(generateRandInteger(65, 91));
}


function generateLowercase(){
    return String.fromCharCode(generateRandInteger(97, 123));
}


function generateNumbers(){
    return generateRandInteger(0, 9);
}


const symbols = '~`!@#$%^&*()_-+={[}]|:;"<,>.?/';
function generateSymbols(){
    const randNum = generateRandInteger(0, symbols.length)
    return symbols.charAt(randNum);
}


async function copyContent() {
    try {
        await navigator.clipboard.writeText(passwordDisplay.value);
        copyMsg.innerText = "copied";
    }
    catch(e) {
        copyMsg.innerText = "Failed";
    }
    copyMsg.classList.add("active");
    setTimeout( () => {
        copyMsg.classList.remove("active");
    }, 2000);
}


function shufflePassword(array) {
    //Fisher Yates Method
    for (let i = array.length - 1; i > 0; i--) {
        //random J, find out using random function
        const j = Math.floor(Math.random() * (i + 1));
        //swap number at i index and j index
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
      }
    let str = "";
    array.forEach((el) => (str += el));
    return str;
}

function calcStrength() {
    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSym = false;
    if (uppercaseCheck.checked) hasUpper = true;
    if (lowercaseCheck.checked) hasLower = true;
    if (numbersCheck.checked) hasNum = true;
    if (symbolsCheck.checked) hasSym = true;
  
    if (hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
      setIndicator("#0f0");
    } else if ((hasLower || hasUpper) &&(hasNum || hasSym) && passwordLength >= 6) {
      setIndicator("#ff0");
    } else {
      setIndicator("#f00");
    }
}

function handlecheckbox(){
    checkcount = 0;
    allcheckbox.forEach( (checkbox) => {
        if (checkbox.checked) 
            checkcount++;
    });
}


allcheckbox.forEach( (checkbox) => {
    checkbox.addEventListener('change', handlecheckbox);
})


copyBtn.addEventListener('click', () => {
    if(passwordDisplay.value) 
        copyContent();
});


lenghtSlider.addEventListener('input', (e) =>{
    passwordLength = e.target.value;
    handleSlider();
});


generateBtn.addEventListener('click', () => {
    if ( checkcount == 0) 
        return passwordDisplay.value ="";

    if (passwordLength < checkcount) {
        passwordLength = checkcount;
        handleSlider();
    }

    password = "";

   let funcArr = [];

    if(uppercaseCheck.checked)
        funcArr.push(generateUppercase);

    if(lowercaseCheck.checked)
        funcArr.push(generateLowercase);

    if(numbersCheck.checked)
        funcArr.push(generateNumbers);

    if(symbolsCheck.checked)
        funcArr.push(generateSymbols);

    //compulsory addition
    for(let i=0; i<funcArr.length; i++) {
        password += funcArr[i]();
    }
    

    //remaining adddition
    for(let i=0; i<passwordLength-funcArr.length; i++) {
        let randIndex = generateRandInteger(0 , funcArr.length);
        password += funcArr[randIndex]();
    }
    
    //shuffle the password
    password = shufflePassword(Array.from(password));
    
    //Addition to UI
    passwordDisplay.value = password;
    
    // calculate strength
    calcStrength();
});
