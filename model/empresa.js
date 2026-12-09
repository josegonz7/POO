class Empresa {
    constructor(nombre, num_empleados, convenios) {
        this.nombre = nombre;
        this.num_empleados = num_empleados;
        this.convenios = convenios;
    }
    getAlumnos() {
        let alumno = [];
        for (this.convenios of this.convenio) {
            for (this.convenio of convenio.alumnos) {
                console.log(this.convenio.alumnos.nombre);
            }
        }
    }
    getNota() {
        let alumno = [];
        for (this.convenios of this.convenio) {
            for (this.convenio of convenio.alumnos) {
                console.log(this.convenio.alumnos.nota_final);
            }
        }
    }
    getHoras() {
        for (this.convenios of this.convenio) {
            console.log(this.convenio.num_horas);
        }
    }
}