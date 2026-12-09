let alumno = new Alumno("Paco", "Lopez", "2000", "fadfsdfdsfsd@gmail.com", 10);
let convenio = new Convenio("14-12-2000","15-12-2000", alumno, 12);
let empresa = new Empresa("yupi", "67", convenio);


console.log(JSON.stringify(empresa));