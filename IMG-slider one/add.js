const buttonOne = document.getElementById("btn1")
const buttonTwo = document.getElementById("btn2")
const imgOne = document.getElementById("img1")
const imgTwo = document.getElementById("img2")


let isImgOneVisible = true;
imgOne.style.opacity = '1';
imgTwo.style.opacity = '0';

buttonTwo.addEventListener("click", ()=>{
    if(isImgOneVisible) {
        imgOne.style.opacity = '0'
        imgTwo.style.opacity = '1';
    }else{
        imgOne.style.opacity = '1'
        imgTwo.style.opacity = '0';
    }
    isImgOneVisible = !isImgOneVisible; 
});
buttonOne.addEventListener("click", ()=>{
    if(isImgOneVisible) {
        imgOne.style.opacity = '1'
        imgTwo.style.opacity = '0';
    }else{
        imgOne.style.opacity = '0'
        imgTwo.style.opacity = '1';
    }
    isImgOneVisible = !isImgOneVisible; 
});

buttonOne.addEventListener("click", toggleImages);
buttonTwo.addEventListener("click", toggleImages);