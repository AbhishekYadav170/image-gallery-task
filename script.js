const fullImgBox = document.getElementById("fullImgBox");
const fullImg = document.getElementById("fullImg");
const buttons = document.querySelectorAll(".filter-btn");
const images = document.querySelectorAll(".img-gallery img");



function openFullImg(pic) {
    fullImgBox.style.display = "flex";
    fullImg.src = pic;
}

function closeFullImg(){
    fullImgBox.style.display = "none"
}

buttons.forEach(button => {

    button.addEventListener("click", function () {

        // Active button change
        buttons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        // Button ki category
        const category = this.dataset.category;

        images.forEach(image => {

            // All button
            if (category === "all") {
                image.style.display = "block";
            }

            // Category buttons
            else if (image.dataset.category === category) {
                image.style.display = "block";
            }

            // Baaki images hide
            else {
                image.style.display = "none";
            }

        });

    });

});