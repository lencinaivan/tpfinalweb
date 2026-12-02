// la frase de la portada se escribe de a una letra
let frase = "Nueva York, años 50. Un presunto suicidio y un pañuelo rojo.";
let caja = document.getElementById("frase");
let i = 0;

if (caja) {
  let intervalo = setInterval(function () {
    caja.textContent = frase.substring(0, i);
    i++;

    if (i > frase.length) {
      clearInterval(intervalo);
    }
  }, 60);
}