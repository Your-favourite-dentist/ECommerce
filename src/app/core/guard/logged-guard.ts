import { isPlatformBrowser } from '@angular/common';
import { Inject, inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const loggedGuard: CanActivateFn = (route, state) => {
  const router  = inject(Router);
  const pLATFORM_ID   = Inject(PLATFORM_ID);
  if(isPlatformBrowser(pLATFORM_ID)){
    if(localStorage.getItem('token')){return true;} else{
    return router.parseUrl('/login')
  }
  }
  else{
    return true
  }
};
