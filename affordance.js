const imagem = document.getElementById("imagemExterna")
const dropZone = document.getElementById("dropZone")
const preview = document.getElementById("preview")

imagem.addEventListener("dragstart", function(e){
    e.dataTransfer.setData("text", imagem.src)
})

dropZone.addEventListener("dragover", function(e){
    e.preventDefault()
})

dropZone.addEventListener("drop", function(e){
    e.preventDefault()

    const src = e.dataTransfer.getData("text")

    preview.src = src
})