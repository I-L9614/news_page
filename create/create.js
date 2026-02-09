const container = document.querySelector('.container')

function createElementWithClass(elementName,className) {
    const section = document.createElement(elementName)
    section.classList = className
    return section
}

const title = createElementWithClass("section", "title-section") 
const image = createElementWithClass("section", "image-section") 
const paragraph = createElementWithClass("section", "paragraph-section")

container.appendChild(title)
container.appendChild(image)
container.appendChild(paragraph)
const path = document.createElement("section")
path.classList = "path"
const url = document.createElement("section")
url.classList = "url"
image.appendChild(url)
image.appendChild(path)

function inputLabel(section, labelOn, text) {
    const label = document.createElement("label")
    const sectionToPut = document.querySelector(section)
    if ( section === ".image-section") {
        const label2 = document.createElement("label")
        label.textContent = "Enter image path:"
        label.setAttribute('for', 'url')
        label2.setAttribute('for', 'file')
        label2.textContent = "Choose file:"
        url.appendChild(label)
        path.appendChild(label2)
    } else {
        label.textContent = text
        label.htmlFor = labelOn
        sectionToPut.appendChild(label)
    }
}

inputLabel (".title-section", "title", "Enter post title:")
inputLabel (".image-section", "", "")
inputLabel (".paragraph-section", "paragraph", "Enter post:")

function createInput(inputName, placeHolder) {
    if (inputName === "image") {
        const pathInput =  document.createElement("input")
        const urlInput = document.createElement("input")
        pathInput.id = "file"
        urlInput.id = "url"
        urlInput.placeholder = placeHolder
        pathInput.type = "file"
        path.appendChild(pathInput)
        url.appendChild(urlInput)
    } else {
        const input = document.createElement("input")
        input.id = `${inputName}`
        input.placeholder = placeHolder
        if (inputName === "title") {
            title.appendChild(input)
        } else {
            const textArea = document.createElement("textarea")
            textArea.id = "paragraph"
            textArea.placeholder = placeHolder
            paragraph.appendChild(textArea)
        }
    }
}

createInput("image", "Image path")
createInput("title", "Post title")
createInput("", "Post")

const button = document.createElement("section")
button.classList = "button"
container.appendChild(button)

const createButton = document.createElement("button")
createButton.classList = "create"
createButton.textContent = "Create"

button.appendChild(createButton)