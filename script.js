const filters = {
    brightness :{
        value : 100,
        min : 0,
        max : 200,
        unit:"%"
    },
    contrast : {
         value : 100,
        min : 0,
        max : 200,
        unit:"%"
    },
    saturation : {
        value : 100,
        min : 0,
        max : 200,
        unit:"%"
    },
    exposure : {
        value : 100,
        min : 0,
        max : 200,
        unit:"%"
    },
    hue : {
         value : 0,
        min : 0,
        max : 200,
        unit:"deg"
    },
    blur : {
         value : 0,
        min : 0,
        max : 200,
        unit:"px"
    },
    grayscale :{
         value : 0,
        min : 0,
        max : 200,
        unit:"%"
    },
    opacity : {
         value : 100,
        min : 0,
        max : 200,
        unit:"%"
    },
    invert :{
         value : 0,
        min : 0,
        max : 200,
        unit:"%"
    },
    sepia : {
        value : 0,
        min : 0,
        max : 200,
        unit:"%"
    },
}



const imageCanvas = document.querySelector("#image-canvas")
const imageInput = document.querySelector("#imageInput")
const filterscontainer = document.querySelector(".filters")
const canvasCtx = imageCanvas.getContext("2d")
let file = null
let image = null

function createFilterElemnet (name, unit = "%", value, min, max){
    const div = document.createElement("div")
    div.classList.add("filter")

    const input = document.createElement("input")
    input.type = "range"
    input.min = min
    input.max = max
    input.value = value
    input.id = name

    const p = document.createElement("p")
    p.innerText = name
    div.appendChild(p)
    div.appendChild(input)

    return div
}


Object.keys(filters).forEach(key => {

    const filterElemnt = createFilterElemnet(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max)

    filterscontainer.appendChild(filterElemnt)

})

imageInput.addEventListener("change", (e) => {
     file = e.target.files[0]
    const imageplaceholder = document.querySelector(".placeholder")
    imageplaceholder.style.display = "none"

    const img = new Image()
    img.src = URL.createObjectURL(file)


    img.onload = () =>{
        image = img
        imageCanvas.width = img.width
        imageCanvas.height = img.height
        canvasCtx.drawImage(img, 0, 0)
    }

})  

function applyBlur (){
    canvasCtx.filter = `blur(10px)`
    canvasCtx.drawImage(image, 0 ,0)

}

