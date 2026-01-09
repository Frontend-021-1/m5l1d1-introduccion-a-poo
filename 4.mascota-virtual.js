/* 
1. Debe tener Nombre y energia (inicial 100)
2. Metodo jugar(): reduce energia en 20
3. Metodo comer(): aumenta energia en 10
4. Crea una isntancia con nombre Firulais
*/

class Mascota {
  constructor(nombre) {
    this.nombre = nombre;
    this.energia = 100;
  }

  jugar() {
    // this.energia = this.energia - 20
    if (this.energia <= 20) {
      this.energia -= 20;
      console.log(`${this.nombre} se quedó sin energía. A mimir.`);
    } else {
      this.energia -= 20;
      console.log(
        `${this.nombre} jugó un juego. Le queda ${this.energia} de energía.`
      );
    }
  }

  comer() {
    this.energia += 10;
    console.log(
      `${this.nombre} comió sus galletitas. Le queda ${this.energia} de energía.`
    );
  }
}

const firulais = new Mascota('Firulais');

firulais.jugar();
firulais.jugar();
firulais.jugar();
firulais.jugar();
firulais.jugar();
firulais.jugar();
firulais.comer();
firulais.comer();
firulais.comer();
firulais.comer();
