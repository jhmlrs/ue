import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { initializeAppCheck, ReCaptchaEnterpriseProvider, provideAppCheck } from '@angular/fire/app-check';
import { getFirestore, initializeFirestore, persistentLocalCache, provideFirestore } from '@angular/fire/firestore';
import { getMessaging, provideMessaging } from '@angular/fire/messaging';
import { getStorage, provideStorage } from '@angular/fire/storage';

var firebaseConfig={
apiKey: "AIzaSyCri3V9eQYRvg43BAEFhhUDfa8FAEdiFNg",
  authDomain: "unidades-educativas-ab1ff.firebaseapp.com",
  projectId: "unidades-educativas-ab1ff",
  storageBucket: "unidades-educativas-ab1ff.firebasestorage.app",
  messagingSenderId: "811338984047",
  appId: "1:811338984047:web:0f7ee8530f55e586e6fb9a",
  measurementId: "G-0BP64G9STJ"
}
@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, IonicModule.forRoot({innerHTMLTemplatesEnabled:true}), AppRoutingModule],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy }, 
    provideFirebaseApp(() => initializeApp( firebaseConfig
    )), provideAuth(() => getAuth()), provideFirestore(() => {
      // ESTA ES LA FORMA CORRECTA Y ACTUAL
      const firestore = initializeFirestore(initializeApp(firebaseConfig), {
        localCache: persistentLocalCache()
      });
      return firestore;
    
}), provideMessaging(() => getMessaging()), provideStorage(() => getStorage())],
  bootstrap: [AppComponent],
})
export class AppModule {}
