// Datos del Padrón de Empresas Guerrerenses.
// Para agregar una empresa, copia un bloque entre llaves y pega sus datos.
// Deja telefono/correo en null si no se cuenta con el dato.
// "imagen": ruta de la foto (ej. img/empresas/01.jpg).
//           Si no hay foto, pon "img/placeholder-empresa.svg" (imagen genérica de ejemplo)
//           o deja null y se mostrarán las iniciales.
// Redes sociales (opcional): "facebook", "instagram" y/o "x" con la URL completa.
//           Si no hay red social, deja el campo en null o no lo incluyas.

var EMPRESAS = [
  {
    "id": 1,
    "nombre": "CIB/2565 ACAPULCO CORDILLERA",
    "sector": "AGROINDUSTRIAL",
    "actividad": "CONSTRUCCIÓN DE INMUEBLES COMERCIALES, INSTITUCIONALES Y DE SERVICIOS",
    "producto": "CONSTRUCCIÓN",
    "region": "ACAPULCO",
    "municipio": "ACAPULCO DE JUÁREZ",
    "localidad": "ACAPULCO",
    "imagen": "img/empresas/ejemplo.jpg",
    "telefono": "7441751702",
    "correo": "ac@questro.com"
  },
  {
    "id": 2,
    "nombre": "GERARDO ALARCÓN BARRERA",
    "sector": "SERVICIOS",
    "actividad": "ALQUILER DE INSTRUMENTOS MUSICALES",
    "producto": "RENTA DE MOBILIARIO",
    "region": "CENTRO",
    "municipio": "CHILPANCINGO DE LOS BRAVO",
    "localidad": "CHILPANCINGO",
    "imagen": "img/empresas/03.jpg",
    "telefono": "7471105668",
    "correo": "alanconbg@gmail.com"
  },
  {
    "id": 3,
    "nombre": "INVERNADERO TIERRA MAZATLECA, S.C. DE R.L. DE C.V.",
    "sector": "AGROINDUSTRIAL",
    "actividad": "FABRICACIÓN O ENVASADO DE BEBIDAS DESTILADAS DE AGAVE",
    "producto": "MEZCAL",
    "region": "CENTRO",
    "municipio": "CHILPANCINGO DE LOS BRAVO",
    "localidad": "CHILPANCINGO",
    "imagen": "img/empresas/01.jpg",
    "telefono": null,
    "correo": null
  },
  {
    "id": 4,
    "nombre": "MA. GUADALUPE GARCÍA DIMAS",
    "sector": "SERVICIOS",
    "actividad": "IMPRESIÓN DE FORMAS CONTINUAS Y OTROS IMPRESOS",
    "producto": "IMPRENTA",
    "region": "CENTRO",
    "municipio": "CHILPANCINGO DE LOS BRAVO",
    "localidad": "CHILPANCINGO",
    "imagen": "img/empresas/05.jpg",
    "telefono": "7474913387",
    "correo": null
  },
  {
    "id": 5,
    "nombre": "ROBERTO CARLOS ARZATE ALARCÓN",
    "sector": "SERVICIOS",
    "actividad": "SERVICIOS DE CONSULTORÍA EN ADMINISTRACIÓN",
    "producto": "CONSULTORÍA",
    "region": "CENTRO",
    "municipio": "CHILPANCINGO DE LOS BRAVO",
    "localidad": "CHILPANCINGO",
    "imagen": "img/empresas/06.jpg",
    "telefono": "74774595338",
    "correo": null
  },
  {
    "id": 6,
    "nombre": "VÍCTOR DANIEL ARZATE ALARCÓN",
    "sector": "SERVICIOS",
    "actividad": "SERVICIOS DE CONTABILIDAD Y AUDITORÍA",
    "producto": "DESPACHO CONTABLE",
    "region": "CENTRO",
    "municipio": "CHILPANCINGO DE LOS BRAVO",
    "localidad": "CHILPANCINGO",
    "imagen": "img/empresas/07.jpg",
    "telefono": "7471013934",
    "correo": "dany_1821@hotmail.com"
  },
  {
    "id": 7,
    "nombre": "KARENT ALARCÓN CORDERO",
    "sector": "COMERCIAL",
    "actividad": "COMERCIO AL POR MENOR DE BISUTERÍA Y ACCESORIOS DE VESTIR",
    "producto": "BISUTERÍA",
    "region": "CENTRO",
    "municipio": "CHILPANCINGO DE LOS BRAVO",
    "localidad": "CHILPANCINGO",
    "imagen": "img/empresas/08.jpg",
    "telefono": "7471614156",
    "correo": "tazzt@hotmail.com"
  },
  {
    "id": 8,
    "nombre": "FERNANDO DANIEL SANCHEZ",
    "sector": "INDUSTRIAL",
    "actividad": "CONFECCIÓN EN SERIE DE UNIFORMES Y ROPA DE TRABAJO",
    "producto": "CONFECCIÓN DE ROPA",
    "region": "CENTRO",
    "municipio": "CHILPANCINGO DE LOS BRAVO",
    "localidad": "CHILPANCINGO",
    "imagen": "img/empresas/09.jpg",
    "telefono": "7471859270",
    "correo": "contadordaniel87@gmail.com"
  },
  {
    "id": 9,
    "nombre": "ORESTE HERMINIO CHAVEZ ROMAN",
    "sector": "AGROINDUSTRIAL",
    "actividad": "PRODUCCIÓN, FABRICACIÓN O ENVASADO DE BEBIDAS DESTILADAS DE AGAVE",
    "producto": "MEZCAL",
    "region": "NORTE",
    "municipio": "TEPECOACUILCO DE TRUJANO",
    "localidad": "TEPECOACUILCO",
    "imagen": "img/empresas/04.jpg",
    "telefono": null,
    "correo": null
  },
  {
    "id": 10,
    "nombre": "JOSE RICARDO MANZANAREZ BARRERA",
    "sector": "AGROINDUSTRIAL",
    "actividad": "COMERCIO AL POR MENOR DE BEBIDAS DESTILADAS DE AGAVE",
    "producto": "MEZCAL",
    "region": "CENTRO",
    "municipio": "CHILPANCINGO DE LOS BRAVO",
    "localidad": "CHILPANCINGO",
    "imagen": "img/empresas/10.jpg",
    "telefono": "7472742795",
    "correo": "atencion.brego@gmail.com"
  },
  {
    "id": 11,
    "nombre": "MARIA ELENA RAMIREZ GUTIERREZ",
    "sector": "ARTESANAL",
    "actividad": "ELABORACIÓN DE BORDADOS Y TEXTILES TRADICIONALES",
    "producto": "BORDADOS TRADICIONALES",
    "region": "COSTA CHICA",
    "municipio": "HUAJUAPAN DE LEÓN",
    "localidad": "HUAJUAPAN",
    "imagen": "img/placeholder-empresa.svg",
    "telefono": null,
    "correo": null
  }
];