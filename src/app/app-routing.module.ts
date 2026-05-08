import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { logOutGuard } from './guards/log-out-guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'log-in',
    pathMatch: 'full'
  },
  {
    path: 'folder/:id',
    loadChildren: () => import('./folder/folder.module').then( m => m.FolderPageModule),canActivate: [authGuard]
  },
  {
    path: 'log-out',
    loadChildren: () => import('./paginas/log-out/log-out.module').then( m => m.LogOutPageModule)
  },
  {
    path: 'log-in',
    loadChildren: () => import('./paginas/log-in/log-in.module').then( m => m.LogInPageModule),canActivate: [logOutGuard]
  },
  {
    path: 'cursos/:id/:id1/:id2',
    loadChildren: () => import('./paginas/cursos/cursos.module').then( m => m.CursosPageModule)
  },
  {
    path: 'estudiantes/:id/:id1/:id2/:id3',
    loadChildren: () => import('./paginas/estudiantes/estudiantes.module').then( m => m.EstudiantesPageModule)
  },
  {
    path: 'notas/:id/:id1',
    loadChildren: () => import('./paginas/notas/notas.module').then( m => m.NotasPageModule)
  },
  {
    path: 'notificaciones/:id/:id1',
    loadChildren: () => import('./paginas/notificaciones/notificaciones.module').then( m => m.NotificacionesPageModule)
  },
  {
    path: 'ues/:id/:id1',
    loadChildren: () => import('./paginas/ues/ues.module').then( m => m.UesPageModule)
  },
  {
    path: 'read/:id/:id1/:id2',
    loadChildren: () => import('./paginas/read/read.module').then( m => m.ReadPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
