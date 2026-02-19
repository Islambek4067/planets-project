const information = document.querySelector('.information');
const mainBox = document.querySelector('.main-box')
const getJson = async ()=>{
  const res = await fetch('./data.json');
  const data = await res.json();
  
  document.addEventListener('click', (e)=>{
    const arr = data.find(el => el.name.toLowerCase() === e.target.innerText.toLowerCase());
    if(arr === undefined) return;
    mainBox.innerHTML = "";
    mainBox.insertAdjacentHTML('beforeend', `
      <div class="w-full flex gap-10">
      <img src="${arr.images.planet}" alt="">
    <div class="flex flex-col gap-3 w-[300px]">
      <h1 class="font-bold text-4xl">${arr.name}</h1>
      <p>${arr.geology.content}</p>
      <div class="uppercase flex flex-col gap-3 font-bold">
        <div class="px-5 py-2 bg-purple-700 w-[250px]  font-bold">01     overview</div>
        <div class="px-5 py-2 bg-purple-700 w-[250px]  font-bold">02     Internal structure</div>
        <div class="px-5 py-2 bg-purple-700 w-[250px]  font-bold">03     surface geologty</div>
      </div>
    </div>
    </div>
      `);
      information.innerHTML = "";
      information.insertAdjacentHTML('beforeend',`
        <div class="p-5  text-white border-1 rounded-lg w-fit ">
      <h1 class="text text-lg font-bold">Rotaion time</h1>
        <p class="font-bold text-3xl">${arr.rotation}</p>
    </div>
    <div class="p-5  text-white border-1 rounded-lg w-fit ">
      <h1 class="text text-lg font-bold">Revolution time</h1>
        <p class="font-bold text-3xl">${arr.revolution}</p>
    </div>
    <div class="p-5  text-white border-1 rounded-lg w-fit ">
      <h1 class="text text-lg font-bold">Radius</h1>
        <p class="font-bold text-3xl">${arr.radius}</p>
    </div>
    <div class="p-5  text-white border-1 rounded-lg w-fit ">
      <h1 class="text text-lg font-bold">average temp</h1>
        <p class="font-bold text-3xl">${arr.temperature}</p>
    </div>
        `)


  })
  console.log(data);

}

getJson()