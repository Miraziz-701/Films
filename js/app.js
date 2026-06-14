let elList = document.querySelector(".list");
let elSelect = document.querySelector(".choice");
let elSearch = document.querySelector(".search");
let elModal = document.querySelector(".modal");
let elContentModal = document.querySelector(".modal__content");

const originalDatas = [...films];

let str = "hello";
console.log(str.includes('world'));

elSearch.addEventListener('input', () => {
  let filteredByTitle = films.filter((film) => {
    return film.title.toLowerCase().includes(elSearch.value.toLowerCase());
  });

  renderData(filteredByTitle, elList);
})


function renderData(data, parent) {
  parent.innerHTML = "";

  console.log(data);

  let i = 0;

  while (i < data.length) {
    parent.innerHTML += `
    <li class="item">
      <img src="${data[i].poster}" alt="">
      <div class="box">
        <span class="film">Film's id: ${data[i].id}</span>
        
        <h2 class="title">${data[i].title}</h2>
        
        <p class="year">Release year: <span>${data[i].release_date}</span> <br> Genres: <span>${data[i].genres}</span> </p>
        
        
        <div class="wrapper">
          <button><a style="color: white" href="./detail.html?id=${data[i].id}">More</a></button>
          <button data-id="${data[i].id}" class="btn__save">Save</button>
        </div>
      </div>
    </li>
    `;
    i++;
  }
}


elSelect.addEventListener('input', ()=>{
  if (elSelect.value == "a-z") {
    films.sort((a, b) => a.title.localeCompare(b.title))
    renderData(films, elList)
  } else if (elSelect.value == "z-a") {
    films.sort((a, b) => b.title.localeCompare(a.title))
    renderData(films, elList)
  } else {
    renderData(originalDatas, elList)
  }
});


elList.addEventListener('click', (event) => {
  if (event.target.closest('.btn__save')) {
    elModal.style.display = 'block';
    document.body.style.overflow = 'hidden';

    let id = event.target.closest('.btn__save').dataset.id;

    let film = films.find((film) => {
      return film.id === id;
    });

    elContentModal.innerHTML = `
    
      <img src="${film.poster}" class="modal__photo">

      <div class="modal__box">
        <i class="bi bi-x-square close"></i>

        <h2 class="modal__title">${film.title}</h2>

        <p class="modal__desc">${film.overview}</p>

        <a href="./detail.html?id=${film.id}" class="modal__link">More</a>
      </div>

    `;
    
  }
})


elModal.addEventListener('click', (event) => {
  if (event.target.closest('.close')) {
    elModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
})


renderData(films, elList);