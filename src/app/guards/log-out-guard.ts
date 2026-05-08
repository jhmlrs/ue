import { CanActivateFn, Router } from '@angular/router';
import { inject, Injectable } from '@angular/core';

export const logOutGuard: CanActivateFn = () => {
  const router = inject(Router);
  var user:any = localStorage.getItem('.');
     //console.log(JSON.parse(user))
    if (JSON.parse(user)==null) {
      
      //router.navigate(['/log-in']);
      return true;
    } else {
      router.navigate(['/folder/Unidad Educativa']);
      return false;
    }
    
};