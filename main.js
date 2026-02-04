const movieForm = document.querySelector('#form');
const movieInput = document.querySelector('#input');
const movieAlfabit = document.querySelector('#select');
const movieOta = document.querySelector('#moviesWrapper');
// console.log(movieForm, movieInput, movieSelect, movieOta,);

function renderMovies(kino) {
  movieOta.innerHTML = "";

  if (kino.length === 0) {
    movieOta.innerHTML = `<p class="text-red-900 text-2xl font-bold">Bunday Film Topilmadi</p>`;
    return;
  }


  kino.slice(0, 90).forEach(objectlar => {
    const newItem = document.createElement('li');
    newItem.className = "w-[400px] bg-[#fff] rounded flex flex-col text-center items-center gap-3 p-[20px] shadow-lg";
    newItem.innerHTML = `
      <img src="https://picsum.photos/300/200?random=${Math.random()}" alt="${objectlar.Title}" />
      <h2>${objectlar.Title}</h2>
      <div>
        <span>${objectlar.imdb_rating}</span> ||
        <span>${objectlar.movie_year}</span> ||
        <span>${objectlar.runtime}</span> 
      </div>
      <p>${objectlar.Categories}</p>
      <button class="bg-[#5CB85C] text-[#fff] rounded px-[20px] py-[10px]">Add to watchlist</button>
    `;
    movieOta.appendChild(newItem);
  });
}
  


renderMovies(movies);


// movieForm.addEventListener('submit', (e) => {
//   e.preventDefault();
//     const inputQiymat = movieInput.value.toLowerCase().trim();
//     if(searChterm) {
//       const filterlanganKinolar = movies.filter((movie) =>
//         movie.Title && typeof movie.Title === 'string' && movie.Title.toLowerCase().includes(inputQiymat)
//     );
//       renderMovies (filtirlanganKinolar);
//     }else{
//         renderMovies (movies);
//     }
    
//     movieInput.value = "";
// });
movieForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const inputQiymati = movieInput.value.toLowerCase().trim();

   
    const filterlanganKinolar = movies.filter(movie =>
      movie.Title &&
      typeof movie.Title === "string" &&
      movie.Title.toLowerCase().includes(inputQiymati)
    );

    renderMovies(filterlanganKinolar);
  

 
});
// console.log(movies.Title);


// Serort qilamiz alfabit

movieAlfabit.addEventListener("change", (e) => {
  const selectedSort = e.target.value;

  const validMovies = movies.filter(movie =>
    movie.Title && typeof movie.Title === "string"
  );

  if (selectedSort === "A-Z") {
    const sortedMovies = [...validMovies].sort((a, b) =>
      a.Title.localeCompare(b.Title)
    );

    renderMovies(sortedMovies);

  } else if (selectedSort === "Z-A") {
    const sortedMovies = [...validMovies].sort((a, b) =>
      b.Title.localeCompare(a.Title)
    );

    renderMovies(sortedMovies);
  }
});

