import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {  fe, state, ue } from 'src/app/models/model';
import { FirebaseService } from 'src/app/services/firebase-service';
@Component({
  selector: 'app-ues',
  templateUrl: './ues.page.html',
  styleUrls: ['./ues.page.scss'],
  standalone: false,

})
export class UesPage implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  cod_sie:any;
  ues:any;
  data:any;  
  fechas:Array<any>=[];
  cursos:Array<any>=[];
  profesores:Array<any>=[];
  profes:Array<any>=[];
  gestion: any;
    fecha1=fe;
    newfecha1:any=fe;
    newue:any=ue;
   fun:any;
   cargo:any;
   dk:any;

   
   isWeekday = (dateString: string) => {
    const date = new Date(dateString);
    const utcDay = date.getUTCDay();
    return utcDay !== 0 && utcDay !== 6;
  };
  constructor(
      private route: Router,
    private dataService: FirebaseService,
    private cdr: ChangeDetectorRef
  ) { 
    this.cod_sie = this.activatedRoute.snapshot.paramMap.get('id');
    this.cargo = this.activatedRoute.snapshot.paramMap.get('id1');
    //this.curso=this.route.snapshot.paramMap.get('id1');
     console.log(this.cod_sie)
    //this.ue=this.navPara.get('ue');
    this.data=localStorage.getItem('.');
    
    /*this.dataService.buscar('us','ci',JSON.parse(this.data).ci).subscribe(data => {
         
         localStorage.setItem('.', JSON.stringify(data[0]));
         this.ues=data[0].ues;
         //console.log(data[0]);
      })
*/

    /*this.dataService.buscar("gestion","gestion",this.fech).subscribe(d=>{
       console.log(d)
    })*/
  }

  ngOnInit() {

    
    this.newfecha1={
      date: "",
      textColor: "",
      backgroundColor: "",
      border: "",

    }
    this.newue={
      cod_sie: "",
      ue: "",
      direccion: "",

    }

    var dt=new Date();
    this.gestion=dt.getFullYear();
    //this.getWeekdaysInMonth(dt);
    this.data=localStorage.getItem('.');
    this.fun=JSON.parse(this.data).fun;
    this.ues=JSON.parse(this.data).ues;
         //console.log(data[0]);
     //this.obtenerDiasLaborablesPorAnio(anioActual);

    console.log(this.gestion);
    if(this.cargo=="profesor"){

      /*this.dataService.getSubcollectionData_fech("gestion",this.gestion,"ue",this.cod_sie,"calificaciones").subscribe(dat => {
            this.fechas=[];
            for(let i in dat){
              this.fechas.push(dat[i]);
              //console.log(dat[i])
          
            }
            //console.log(this.fechas);
      })*/
    }
    if(this.cargo=="director"){
      this.dk=this.dataService.getSubcollectionData_fech("gestion",this.gestion,"ue",this.cod_sie,"cursos").subscribe(dat => {
            this.cursos=dat; 
            //console.log(this.fechas);
      })


      this.dataService.buscar("us","fun","profesor").subscribe(dat => {
            this.profesores=dat;
            this.profes=[];

            const busqueda = this.profesores.filter(item => item?.ues.find((sub:any) => sub.cod_sie === this.cod_sie)); // Encuentra el SubItem real
//this.profes.push(busqueda);
this.profes = [...this.profes, busqueda];
console.log(this.profes); // { id: 20, nombre: 'C' }
this.cdr.detectChanges();
      })
    };
  }
atras() {
    this.route.navigate(['/folder/', 'Gestión de notas']);
    
  }
  
datet(e:any)
{

  //console.log('Fecha seleccionada:', e.detail.value);
    
    // Opcional: formatear la fecha
    const fecha = new Date(e.detail.value);
    const fechaFormateada: string = fecha.toLocaleDateString().replace(/\//g, "-");
    const partes: string[] = fechaFormateada.split("-"); // ["18", "5", "2021"]

// 2. Reorganizar y asegurar que el mes tenga dos dígitos (padStart)
const dia: string = partes[0].padStart(2, '0');
const mes: string = partes[1].padStart(2, '0');
const anio: string = partes[2];

// 3. Unir en el nuevo formato
const fechaForma: string = `${anio}-${mes}-${dia}`;

      this.route.navigate(['/cursos/',this.cod_sie,this.cargo,fechaForma]);
}
reg_curso(b:any,e:any){
      const p:any=this.profes;
      
      localStorage.setItem("p",JSON.stringify(p[0]));
      this.route.navigate(['/read/',this.cod_sie,b,e]);

}
reg_profe(b:any,e:any){
      localStorage.setItem("p",JSON.stringify(this.cursos));

      this.route.navigate(['/read/',this.cod_sie,b,e]);
  
}
ver_datos(e:any,b:any){
      this.route.navigate(['/read/',this.cod_sie,e.ci,b]);
    
}
ver_curso(e:any,b:any){
  ///gestion/2026/ue/987854785/cursos/2do "c" secundaria/estudiantes
      this.dataService.getEstudiantesCursoData("gestion",this.gestion,"ue",this.cod_sie,"cursos",e.curso,"estudiantes").subscribe(d=>{
      localStorage.setItem("p",JSON.stringify(e));
      localStorage.setItem("es",JSON.stringify(d));
      this.route.navigate(['/read/',this.cod_sie,e.curso,b]);
      })
  
}
}
