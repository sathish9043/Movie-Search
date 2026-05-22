let apiKey = "https://www.omdbapi.com/?t=dhurandhar&apikey=606dd76a";
//let apiKeyimg = "https://img.omdbapi.com/?t=dhurandhar&apikey=606dd76a";

let inp = document.querySelector(".input");
let btn = document.querySelector(".btn");

let title = document.querySelector(".title");
let rating = document.querySelector(".rating");
let poster = document.querySelector(".poster");
let trailer = document.querySelector("#trailer");

async function searchMovie(MovieName){
    let apiUrl = `https://www.omdbapi.com/?t=${MovieName}&apikey=606dd76a`;

    const res = await fetch(apiUrl);
    const data = await res.json();

    title.innerHTML = `${data.Title}`;
    rating.innerHTML = `⭐${data.Ratings[0].Value}`;
    poster.src = `${data.Poster}`;
    trailer.href = `https://www.youtube.com/results?search_query=${data.Title}+trailer`;
}

btn.addEventListener("click", ()=>{
    searchMovie(inp.value);
})