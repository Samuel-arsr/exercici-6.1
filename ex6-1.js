function num(){
    let x = document.getElementById("n1").value;
    const contenedor = document.getElementById("output")

    contenedor.innerHTML = "";

    for(let y = 0; y<=10; y++){
        contenedor.innerHTML += `${y} x ${x} = ${y * x} <br>`
    }
}