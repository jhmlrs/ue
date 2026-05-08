import { Component, inject, Input, OnInit } from '@angular/core';
import { AnimationController, ModalController, NavParams } from '@ionic/angular';
import { EstudiantesPage } from '../estudiantes/estudiantes.page';
import { ActivatedRoute, Router } from '@angular/router';
import { FirebaseService } from 'src/app/services/firebase-service';

@Component({
  selector: 'app-cursos',
  templateUrl: './cursos.page.html',
  styleUrls: ['./cursos.page.scss'],
  standalone: false,
})
export class CursosPage implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  
  e: any;
  cursos: any;
  cursos_tutor: any;
  cod_sie:any;
  fech:any;
  ue:any;
  ues:any;
  data:any;
  cargo:any;
 constructor(private modalCtrl: ModalController,
  private animationCtrl: AnimationController,
  private route: Router,
  private dataService: FirebaseService,
  

 ) {

  //this.e=this.route.snapshot.paramMap.get('id');
    this.cod_sie = this.activatedRoute.snapshot.paramMap.get('id');
    this.cargo = this.activatedRoute.snapshot.paramMap.get('id1');
    this.fech = this.activatedRoute.snapshot.paramMap.get('id2');

//console.log(this.ues);
   this.data=localStorage.getItem('.');
    
    this.dataService.buscar('us','ci',JSON.parse(this.data).ci).subscribe(data => {
         
         localStorage.setItem('.', JSON.stringify(data[0]));
         this.ues=data[0].ues;
         const Encontrado = data[0].ues.find((u:any) => u.cod_sie === this.cod_sie);
         console.log(Encontrado);
         this.cursos=Encontrado.cursos
         this.cursos_tutor=Encontrado.cursos_tutor
         this.cod_sie=Encontrado.cod_sie;
         this.ue=Encontrado.ue;
         //console.log(data[0]);
      })

  //this.e=this.navPara.get('parametro');
  //console.log(this.e);
  /*this.cursos=this.e.cursos
  this.cursos_tutor=this.e.cursos_tutor
  this.cod_sie=this.e.cod_sie;
  this.ue=this.e.ue;*/
 }

  cancel() {
      this.route.navigate(['/ues/', this.cod_sie,this.cargo]);

  }


  ngOnInit() {
  }
async ingresar(curso:any,materia:any){
    this.modalCtrl.dismiss('confirm');
    this.route.navigate(['/estudiantes/', this.cod_sie,this.fech,curso,materia]);


/*
  const modal = await this.modalCtrl.create({
      component: EstudiantesPage,
      componentProps: {
        'cod_sie':this.cod_sie,
        'curso': curso,
      }
    });
    modal.present();
*/
}
}
