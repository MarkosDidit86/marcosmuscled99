
let inicio = Number(prompt("Presiona (1) para iniciar"));
const ciclo1 = 105;

if (inicio === 1) {

  const resultados = []; 
  for (let index = 1; index <= ciclo1; index++) {
    let salida = "";

    if (index % 3 === 0) salida += "Fizz";
    if (index % 5 === 0) salida += "Buzz";
    if (index % 7 === 0) salida += "Woof";

    if (salida === "") salida = String(index);

    resultados.push(salida);
  }

  alert(resultados.join(", "));

} else {
  alert("No se inició el programa");
}
