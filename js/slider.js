let images = [
   "images/Chocolate Cake.png",
    "images/Red Velvet.png",
    "images/Strawberry Cheesecake.png",
    "images/Tiramisu.png"
];

let currentImage = 0;

function showImage () {
    document.getElementById("sliderImage").src = images [currentImage];

     document.getElementById("sliderCaption").textContent =
        images[currentImage].split("/").pop().replace(".png", "").replaceAll("%20", " ");
}

function nextImage() {
    currentImage++

    if(currentImage >= images.length) {
        currentImage = 0;

}

showImage();
}


function prevImage() {
    currentImage--;

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    showImage();
}

document.getElementById("nextBtn").addEventListener("click", nextImage);

document.getElementById("prevBtn").addEventListener("click", prevImage);

showImage();