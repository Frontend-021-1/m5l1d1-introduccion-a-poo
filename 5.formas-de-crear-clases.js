// Objeto literal
const persona = {
  nombre: 'Juana',
  edad: 30,
  saludar: function () {
    return `Hola, soy ${this.nombre} y tengo ${this.edad} años.`;
  },
};

console.log(persona.saludar());

// Función constructora
function PersonaFuncion(nombre, edad) {
  this.nombre = nombre;
  this.edad = edad;
}

// Acceso al método prototype
PersonaFuncion.prototype.saludar = function () {
  console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años.`);
};

const persona2 = new PersonaFuncion('María', 28);
persona2.saludar();

// Class
class PersonaClass {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }

  saludar() {
    console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años.`);
  }
}

const persona3 = new PersonaClass('Lucho', 21);
persona3.saludar();
