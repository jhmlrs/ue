import { Component } from '@angular/core';
import { FirebaseService } from './services/firebase-service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  menuType: string = 'overlay';
  men:any;
  nombre:any;
  img:any='https://ionicframework.com/docs/img/demos/avatar.svg';
  ci:any;
  appPages:Array<any>=[];
  public appPages_sup_user = [ 
    { title: 'Unidad Educativas', url: '/folder/Unidad Educativa', icon: 'home' },
     { title: 'Usuarios', url: '/folder/usuarios', icon: 'person' },
   ];
  public appPages_dire = [ 
     { title: 'Unidad Educativa', url: '/folder/Unidad Educativa', icon: 'home' },
     { title: 'Profesores', url: '/folder/Profesores', icon: 'person' },
     { title: 'Cursos', url: '/folder/Cursos', icon: 'person' },
     { title: 'Estudiantes', url: '/folder/Estudiantes', icon: 'person' },
     { title: 'Padres o tutores', url: '/folder/Padres o tutores', icon: 'man' },
     { title: 'Hijos', url: '/folder/Hijos', icon: 'people' },
   ];
   public appPages_padres = [
    { title: 'Unidad Educativa', url: '/folder/Unidad Educativa', icon: 'home' },
     { title: 'Notificaciones', url: '/folder/Notificaciones', icon: 'people' },
     { title: 'Calificaciones', url: '/folder/Calificaciones', icon: 'heart' },
     { title: 'Citaciones', url: '/folder/Citaciones', icon: 'warning' },
   ];
   public appPages_profesores = [
     { title: 'Unidad Educativa', url: '/folder/Unidad Educativa', icon: 'home' },
     { title: 'Gestión de notas', url: '/folder/Gestión de notas', icon: 'newspaper' },
     { title: 'Notificaciones', url: '/folder/Notificaciones', icon: 'notifications' },
     { title: 'Conversaciones', url: '/folder/Estudiantes', icon: 'chatbubbles' },
     { title: 'Hijos', url: '/folder/Hijos', icon: 'people' },
   ];
   public appPages_estudiantes = [
     { title: 'Unidad Educativa', url: '/folder/Unidad Educativa', icon: 'home' },
     { title: 'Calificaciones', url: '/folder/Calificaciones', icon: 'reader' },
   ];
  //public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];
  constructor(
    private dataService: FirebaseService,
    private rout:Router
  ) {
    this.men=localStorage.getItem('.');
    console.log(JSON.parse(this.men))
     if(JSON.parse(this.men)!= null){
  
      if(JSON.parse(this.men).fun=="sup_user"){
           this.appPages=this.appPages_sup_user;

      }
      if(JSON.parse(this.men).fun=="padre"){
           this.appPages=this.appPages_padres;

      }
      if(JSON.parse(this.men).fun=="profesor"){
           this.appPages=this.appPages_profesores;

      }
      if(JSON.parse(this.men).fun=="director"){
           this.appPages=this.appPages_dire;

      }
      if(JSON.parse(this.men).fun=="estudiante"){
           this.appPages=this.appPages_estudiantes;

      }
      this.nombre=JSON.parse(this.men).nombre;
         this.ci=JSON.parse(this.men).ci;
         this.img=JSON.parse(this.men).img;
      /*this.dataService.buscar('us','ci',JSON.parse(this.men).ci).subscribe(data => {
         this.nombre=data[0].nombre;
         this.ci=data[0].ci;
         this.img=data[0].img;
         localStorage.setItem('.', JSON.stringify(data[0]));
         //console.log(data[0]);
      })*/
     }
  }
  salir(){
    localStorage.removeItem('.');
    this.men=null;

    this.rout.navigate(['/log-in']);

  }
}
