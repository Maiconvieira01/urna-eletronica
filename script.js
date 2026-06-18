const candidatos = {
    "13": {
        name: "Lula",
        photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ9xHjuNDmOtYNfIulqaxnJqeTnp-6x9kRRQ&s",
    },

    "14": {
        name: "Renan Santos",
        photo: "https://uploads.diariodopoder.com.br/2026/03/63aeb077-renan-santos.-foto-reproducao-instagram-acervo-pessoal.jpeg",
    },
    "22": {
        name: "Flávio Bolsonaro",
        photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFKoogfZZUD9BV-QhlQqIKBYHxWkQPhrdCww&s",
    },
    "30": {
        name: "Zema",
        photo: "https://alemdofato.uai.com.br/wp-content/uploads/sites/5/2025/12/zema-come-banana-foto-redes-sociaisfev25-950x569.jpg",
    },
    "40": {
        name: "Candidato Padre",
        photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKq6-yB-8VzpzgsKPhqnpUcJw4aLlka-MjtA&s",
    }

}


let voteNumber = "";

function addNumber(num) {
    if (voteNumber.length < 2 && voteNumber !== "BR") {
        voteNumber = voteNumber + num

        document.getElementById("numInput").value = voteNumber
        showCandidate()
    }
}
const candidateinfo = document.getElementById("candidatoInfo")

function showCandidate() {


    if (candidatos[voteNumber]) {
        const candidato = candidatos[voteNumber]

        candidateinfo.innerHTML = `<img src="${candidato.photo}">
        <p>${candidato.name}</p>`
    } else {
        candidateinfo.innerHTML = `
        <img src="https://s1.static.brasilescola.uol.com.br/be/conteudo/images/o-brasao-armas-um-dos-simbolos-nacionais-foi-adotado-com-proclamacao-republica-que-aconteceu-em-1889-5c190df23361b.jpg">
        <p>Candidato não encontrado</p> 
        `
        if (voteNumber.length < 2) {
            candidateinfo.innerHTML = `
            <img src="https://s1.static.brasilescola.uol.com.br/be/conteudo/images/o-brasao-armas-um-dos-simbolos-nacionais-foi-adotado-com-proclamacao-republica-que-aconteceu-em-1889-5c190df23361b.jpg">
            <p>Digite o número</p>
            `
        }
    }

}

function corrige() {
    voteNumber = "";
    document.getElementById("numInput").value = "";

    candidateinfo.innerHTML = `
    <img src="https://s1.static.brasilescola.uol.com.br/be/conteudo/images/o-brasao-armas-um-dos-simbolos-nacionais-foi-adotado-com-proclamacao-republica-que-aconteceu-em-1889-5c190df23361b.jpg">
    <p>Digite o número</p>
    `

}

function votoBranco() {
voteNumber = "BR"
document.getElementById("numInput").value = "BR"
document.getElementById("candidatoInfo").innerHTML = 
`<img src="https://s1.static.brasilescola.uol.com.br/be/conteudo/images/o-brasao-armas-um-dos-simbolos-nacionais-foi-adotado-com-proclamacao-republica-que-aconteceu-em-1889-5c190df23361b.jpg"
                    alt="Monarquia do Brasil">
                <p>Voto em Branco</p>`
}

function confirma() {
    if (voteNumber === '') {

        alert("insira o número do candidato")
        return
    }
    if (voteNumber === "BR") {

        alert("Voto em branco confirmado!")

        corrige()
        return
    }
    if (candidatos[voteNumber]) {
        alert(`Voto confirmado em ${candidatos[voteNumber].name}!`)
        corrige();
    } else {
        alert("Número Inválido")
    }

}