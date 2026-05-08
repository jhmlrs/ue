import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Firestore, collection, collectionData, query, where } from '@angular/fire/firestore';
import { collectionGroup, doc, getDoc, getDocFromCache, getDocs, setDoc, updateDoc } from "firebase/firestore"; 
import { getFirestore } from "firebase/firestore";
@Injectable({
  providedIn: 'root',
})
export class FirebaseService {
  private firestore = inject(Firestore); // Inyectar Firestore
  //const app = initializeApp(firebaseConfig);


// Initialize Cloud Firestore and get a reference to the service
//const db = getFirestore(app);






  constructor() {}

  getItems(colName: string): Observable<any[]> {
    const colRef = collection(this.firestore, colName);
    return collectionData(colRef, { idField: 'id' });
  }

  getData(colection:any): Observable<any[]> {
    const aCollection = collection(this.firestore, colection); // Referencia
    return collectionData(aCollection); // Retorna Observable
  }
  getlog_inData(colection:any,dat: any,valor: any,dat1: any,valor1: any): Observable<any[]> {
    const itemsCollection = collection(this.firestore, colection);
    // Consulta: where(campo, '==', valor)

    const q = query(itemsCollection, where(dat, '==', valor), where(dat1, '==', valor1));
    return collectionData(q, { idField: 'id' });
  }
 
getSubcollectionData(coll: any,id: any,subcoll1: any,cod_sie: any,sub_sub_colldat: any,cursodat: any,sub_sub_sub_colldat: any): Observable<any[]> {
  // Referencia a la subcolección: colecciones/docId/subcoleccion
  const subColRef = collection(this.firestore, `${coll}/${id}/${subcoll1}/${cod_sie}/${sub_sub_colldat}/${cursodat}/${sub_sub_sub_colldat}`);
  // const q = query(subColRef, where(dat, '==', val), where(dat1, '==', val1));
  return collectionData(subColRef, { idField: 'id' });
}
  ///gestion/2026/ue/987854785/cursos/2do "c" secundaria/estudiantes

getEstudiantesCursoData(coll: any,id: any,subcoll1: any,cod_sie: any,sub_sub_curso_colldat: any,curso:any,sub_sub_sub_estu_colldat: any): Observable<any[]> {
  // Referencia a la subcolección: colecciones/docId/subcoleccion
  const subColRef = collection(this.firestore, `${coll}/${id}/${subcoll1}/${cod_sie}/${sub_sub_curso_colldat}/${curso}/${sub_sub_sub_estu_colldat}`);
  // const q = query(subColRef, where(dat, '==', val), where(dat1, '==', val1));
  return collectionData(subColRef, { idField: 'id' });
}

  buscar(colection:any,dat: string,valor:any): Observable<any[]> {
    const itemsCollection = collection(this.firestore, colection);
    // Consulta: where(campo, '==', valor)

    const q = query(itemsCollection, where(dat, '==', valor));
    return collectionData(q, { idField: 'id' });
  }
  
   
getSubcollectionData_fech(coll: any,id: any,subcoll: any,id1: any,subcoll1: any) {
  // Referencia a la subcolección: colecciones/docId/subcoleccion
  const subColRef = collection(this.firestore, `${coll}/${id}/${subcoll}/${id1}/${subcoll1}`);
  // const q = query(subColRef, where(dat, '==', val), where(dat1, '==', val1));
  return collectionData(subColRef, { idField: 'id' });
}




buscar_fech(colection:any,id:any,subcol:any,dat: string,valor:any): Observable<any[]> {
    const itemsCollection = collection(this.firestore, `${colection}/${id}/${subcol}`);
    // Consulta: where(campo, '==', valor)

    const q = query(itemsCollection, where(dat, '==', valor));
    return collectionData(q, { idField: 'id' });
  }


async addUser(userId: string, data: any) {
  // Create a reference to the document path
  const userDocRef = doc(this.firestore, `users/${userId}`)
  setDoc(doc(userDocRef, `path`), data)
  .then(() => {
    return  true
   })
   .catch((error) => {
    console.log(`error ${error}`)});

}

async updateItem(coll: any,id: any,subcoll: any,cod_sie: any,sub_sub_colldat: any,cursodat: any,sub_sub_sub_colldat: any,id_estu: any,da:any,notas:any) { 
    const subColRef = doc(this.firestore, `${coll}/${id}/${subcoll}/${cod_sie}/${sub_sub_colldat}/${cursodat}/${sub_sub_sub_colldat}/${id_estu}`);
    //const q = query(subColRef, where('materia', '==', materia));
   updateDoc(subColRef, {
    [`${da}`]: notas
  });
}

async guardarDatos(coleccion: string, idDoc: string, datos: any) {
    // 1. Crear la referencia al documento específico
    const documentoRef = doc(this.firestore, `${coleccion}/${idDoc}`);

    // 2. Guardar o sobrescribir los datos
    try {
      await setDoc(documentoRef, 
    datos
  );
      console.log('Documento guardado con éxito');
    } catch (error) {
      console.error('Error al guardar:', error);
    }
  }
  
  async guardarDatos1(coleccion: string, idDoc: string,subColl: string, subidDoc: string, datos: any) {
    // 1. Crear la referencia al documento específico
    const documentoRef = doc(this.firestore, `${coleccion}/${idDoc}/${subColl}/${subidDoc}`);

    // 2. Guardar o sobrescribir los datos
    try {
      await setDoc(documentoRef, 
    datos
  );
      return true;
    } catch (error) {
      console.error('Error al guardar:', error);
      return false;
    }
  }
  async guardarDatos2(coleccion: string, idDoc: string,subColl: string, subidDoc: string,subsubColl: string, subsubidDoc: string, datos: any) {
    // 1. Crear la referencia al documento específico
    const documentoRef = doc(this.firestore, `${coleccion}/${idDoc}/${subColl}/${subidDoc}/${subsubColl}/${subsubidDoc}`);

    // 2. Guardar o sobrescribir los datos
    try {
      await setDoc(documentoRef, 
    datos
  );
      return true;
    } catch (error) {
      console.error('Error al guardar:', error);
      return false;
    }
  }

  async guardarestudiantes_notas(coleccion: string, idDoc: string,subColl: string, subidDoc: string,subsubColl: string, subsubidDoc: string, subsubsubColl: string, subsubsubidColl: string, datos: any) {
    // 1. Crear la referencia al documento específico
    const documentoRef = doc(this.firestore, `${coleccion}/${idDoc}/${subColl}/${subidDoc}/${subsubColl}/${subsubidDoc}/${subsubsubColl}/${subsubsubidColl}`);

    // 2. Guardar o sobrescribir los datos
    try {
      await setDoc(documentoRef, 
    datos
  );
      return true;
    } catch (error) {
      console.error('Error al guardar:', error);
      return false;
    }
  }
  

}
