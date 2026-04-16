const addToCart_btn = document.getElementById('add_to_cart_btn');
const img = document.getElementById("image_desktop");
const song = document.getElementById("audio_song");
const video = document.getElementById("op_video");


addToCart_btn.addEventListener("click", successfullyAdded)


function successfullyAdded() {
//    img.src = "images/cute-piggy-standing-on-carpet.gif"
//    img.src = "images/kaoruko-waguri-the-fragrant-flower-blooms-with-dignity.gif";
//    song.play();
    img.style.display = "none";
    video.style.display = "block"
    video.style.width ="100%";
    video.style.height ="100%";
    video.style.objectFit ="contain";



    video.play();
}