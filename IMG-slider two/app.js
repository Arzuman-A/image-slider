const btnOne = document.getElementById('btn1')
const btnTwo = document.getElementById('btn2')
const imgOne = document.getElementById('img1')
const imgTwo = document.getElementById('img2')
const imgThree = document.getElementById('img3')


let currentImageIndex = 1;
function updateImageDisplay() {
    imgOne.style.opacity = '0';
    imgTwo.style.opacity = '0';
    imgThree.style.opacity = '0';

    if (currentImageIndex === 1) {
        imgOne.style.opacity = '1';
    } else if (currentImageIndex === 2) {
        imgTwo.style.opacity = '1';
    } else if (currentImageIndex === 3) {
        imgThree.style.opacity = '1';
    }
}
updateImageDisplay();

btnOne.addEventListener("click", () => {
    currentImageIndex++;
    if (currentImageIndex > 3) {
        currentImageIndex = 1; 
    }
    updateImageDisplay();
});

btnTwo.addEventListener("click", () => {
    currentImageIndex--;
    if (currentImageIndex < 1) {
        currentImageIndex = 3;
    }
    updateImageDisplay();
});