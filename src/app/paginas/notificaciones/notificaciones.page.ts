import { Component, inject, OnInit } from '@angular/core';
import { idToken } from '@angular/fire/auth';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController } from '@ionic/angular';
import { FirebaseService } from 'src/app/services/firebase-service';

@Component({
  selector: 'app-notificaciones',
  templateUrl: './notificaciones.page.html',
  styleUrls: ['./notificaciones.page.scss'],
  standalone: false,

})
export class NotificacionesPage implements OnInit {
private activatedRoute = inject(ActivatedRoute);
  
ue:any;
cod_sie:any;
data:any;
curso:any;
cursos:any;
estudiantes:any;
sel:any;
public alertButtons = [{
      text: 'OK',
      role: 'confirm',
      handler: (dd:any) => {
        console.log(dd.mensaje);
       this.dataService.guardarDatos('us','ci',JSON.parse(this.data).ci).then(dat => {
        
       })
      },
    },];
  public alertInputs = [
    
    {
      type: 'textarea',
      id:'mensaje',
      name:'mensaje',
      placeholder: 'Mensaje',
      cssClass: 'alert-text',
    },
  ];




  constructor(
  private dataService: FirebaseService,
  private route: Router,
  private animationCtrl: AnimationController,
  
    
  ) { 
    this.ue= this.activatedRoute.snapshot.paramMap.get('id');
    this.cod_sie= this.activatedRoute.snapshot.paramMap.get('id1');
    this.data=localStorage.getItem('.');
    
    this.dataService.buscar('us','ci',JSON.parse(this.data).ci).subscribe(dat => {
         this.curso=dat[0].ues;
         const cur = this.curso.find((u:any) => u.cod_sie === this.cod_sie);
         this.cursos=cur.cursos;
         console.log(this.cursos[0]);
         this.sel=this.cursos[0].curso+', '+this.cursos[0].materia;
         //this.handleChange1(this.cursos[0]);
      })

  }



  
  enterAnimation = (baseEl: HTMLElement) => {
    const root = baseEl.shadowRoot;

    const backdropAnimation = this.animationCtrl
      .create()
      .addElement(root!.querySelector('ion-backdrop')!)
      .fromTo('opacity', '0.01', 'var(--backdrop-opacity)');

    const wrapperAnimation = this.animationCtrl
      .create()
      .addElement(root!.querySelector('.modal-wrapper')!)
      .keyframes([
        { offset: 0, opacity: '0', transform: 'scale(0)' },
        { offset: 1, opacity: '0.99', transform: 'scale(1)' },
      ]);

    return this.animationCtrl
      .create()
      .addElement(baseEl)
      .easing('ease-out')
      .duration(500)
      .addAnimation([backdropAnimation, wrapperAnimation]);
  };

  leaveAnimation = (baseEl: HTMLElement) => {
    return this.enterAnimation(baseEl).direction('reverse');
  };





  ngOnInit() {
  }
  async handleChange(event: any) {
    const cu = event.target as HTMLIonSelectElement;
//console.log(event);

    //console.log('gestion','2026','ue',this.cod_sie,'cursos',cu.value,'estudiantes');
    /*this.dataService.getSubcollectionData('gestion','2026','ue',this.cod_sie,'cursos',cu.value.curso,'estudiantes').subscribe(dat => {
      if(dat.length>0){
        this.estudiantes=dat;
        console.log(this.estudiantes);
      }
      else{
        this.estudiantes=[];
      }
    
    })*/

  }
  confirm(){

  }
  notificar(){

  }
  notificar_todos(){

  }
  atras() {
    this.route.navigate(['/folder/', 'Notificaciones']);
    
  }
}
