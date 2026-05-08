import { CanActivateFn, Router } from '@angular/router';
import { inject, Injectable } from '@angular/core';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  var user:any = localStorage.getItem('.');
     
    if (JSON.parse(user)!=null) {
      
      //router.navigate(['/folder/index']);
      return true;
    } else {
      router.navigate(['/log-in']);
      return false;
    }
};