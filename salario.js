function sumarsalarios() {
    // Obtener los valores de los campos de entrada y convertirlos a números
    let salario1 = parseFloat(document.getElementById("empleado1").value);
    let salario2 = parseFloat(document.getElementById("empleado2").value);
    let salario3 = parseFloat(document.getElementById("empleado3").value);
    let salario4 = parseFloat(document.getElementById("empleado4").value);
    let salario5 = parseFloat(document.getElementById("empleado5").value);
    // Sumar los salarios
    let total = salario1 + salario2 + salario3 + salario4 + salario5;

    // Mostrar el resultado en el elemento con id "resultado"
    document.getElementById("resultado").innerHTML = "El total de los salarios es: " + total;
    //retornar el total

}



