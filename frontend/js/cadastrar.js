let resposta =  document.getElementById('resposta')
let bnt_cadastar = document.getElementById('bnt_cadastar')
console.log(bnt_cadastar)


bnt_cadastar.addEventListener('click',(e)=>{
    e.preventDefault()
    const nome = document.getElementById('nome').value
    const email = document.getElementById('email').value
    const peso = Number(document.getElementById('peso').value)
    const altura = Number(document.getElementById('altura').value)

    const valores = {
        nome: nome,
        email: email,
        peso: peso,
        altura: altura,
    }
    console.log(valores)

    fetch('http://localhost:3000/usuario',{
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body:JSON.stringify(valores)
    })
    .then(res => res.json())
    .then(dados =>{
        console.log(dados)

        resposta.innerHTML = ``
        resposta.innerHTML += dados.message
        document.querySelector('form').reset()
    })
})