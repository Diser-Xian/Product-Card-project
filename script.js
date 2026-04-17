const addToCart_btn = document.getElementById('add_to_cart_btn');
const imgDesktop = document.getElementById("image_desktop");
const imgMobile = document.getElementById("image_mobile");

const song = document.getElementById("audio_song");
const video = document.getElementById("op_video");


addToCart_btn.addEventListener("click", successfullyAdded)


function successfullyAdded() {
//    img.src = "images/cute-piggy-standing-on-carpet.gif"
//    img.src = "images/kaoruko-waguri-the-fragrant-flower-blooms-with-dignity.gif";
//    song.play();
    imgDesktop.style.display = "none";
    imgMobile.style.display = "none";

    video.style.display = "block"
    

    video.play();
}