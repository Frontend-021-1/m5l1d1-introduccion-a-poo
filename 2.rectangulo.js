class Rectangulo {
  constructor(alto, ancho) {
    // van a ir las propiedades (características)
    this.alto = alto;
    this.ancho = ancho;
  }

  area() {
    return this.alto * this.ancho;
  }

  get perimetro() {
    // Getter -> método accesor, nos permite acceder a propiedades internas
    return 2 * (this.alto + this.ancho);
  }
}

const cuadrado = new Rectangulo(4, 4);

console.log(cuadrado.perimetro);
