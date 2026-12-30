let filters = {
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
const originalCanvas = document.querySelector("#original")

const imageInput = document.querySelector("#imageInput")
const filterscontainer = document.querySelector(".filters")
const resetbtn = document.querySelector("#resetbtn")
const presetcontainer = document.querySelector(".preset")
const downloadbtn = document.querySelector("#downloadbtn")

const canvasCtx = imageCanvas.getContext("2d")
const originalCtx = originalCanvas.getContext("2d")

const imageplaceholder = document.querySelector(".placeholder");

const comparisionContainer = document.querySelector(".comparisionContainer")
const compareRange = document.querySelector("#compareRange")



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

    input.addEventListener("input" , (e)=>{
       filters[name].value = input.value
       applyfilters()
       
    })

    return div
}


function createfilters(){
    Object.keys(filters).forEach(key => {

    const filterElemnt = createFilterElemnet(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max)

    filterscontainer.appendChild(filterElemnt)

})
}


createfilters()

imageInput.addEventListener("change", (e) => {
     file = e.target.files[0]

     if (!file) return;

     const img = new Image();
     const imageURL = URL.createObjectURL(file)

     img.onload = () => {
        image = img
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;

        originalCanvas.width = img.width;
        originalCanvas.height = img.height;


        originalCtx.drawImage(img, 0, 0)

        imageplaceholder.style.display = "none"
        comparisionContainer.style.display = "block"

        compareRange.value = 50;
        comparisionContainer.style.setProperty("--split", "50%")

          applyfilters()
    URL.revokeObjectURL(imageURL);
     

     };

     img.onerror = () =>{
        URL.revokeObjectURL(imageURL)
        console.error("failed to load image")
     }

     img.src = imageURL

   




    // const imageplaceholder = document.querySelector(".placeholder")
    // imageplaceholder.style.display = "none"
    // imageCanvas.style.display = "block"

    // const img = new Image()
    // img.src = URL.createObjectURL(file)


    // img.onload = () =>{
    //     image = img
    //     imageCanvas.width = img.width;
    //     imageCanvas.height = img.height;

    //     originalCanvas.width = img.width;
    //     originalCanvas.height = img.height;

    //     canvasCtx.drawImage(img, 0, 0)
        
    })  

function applyfilters (){

    if(!image)return (0,0, imageCanvas.width, imageCanvas.height)



    canvasCtx.clearRect(0,0,imageCanvas.width , imageCanvas.height)
    canvasCtx.filter = `
     brightness(${filters.brightness.value}${filters.brightness.unit})
     contrast(${filters.contrast.value}${filters.contrast.unit})
     saturate(${filters.saturation.value}${filters.saturation.unit})
     hue-rotate(${filters.hue.value}${filters.hue.unit})
     grayscale(${filters.grayscale.value}${filters.grayscale.unit})
     invert(${filters.invert.value}${filters.invert.unit})
     sepia(${filters.sepia.value}${filters.sepia.unit})
     opacity(${filters.opacity.value}${filters.opacity.unit})
     blur(${filters.blur.value}${filters.blur.unit})

     `

    canvasCtx.drawImage(image, 0 ,0)
    canvasCtx.filter = 'none'
}

compareRange.addEventListener("input",() =>{
    comparisionContainer.style.setProperty("--split", `${compareRange.value}%`)
})


resetbtn.addEventListener("click",()=>{
    filters = {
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
    applyfilters()

    filterscontainer.innerHTML = ""
    createfilters()
})

downloadbtn.addEventListener("click",()=>{
    if(!image) return;

    const link = document.createElement("a")
    link.download = "image.png"
    link.href = imageCanvas.toDataURL("image/png")
    link.click()
})

const presets = {
    original: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hue: 0,
        blur: 0,
        grayscale: 0,
        opacity: 100,
        invert: 0,
        sepia: 0
    },

    vintage: {
        brightness: 110,
        contrast: 90,
        saturation: 75,
        hue: 0,
        blur: 0,
        grayscale: 0,
        opacity: 100,
        invert: 0,
        sepia: 45
    },

    cinematic: {
        brightness: 95,
        contrast: 135,
        saturation: 85,
        hue: 0,
        blur: 0,
        grayscale: 0,
        opacity: 100,
        invert: 0,
        sepia: 10
    },

    dramatic: {
        brightness: 90,
        contrast: 160,
        saturation: 115,
        hue: 0,
        blur: 0,
        grayscale: 0,
        opacity: 100,
        invert: 0,
        sepia: 0
    },

    warm: {
        brightness: 110,
        contrast: 105,
        saturation: 120,
        hue: 10,
        blur: 0,
        grayscale: 0,
        opacity: 100,
        invert: 0,
        sepia: 25
    },

    cool: {
        brightness: 105,
        contrast: 110,
        saturation: 95,
        hue: 190,
        blur: 0,
        grayscale: 0,
        opacity: 100,
        invert: 0,
        sepia: 0
    },

    blackAndWhite: {
        brightness: 105,
        contrast: 125,
        saturation: 0,
        hue: 0,
        blur: 0,
        grayscale: 100,
        opacity: 100,
        invert: 0,
        sepia: 0
    },

    faded: {
        brightness: 115,
        contrast: 80,
        saturation: 80,
        hue: 0,
        blur: 0,
        grayscale: 0,
        opacity: 100,
        invert: 0,
        sepia: 15
    },

    vibrant: {
        brightness: 110,
        contrast: 115,
        saturation: 160,
        hue: 0,
        blur: 0,
        grayscale: 0,
        opacity: 100,
        invert: 0,
        sepia: 0
    },

    dreamy: {
        brightness: 115,
        contrast: 90,
        saturation: 110,
        hue: 0,
        blur: 1,
        grayscale: 0,
        opacity: 100,
        invert: 0,
        sepia: 10
    }
};

Object.keys(presets).forEach(Presetname => {
    const presetbutton = document.createElement("button")
    presetbutton.classList.add("btn")
    presetbutton.innerText = Presetname
    presetcontainer.appendChild(presetbutton)

    presetbutton.addEventListener("click",()=>{
        const preset = presets[Presetname]

        Object.keys(preset).forEach(filterName =>{
            filters[filterName].value = preset[filterName]
        })

        applyfilters()
        filterscontainer.innerHTML = "";
        createfilters()
    })
})


