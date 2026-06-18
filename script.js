// LOGIN MODAL

function openLogin() {
    document.getElementById("loginModal").style.display = "block";
}

function closeLogin() {
    document.getElementById("loginModal").style.display = "none";
}

// SIGNUP MODAL

function openSignup() {
    document.getElementById("signupModal").style.display = "block";
}

function closeSignup() {
    document.getElementById("signupModal").style.display = "none";
}

// LOGIN

function loginUser() {
    alert("Login Successful ✅");
    closeLogin();
}

// SIGNUP

function signupUser() {
    alert("Account Created Successfully 🎉");
    closeSignup();
}

// MOVIE CARD

function movieInfo(movie) {
    alert("Now Playing : " + movie + " 🎬");
}

function searchMovies(){

let input =
document.getElementById("searchInput").value.toLowerCase();

let cards =
document.querySelectorAll(".movie-card");

cards.forEach(card=>{

let title =
card.dataset.title.toLowerCase();

if(title.includes(input)){
card.style.display="block";
}else{
card.style.display="none";
}

});

}
function addWatchlist(movie){

let list =
JSON.parse(localStorage.getItem("watchlist")) || [];

list.push(movie);

localStorage.setItem("watchlist", JSON.stringify(list));

alert(movie + " added ❤️");
}
function movieInfo(movie){
document.getElementById("movieTitle").innerText = movie;
document.getElementById("movieModal").style.display = "flex";
}

function closeMovieModal(){
document.getElementById("movieModal").style.display = "none";
}
// PRICING

function choosePlan(plan) {
    alert(plan + " Plan Selected ✅");
}

// HERO BUTTON

function startWatching() {

    document.getElementById("movies")
    .scrollIntoView({
        behavior: "smooth"
    });

}

// FAQ

const questions =
document.querySelectorAll(".question");

questions.forEach((question) => {

    question.addEventListener("click", () => {

        const answer =
        question.nextElementSibling;

        if(answer.style.display === "block"){
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }

    });

});

// CLOSE MODAL OUTSIDE CLICK

window.onclick = function(event){

    let loginModal =
    document.getElementById("loginModal");

    let signupModal =
    document.getElementById("signupModal");

    if(event.target == loginModal){
        closeLogin();
    }

    if(event.target == signupModal){
        closeSignup();
    }

}
function subscribeUser(){
alert("🎉 Thanks for subscribing to StreamVerse!");
}
function toggleTheme(){

document.body.classList.toggle("light-mode");

let btn =
document.querySelector(".theme-btn");

if(document.body.classList.contains("light-mode")){
btn.innerHTML = "☀️";
}else{
btn.innerHTML = "🌙";
}

}
// SHOW BUTTON ON SCROLL

window.addEventListener("scroll",()=>{

let btn =
document.getElementById("topBtn");

if(window.scrollY > 400){
btn.style.display = "block";
}else{
btn.style.display = "none";
}

});

// SCROLL TO TOP

function scrollToTop(){

window.scrollTo({
top:0,
behavior:"smooth"
});

}