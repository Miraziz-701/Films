let path = new URLSearchParams(window.location.search);
let elItem = document.querySelector('.item');
let id = path.get('id')
let film = null;
let data = films;

for (let i = 0; i < data.length; i++) {
    if(data[i].id == id){
        film = data[i];
    } 
}

console.log(film);

elItem.innerHTML = `
    <div class="box__in">
        <img src="${film.poster}" alt="">
        <div class="box">
            <span class="film">Film's id: ${film.id}</span>
            
            <h2 class="title">${film.title}</h2>
            
            <p class="year">Release year: <span>${film.release_date}</span> <br> Genres: <span>${film.genres}</span> </p>
            
            <p class="desc">${film.overview}</p>
            
            <div class="wrapper">
                <a class="btn" href="./index.html">Back</a>
                <button class="btn">Save</button>
            </div>
        </div>
    </div>
`;