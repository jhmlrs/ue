import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FirebaseService } from 'src/app/services/firebase-service';

@Component({
  selector: 'app-notas',
  templateUrl: './notas.page.html',
  styleUrls: ['./notas.page.scss'],
  standalone: false,
})
export class NotasPage implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  fech:any;
  cod_sie:any;
  
  fun:any;
  ues:any;
  data:any;

  constructor(
      private route: Router,
      private dataService: FirebaseService,
  ) {
    this.cod_sie = this.activatedRoute.snapshot.paramMap.get('id');
    this.fech = this.activatedRoute.snapshot.paramMap.get('id1');
//console.log(this.ues);
   this.data=localStorage.getItem('.');
    
    this.dataService.buscar('us','ci',JSON.parse(this.data).ci).subscribe(data => {
         
         localStorage.setItem('.', JSON.stringify(data[0]));
         this.ues=data[0].ues;
         //console.log(data[0]);
      })
   }

  ngOnInit() {
  }
atras() {
    this.route.navigate(['/ues/', this.fech]);

    
  }
}
