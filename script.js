const catUrl = "https://api.thecatapi.com/v1/images/search?limit=10"
const dogUrl = "https://dog.ceo/api/breeds/image/random/50"
const animeUrl = "https://dragonball-api.com/api/characters?limit=50"
const foodUrl = "https://foodish-api.com/api/"
let bg = document.getElementById('blur')
let db = document.getElementById('dog')
let p = document.getElementById('text')
let cb = document.getElementById('cat')
let fb = document.getElementById('food')
let ab = document.getElementById('anime')
let o = document.querySelector('#container')
let buttons = [ab, db, cb, fb];

function enableImageZoom(img, bg) {
    img.addEventListener("click", () => {
        img.classList.add('zoom');
        bg.classList.add('blurClass');
        img.classList.remove('image');
        bg.addEventListener('click', () => {
            bg.classList.remove('blurClass');
            img.classList.add('image');
            img.classList.remove('zoom');
        }, { once: true });
    });
}

fb.addEventListener('click', () => {
    o.innerHTML = ""
    p.innerText = "Foods"
    async function multipleCall() {
        for (let i = 0; i < 30; i++) {
            let val = await fetch(foodUrl).then(data => {
                console.log(data)
                return data
            })
            val = await val.json().then(finalData => {
                return finalData
            })
            let img = document.createElement('img')
            img.classList.add('image')
            img.src = val.image
            img.addEventListener("click", () => {
                img.classList.add('zoom')
                bg.classList.add('blurClass')
                img.classList.remove('image')
                bg.addEventListener('click', () => {
                    bg.classList.remove('blurClass')
                    img.classList.add('image')
                    img.classList.remove('zoom')
                })
            });
            o.appendChild(img)
        }
    }
    multipleCall()
})

ab.addEventListener('click', () => {
    p.innerText = "Anime"
    buttons.forEach(btn => btn.style.backgroundColor = ""); // Reset all
    ab.style.backgroundColor = "red";
    fetch(animeUrl).then((data) => {
        data.json().then((finalData) => {
            o.innerHTML = ""
            finalData["items"].forEach((element) => {
                console.log(element.image)
                let img = document.createElement("img")
                img.src = element.image
                img.classList.add('image')
                enableImageZoom(img, bg); // Call the function here
                o.appendChild(img)
            })
        })
    })

})

db.addEventListener('click', () => {
    p.innerText = "Dogs"
    buttons.forEach(btn => btn.style.backgroundColor = ""); // Reset all
    db.style.backgroundColor = "red"
    fetch(dogUrl).then((data) => {
        data.json().then(finalData => {
            o.innerHTML = ''
            finalData["message"].forEach(element => {
                let img = document.createElement("img")
                img.src = element
                img.classList.add('image')
                enableImageZoom(img, bg); // Call the function here
                o.appendChild(img)
            });
        })
    })
})
cb.addEventListener('click', () => {
    p.innerText = "Cats"
    buttons.forEach(btn => btn.style.backgroundColor = ""); // Reset all
    cb.style.backgroundColor = "red"
    fetch(catUrl).then((data) => {
        data.json().then(finalData => {
            o.innerHTML = ''
            finalData.forEach(element => {
                let img = document.createElement("img")
                img.src = element.url
                img.classList.add('image')
                enableImageZoom(img, bg); // Call the function here
                o.appendChild(img)
            });
        })
    })
})
