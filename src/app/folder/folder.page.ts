import { Component, inject, model, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, AnimationController, ModalController, NavController } from '@ionic/angular';
import { FirebaseService } from '../services/firebase-service';
import { CursosPage } from '../paginas/cursos/cursos.page';
import { fe, ue } from '../models/model';


@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
 
  standalone: false,
})
export class FolderPage implements OnInit {
  public folder!: string;
  gestion: any;
  fecha1=fe;
  newfecha1:any=fe;
  newue:any=ue;
  private activatedRoute = inject(ActivatedRoute);
  
   data:any;
   fun:any;
   ues:any;

   weekdays: Date[] = [];
  constructor( private alertctrl:AlertController,
    private dataService: FirebaseService,
    private rout:Router,
    private modalCtrl: ModalController,
    ) {}
   
  ngOnInit() {

    
// --- Ejemplo de uso ---
const anioActual = 2026;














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
    this.folder = this.activatedRoute.snapshot.paramMap.get('id') as string;
    this.data=localStorage.getItem('.');
    this.fun=JSON.parse(this.data).fun;
    this.ues=JSON.parse(this.data).ues;
         //console.log(data[0]);
     //this.obtenerDiasLaborablesPorAnio(anioActual);
 this.dataService.buscar('us','ci',JSON.parse(this.data).ci).subscribe(data => {
         
         localStorage.setItem('.', JSON.stringify(data[0]));
         this.ues=data[0].ues;
         //console.log(data[0]);
      })




      
  }
  /*obtenerDiasLaborablesPorAnio(year: number){
    const laborables: any[] = [];
    
    // Iniciar el 1 de enero a las 00:00
    let fechaActual = new Date(year, 0, 1);

    // Iterar mientras estemos dentro del mismo año
    while (fechaActual.getFullYear() === year) {
        // getDay() devuelve: 0 = Domingo, 6 = Sábado
        const diaSemana = fechaActual.getDay();
        
        // Si no es sábado (6) y no es domingo (0), es laborable
        if (diaSemana !== 0 && diaSemana !== 6) {
            //laborables.push(new Date(fechaActual)); // Agregar copia de la fecha



            const fechaFormateada: string = fechaActual.toLocaleDateString().replace(/\//g, "-");
    const partes: string[] = fechaFormateada.split("-"); // ["18", "5", "2021"]

// 2. Reorganizar y asegurar que el mes tenga dos dígitos (padStart)
const dia: string = partes[0].padStart(2, '0');
const mes: string = partes[1].padStart(2, '0');
const anio: string = partes[2];

// 3. Unir en el nuevo formato
const fechaForma: string = `${anio}-${mes}-${dia}`;
this.newfecha1.date = fechaForma;
this.newfecha1.textColor= '#09721b';
this.newfecha1.backgroundColor= '#c8e5d0';
this.newfecha1.border= '1px solid #4caf50';

//reg ue
this.newue.cod_sie="987854785";
this.newue.ue="voces libres";
this.newue.direccion="kara kara";

this.dataService.guardarDatos1("gestion",this.gestion,"ue",this.newue.cod_sie,this.newue).then(dd=>{
        
        this.dataService.guardarDatos2("gestion",this.gestion,"ue",this.newue.cod_sie,"calificaciones",fechaForma,this.newfecha1).then(dd=>{

        })
})
//laborables.push(fechaForma);
        }
        // Sumar un día
        fechaActual.setDate(fechaActual.getDate() + 1);
        
    }
    
    //return laborables;
}*/

  getWeekdaysInMonth(date: Date) {
    const year = date.getFullYear();
    const month = date.getMonth(); // 0-11

    // Obtener el número de días del mes
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days: any[] = [];

    for (let i = 1; i <= daysInMonth; i++) {
      const currentDay = new Date(year, month, i);
      const dayOfWeek = currentDay.getDay(); // 0 (Dom) - 6 (Sab)

      // 1-5 son Lunes a Viernes
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {

        const fechaFormateada: string = currentDay.toLocaleDateString().replace(/\//g, "-");
      const partes: string[] = fechaFormateada.split("-"); // ["18", "5", "2021"]

      // 2. Reorganizar y asegurar que el mes tenga dos dígitos (padStart)
      const dia: string = partes[0].padStart(2, '0');
      const mes: string = partes[1].padStart(2, '0');
      const anio: string = partes[2];

      const fechaForma: string = `${anio}-${mes}-${dia}`;


        days.push(fechaForma);
      }
    }
    this.weekdays = days;
    console.log(this.weekdays);
  }



  cli(){
    alert("sdsd");
  }
  

  async ingresar1(e:any){
    this.rout.navigate(['/notificaciones/', e.ue,e.cod_sie]);

  }

 async ingresar(e:any)
    {
      this.rout.navigate(['/ues/', e.cod_sie, e.cargo]);
    
    
    }


}
