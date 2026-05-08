import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { AnimationController, LoadingController, ModalController, NavParams } from '@ionic/angular';
import { FirebaseService } from 'src/app/services/firebase-service';
import { OverlayEventDetail } from '@ionic/core/components';

@Component({
  selector: 'app-estudiantes',
  templateUrl: './estudiantes.page.html',
  styleUrls: ['./estudiantes.page.scss'],
    standalone: false,
})
export class EstudiantesPage implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
ue:any;
cod_sie:any;
curso:any;

materia:any;
  nota:any;
  estudiantes:Array<any>=[];
  observaciones:any;


  notas:any;
  trim:any;
  fe:any;
  ci:any;
  public results:any;
  constructor(private modalCtrl: ModalController,
    //private navPara: NavParams,
    private dataService: FirebaseService,
  private route: Router,
private animationCtrl: AnimationController,
private loadingCtrl: LoadingController
  ) { 
    this.cod_sie= this.activatedRoute.snapshot.paramMap.get('id');
    this.fe = this.activatedRoute.snapshot.paramMap.get('id1');
    this.curso = this.activatedRoute.snapshot.paramMap.get('id2');
    this.materia = this.activatedRoute.snapshot.paramMap.get('id3');
    //this.curso=this.route.snapshot.paramMap.get('id1');

    //this.ue=this.navPara.get('ue');

    this.dataService.getSubcollectionData('gestion','2026',"ue",this.cod_sie,'cursos',this.curso,'estudiantes').subscribe(dat => {
         this.estudiantes=dat;
         console.log('gestion','2026','calificaciones',this.fe,"ue",this.cod_sie,'cursos',this.curso,'estudiantes');
         console.log(this.estudiantes);
         this.results=[...this.estudiantes];

      })
  }
handleInput(event: Event) {
    const target = event.target as HTMLIonSearchbarElement;
    const query = target.value?.toLowerCase() || '';
    this.showLoading(query);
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

async showLoading(e:any) {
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

  atras() {
    this.route.navigate(['/cursos/', this.cod_sie,"profesor",this.fe]);
    
  }

  dd(e:any,n:any,ci:any){
     this.notas=e;
     this.trim=n;
     this.ci=ci;

  }
  confirm() {

    const mate = this.notas.findIndex((item:any) => item.materia === this.materia);
  this.notas[mate].nota=this.nota;
 this.notas[mate].observaciones=this.observaciones;
    console.log(this.notas)
    

    
    this.dataService.updateItem('gestion','2026','ue',this.cod_sie,'cursos',this.curso,'estudiantes',this.ci,this.trim,this.notas).then(dat => {
         this.modalCtrl.dismiss(this.curso, 'guardar');
    })

   
  }

  onWillDismiss(event: CustomEvent<OverlayEventDetail>) {
    if (event.detail.role === 'guardar') {
      //this.message = `Hello, ${event.detail.data}!`;


    }
  }

}
