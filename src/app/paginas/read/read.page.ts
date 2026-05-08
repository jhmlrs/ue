import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { state,cu, fe, estu, estu_trimestral, prof } from 'src/app/models/model';
import { FirebaseService } from 'src/app/services/firebase-service';


@Component({
  selector: 'app-read',
  templateUrl: './read.page.html',
  styleUrls: ['./read.page.scss'],
      standalone: false,
  
})
export class ReadPage implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  cod_sie:any;
  cod_bus:any;
  cod_id:any;
  paralelos:Array<any>=["A","B","C","D"];
  paralelo:any;
  cursos:Array<any>=["Seleccione un nivel"];
  curs:any;
  curso:any;
  tipos:Array<any>=["INICIAL","PRIMARIA","SECUNDARIA"];
  tipo:any;
  asesores:Array<any>=[];
  ases:any;
  asesor:Array<any>=[];
  materias:Array<any>=[];
  materia:any;
  pr:any;
  estudiantes:Array<any>=[];
  fech:Array<any>=[];
  est:any;
  cur:any;
  gestion:any;
  ci:any;
  nombre:any;
  celular:any;
  curso_asesor:any;
  asignatura:Array<any>=[];

  public newcur:any=cu;
  public newestu:any=estu;
  public newestu_not:any=estu_trimestral;
  public newprof:any=prof;

  public results:any;

  public alertInputs = [
    {
      name: 'nombre',
    type: 'text',
    placeholder: 'Nombre del estudiante'
    },
    {
      name: 'ci',
    type: 'text',
    placeholder: 'CI del estudiante'
    },
    {
      name: 'rude',
    type: 'text',
    placeholder: 'Rude del estudiante'
    },
    {
      name: 'tutor',
    type: 'text',
    placeholder: 'Nombre del tutor o apoderado'
    },
    {
      name: 'ci_tutor',
    type: 'text',
    placeholder: 'CI del tutor o apoderado'
    },
    {
      name: 'cel_tutor',
    type: 'text',
    placeholder: 'Celular del tutor o apoderado'
    },
    {
      name: 'observaciones',
      type: 'textarea',
      placeholder: 'Observaciones',
    },
  ];

  
  public alertButtons = [
    {text: 'registrar',
    handler: (data:any) => {
      var aux:any=[];
      //console.log('datos', data.nombre,data.ci,data.rude,data.tutor,data.ci_tutor,data.cel_tutor,data.observaciones);
      this.newestu.nombre=data.nombre;
      this.newestu.ci=data.ci;
      this.newestu.rude=data.rude;
      this.newestu.tutor=data.tutor;
      this.newestu.ci_tutor=data.ci_tutor;
      this.newestu.celular_tutor=data.cel_tutor;
      this.newestu.observaciones=data.observaciones;
      //this.newestu.notas=[];
       //console.log(this.curs)
      for(let c in this.curs.materias){
        //console.log(c)
        aux.push({materia:this.curs.materias[c],asistencia:"",observaciones:"",nota:"",actividad:""})
        }
      this.newestu.notas=aux;
      console.log(this.newestu)

      this.newestu_not.nombre=data.nombre;
      this.newestu_not.ci=data.ci;
      this.newestu_not.rude=data.rude;
      this.newestu_not.tutor=data.tutor;
      this.newestu_not.ci_tutor=data.ci_tutor;
      this.newestu_not.celular_tutor=data.cel_tutor;
      this.newestu_not.observaciones=data.observaciones;
      this.newestu_not.nota_primer_trimestre=aux;
      this.newestu_not.nota_segundo_trimestre=aux;
      this.newestu_not.nota_tercer_trimestre=aux;
      this.newestu_not.nota_final=aux;



      this.obtenerDiasLaborablesPorAnio(this.gestion);
      
      this.dataService.guardarestudiantes_notas("gestion",this.gestion,"ue",this.cod_sie,"cursos",this.cod_id,"estudiantes",data.ci,this.newestu_not).then(res=>{
        for(let it in this.fech){
         //console.log(this.fech[it]);
        this.dataService.guardarestudiantes_notas("gestion",this.gestion,"ue",this.cod_sie,"calificaciones",this.fech[it],"estudiantes",data.ci,this.newestu).then(res=>{
                
        });
      }
      this.showLoadingend();
      });
    }}];







  constructor(
    
          private route: Router,
        private dataService: FirebaseService,
        private loadingCtrl:LoadingController,
        private cdr: ChangeDetectorRef
  ) {

    var dt=new Date();
    this.gestion=dt.getFullYear();
    this.cod_sie = this.activatedRoute.snapshot.paramMap.get('id');
    this.cod_id = this.activatedRoute.snapshot.paramMap.get('id1');
    this.cod_bus = this.activatedRoute.snapshot.paramMap.get('id2');
    console.log(this.cod_bus, this.cod_sie,this.cod_id)
    if(this.cod_bus=="reg_cur")
    {
    
    this.pr=localStorage.getItem('p');
    this.asesores=JSON.parse(this.pr);
    console.log(this.asesores)
    }

    if(this.cod_bus=="ver_curso")
    {
    this.mostr();
    }
    
    if(this.cod_bus=="reg_prof")
    {
      this.pr=localStorage.getItem('p');
      this.cursos=JSON.parse(this.pr);
      console.log(this.cursos)
    }
   }

  ngOnInit() {
    this.newcur={
      curso:"",
      materias:[],
      asesores:[],

    }
    this.newestu= {
  nombre: "",
  ci: "",
  rude: "",
  tutor: "",
  ci_tutor: "",
  celular_tutor: "",
  observaciones: "",
  notas: [],
}
this.newestu_not= {
  nombre: "",
  ci: "",
  rude: "",
  tutor: "",
  ci_tutor: "",
  celular_tutor: "",
  observaciones: "",
  nota_primer_trimestre: [],
  nota_segundo_trimestre: [],
  nota_tercer_trimestre: [],
  nota_final: [],
}

this.newprof= {
  nombre: "",
  ci: "",
  pass: "",
  user: "",
  fun: "",
  celular: "",
  hijos: [],
  ues: [],
}
  }
mostr(){

    this.cur=localStorage.getItem('p');
    this.est=localStorage.getItem('es');
    this.curs=JSON.parse(this.cur);
    this.estudiantes=JSON.parse(this.est)
    this.results=[...this.estudiantes];
}


  obtenerDiasLaborablesPorAnio(year: number){
    const laborables: any[] = [];
    this.fech=[];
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
this.fech.push(fechaForma);
//laborables.push(fechaForma);
        }
        // Sumar un día
        fechaActual.setDate(fechaActual.getDate() + 1);
        
    }
    
    //return laborables;
}




  handleInput(event: Event) {
    const target = event.target as HTMLIonSearchbarElement;
    const quer = target.value?.toLowerCase() || '';
    this.showLoading1(quer);
  }

async showLoading1(e:any) {
    const loading = await this.loadingCtrl.create({
      message: 'Cargando...',
      duration: 1000,
    });

    loading.present();
    await loading.dismiss().then(() => {
    this.results = this.estudiantes.filter((d) => d.ci.toLowerCase().includes(e));

})
.catch(e => console.log(e));
}
async showLoadingend() {
    const loading = await this.loadingCtrl.create({
      message: 'Cargando...',
      duration: 1000,
    });

    loading.present();
    await loading.dismiss().then(() => {
      //localStorage.setItem("es",JSON.stringify(this.newestu_not));
    this.estudiantes.push(this.newestu_not);
      localStorage.setItem("es",JSON.stringify(this.estudiantes));
      this.mostr();

})
.catch(e => console.log(e));
}

atras() {
    this.route.navigate(['/ues/',this.cod_sie, 'director']);
    
  }

add(e:any){
  this.materias.push(e);
  this.materia="";
}
del(e:any){
    var pos = this.materias.findIndex(em=>em==e);
    this.materias.splice(pos, 1);
}
onSelectionChange(e:any){
  this.cursos=[];
  console.log(e)
    if(e.detail.value=="INICIAL"){
     this.cursos.push("PRE KINDER","KINDER");
    }
    else{
      this.cursos.push("1RO","2DO","3RO","4TO","5TO","6TO");
    }
  }
  async showLoading() {
    const loading = await this.loadingCtrl.create({
      message: 'Guardando...',
      duration: 3000,
    });

    loading.present();
    const { role, data } = await loading.onDidDismiss();
    
    this.atras();
  
  }
  guardar()
  {
    this.asesores=[];
    for(let i in this.asesor){
      this.asesores.push(this.asesor[i]);
      //console.log(i)
    }
    this.newcur.curso=this.curso+' "'+this.paralelo+'" '+this.tipo;
    this.newcur.materias=this.materias;
    this.newcur.asesores=this.asesores;
    console.log("gestion",JSON.stringify(this.gestion),"ue",this.cod_sie,"cursos",this.newcur.curso,this.newcur);
    this.dataService.guardarDatos2("gestion",JSON.stringify(this.gestion),"ue",this.cod_sie,"cursos",this.newcur.curso,this.newcur).then(dd=>{
    this.showLoading();
      
    });
  }
  onSelectionChange1(e:any){
       console.log(e.detail.value);
       this.materias=e.detail.value.materias;
       this.curso=e.detail.value.curso;
  }
  onSelectionChange_asesor(e:any){
       console.log(e.detail.value);
    this.ases=e.detail.value;
  }

  asignar(){
     this.asignatura.push({curso:this.curso,materia:this.materia});
     //console.log(this.asignatura)
  }
  elim(e:any){
    const index = this.asignatura.findIndex(p => p.curso === e.curso && p.materia === e.materia );
    if (index !== -1) {
    this.asignatura.splice(index, 1); // splice(posicion, cantidad_a_eliminar)
  }
      console.log(e)
  }
  edit(e:any){

  }

  registrar(){
    var aux:any=[];
    this.newprof.nombre=this.nombre;
    this.newprof.ci=this.ci;
    this.newprof.pass="";
    this.newprof.user="";
    this.newprof.fun="profesor";
    this.newprof.celular=this.celular;
    this.newprof.hijos=[];
    aux.push({cargo:"profesor",cod_sie:this.cod_sie,curso_tutor:this.curso_asesor.curso,cursos:this.asignatura});
    this.newprof.ues=aux;
    
    this.ases.asesores.push(this.nombre)

    console.log(this.newprof, this.ases)
    this.dataService.guardarDatos("us",this.ci,this.newprof).then(d=>{
      this.dataService.guardarDatos2("gestion",JSON.stringify(this.gestion),"ue",this.cod_sie,"cursos",this.ases.curso,this.ases).then(dd=>{
          this.nombre="";
          this.ci="";
          this.celular="";
          this.curso_asesor="";
          this.materia="";
          this.ases=[];
          this.asignatura=[];
        this.showLoading();
      
      });
    })


  }
}
