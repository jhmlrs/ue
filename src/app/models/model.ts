

export var fe= {
  date: String,
  textColor: String,
  backgroundColor: String,
  border: String,
}
export var ue= {
  cod_sie: String,
  ue: String,
  direccion: String,
}
export var cu= {
  curso: String,
  materias: Array,
  asesores: Array,
}
export var estu= {
  nombre: String,
  ci: String,
  rude: String,
  tutor: String,
  ci_tutor: String,
  celular_tutor: String,
  observaciones: String,
  notas: Array,
}
export var estu_trimestral= {
  nombre: String,
  ci: String,
  rude: String,
  tutor: String,
  ci_tutor: String,
  celular_tutor: String,
  observaciones: String,
  nota_primer_trimestre: Array,
  nota_segundo_trimestre: Array,
  nota_tercer_trimestre: Array,
  nota_final: Array,
}

export var prof= {
  nombre: String,
  ci: String,
  pass: String,
  user: String,
  fun: String,
  celular: String,
  hijos: Array,
  ues: Array,
}
export const state = {
    pro:Array<any>
};