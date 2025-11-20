


const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let interval = null
const changeTextLetter =(event) =>{
   // idea: https://codepen. io/Hyperplexed/pen/rNrJgrd
    let iteration = 0;
    // get initial text
    const initText = event.target.innerText;
    // clear previous interval 
    clearInterval (interval);
    // set interval. to change text letter by letter
    interval = setInterval(() => {
    event. target.innerText = initText.split("").map((Letter,index) => {
        if (index < iteration) {
            return event.target.dataset.textValue[index];
        }
            return letters[Math.floor(Math.random () * 26)];
        }).join("")
        if (iteration >= event.target.dataset.textValue.length) {
            clearInterval (interval);
        }
            //increase iteration 
            iteration += 1 / 10;
        }, 50);
    }
    const animTexts = document.querySelectorAll("-animated-text");
        animTexts.forEach((element) => {
        element.addEventListener ("mouseover", () => {
            changeTextLetter(event);
        })
})