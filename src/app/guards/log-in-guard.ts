import { CanActivateFn, Router } from '@angular/router';
import { inject, Injectable } from '@angular/core';

export const logInGuard: CanActivateFn = () => {
  const router = inject(Router);
  var user:any = localStorage.getItem('.');
     //console.log(JSON.parse(user))
    if (JSON.parse(user)!=null) {
      
      router.navigate(['/folder/unidad_educativa']);
      return true;
    } else {
      router.navigate(['/log-in']);
      return false;
    }
};
