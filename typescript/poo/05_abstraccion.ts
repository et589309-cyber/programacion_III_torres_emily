abstract class FuenteEnergia {
    constructor (
        public nombre: string,
        protected capacidad: number,
        protected eficiencia: number
    ){

    }
    abstract generarEnergia( horas: number): number;
    abstract calcularCostos( horas: number): number;

    mostrarInformacion(): void {
        console.log(`Fuente de energia: ${this.nombre}`);
        console.log(`Capacidad: ${this.capacidad} kWh`);
        console.log(`Eficiencia: ${this.eficiencia * 100}%`);
    }
}

class ReacrtorFotonico extends FuenteEnergia{
    override generarEnergia(horas: number): number {
        return horas*500;
    }
    override calcularCostos(horas: number): number {
        return horas*1000;
    }
}

class GeneradorSolar extends FuenteEnergia{
    override generarEnergia(horas: number): number {
        return horas*200;
    }
    override calcularCostos(horas: number): number {
        return horas*500;
    }
}
const reactor = new ReacrtorFotonico ('reactor fotonico', 12000,90);
const solar = new GeneradorSolar('generador solar' , 5000, 75);
reactor.generarEnergia(50);
reactor.calcularCostos(55);
reactor.mostrarInformacion();
solar.generarEnergia(50);
solar.calcularCostos(55);
solar.mostrarInformacion();

const generadorSolarUte = new GeneradorSolar('generador ute',5000,33);
generadorSolarUte.generarEnergia(50);
generadorSolarUte.calcularCostos(55);
generadorSolarUte.mostrarInformacion();