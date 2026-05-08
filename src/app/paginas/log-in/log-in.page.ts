import { Component, OnInit } from '@angular/core';
import { Route, Router } from '@angular/router';
import { AlertController, IonicSafeString, LoadingController } from '@ionic/angular';
import { FirebaseService } from 'src/app/services/firebase-service';

@Component({
  selector: 'app-log-in',
  templateUrl: './log-in.page.html',
  styleUrls: ['./log-in.page.scss'],
  standalone: false,
})
export class LogInPage implements OnInit {
resultados: any[] = [];
us:any;
psw:any;

  constructor(
    private dataService: FirebaseService,
    private rout:Router,
    private alertController: AlertController,
    private loadingCtrl:LoadingController
  ) { }

  ngOnInit() {
    this.dataService.getItems('us').subscribe(data => {
    console.log(data);
    });
  }

  log_in(){
    this.dataService.getlog_inData('us','user',this.us,'pswd',this.psw).subscribe(data => {
      this.resultados = data;
    console.log(this.resultados);

      if(this.resultados.length>0){
    console.log(this.resultados);

          localStorage.setItem('.', JSON.stringify(this.resultados[0]));
          this.showLoading()
          window.location.reload()

      }
      else{
        this.presentAlert()
   
  }
    }) 
  }
async showLoading() {
    const loading = await this.loadingCtrl.create({
      message: 'Ingresando...',
      duration: 2000,
    });

    loading.present();
  }


  async presentAlert() {
    const alert = await this.alertController.create({
      cssClass: 'alert',
      subHeader: 'No se encontraron registros',
      message: '<img src="../../assets/icon/x.png" class="im" />',
      buttons: [
    {
      text: 'OK',
      cssClass: 'alert-bot',
    }],
    });

    await alert.present();
  }
}
