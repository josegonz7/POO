class Convenio {
    constructor(fecha_inicio, fecha_fin, alumnos, num_horas) {
        this.fecha_inicio = fecha_inicio;
        this.fecha_fin = fecha_fin;
        this.alumnos = alumnos;
        this.num_horas = num_horas;
    }
    getSesiones() {
        let contador = 0;
        for (i = 0; i < this.fecha_fin; i++) {
            if (getFinde(this.fecha_inicio) == true)
                contador;
            else {
                contador++;
            }
        }
        return contador;
    }
    getFinde(fecha_inicio) {
        let finde = false;
        if (fecha_inicio.getDay() === 5 || fecha_inicio.getDay() === 0) {
            finde = true;
        } else {
            finde;
        } 
        return finde;
    }
}