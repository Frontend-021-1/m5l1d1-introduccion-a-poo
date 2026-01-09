class Gato {
  constructor(nombre, vidas, color) {
    this.nombre = nombre;
    this.vidas = vidas;
    this.color = color;
  }

  maulla() {
    console.log('Miau!');
  }
}

const gato1 = new Gato('Tom', 9, 'Negro');

const gato2 = new Gato('Felix', 3, 'Blanco');

console.log(gato1.nombre);
console.log(gato2.nombre);

gato1.maulla();

gato2.maulla();
