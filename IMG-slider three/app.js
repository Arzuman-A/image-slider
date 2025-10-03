const btnOne = document.getElementById('btn1')
const btnTwo = document.getElementById('btn2')
const imgOne = document.getElementById('img1')
const imgTwo = document.getElementById('img2')


let isImgOneVisible = true;
imgOne.style.opacity = '1'
imgTwo.style.opacity = '0'


btnOne.addEventListener("click",()=>{
    if(isImgOneVisible){
        imgOne.style.opacity = '1'
        imgTwo.style.opacity = '0'
    }else{
        imgOne.style.opacity = '0'
        imgTwo.style.opacity = '1'
    }
    isImgOneVisible=!isImgOneVisible
})
btnTwo.addEventListener("click",()=>{
    if(isImgOneVisible){
        imgOne.style.opacity = '0'
        imgTwo.style.opacity = '1'
    }else{
        imgOne.style.opacity = '1'
        imgTwo.style.opacity = '0'
    }
    isImgOneVisible=!isImgOneVisible
})

