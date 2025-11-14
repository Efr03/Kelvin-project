// Setting variable Kelvin
var kelvin = 2;
// setting celsius variable
var celsius = kelvin - 273;
//setting farenheit variable
var fahrenheit = celsius * 9 / 5 + 32
//math.floor rounds number down
var roundedFahrenheit = Math.floor((fahrenheit));
var newton = celsius * 33 / 100;
var roundedNewton = Math.floor((newton))
console.log(`The temperature is ${roundedNewton} degrees newton`)
console.log(`The temperature is ${roundedFahrenheit} degrees fahrenheit`);
