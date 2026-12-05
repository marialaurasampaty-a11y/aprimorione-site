/* Precio Rentable Express · Contenido de la app
   Todo el texto vive aquí, separado del código. */
window.PRE = {
  producto: "Precio Rentable Express",
  version: "1.0",

  monedas: [
    { s: "US$", n: "Dólar (US$)" }, { s: "$", n: "Peso ($)" }, { s: "€", n: "Euro (€)" },
    { s: "S/", n: "Sol (S/)" }, { s: "Q", n: "Quetzal (Q)" }, { s: "₡", n: "Colón (₡)" },
    { s: "Bs.", n: "Bolívar / Boliviano (Bs.)" }, { s: "Gs.", n: "Guaraní (Gs.)" }, { s: "R$", n: "Real (R$)" }
  ],

  /* Ruta de inicio: el orden recomendado para el primer uso */
  ruta: [
    { item: 6, t: "Revisa tus costos invisibles", d: "Marca los gastos que tienes y no estabas contando." },
    { item: 2, t: "Pásalos a tu precio", d: "El Detector los divide por unidad." },
    { item: 1, t: "Calcula tu precio rentable", d: "Tu precio exacto y el redondeado para publicar." },
    { item: 3, t: "Compara con lo que cobras hoy", d: "Verde, amarillo o rojo: mira dónde estás." },
    { item: 5, t: "Conoce tu precio mínimo", d: "Tu piso para promociones y mayoreo." },
    { item: 4, t: "Simula tus descuentos", d: "Cuánto puedes ceder sin perder dinero." },
    { item: 8, t: "Define tu meta del mes", d: "Cuántas ventas necesitas por día." },
    { item: 7, t: "Prepara tus respuestas", d: "Para cuando te digan “está muy caro”." }
  ],

  /* Los 8 ítems: 5 herramientas + 3 bonos. El número es el del enlace #item-N */
  items: [
    {
      n: 1, id: "calculadora", tipo: "herramienta", tool: "calculadora",
      titulo: "Calculadora de Precio Rentable",
      corto: "Calculadora",
      img: "img/01-calculadora.jpg",
      tiempo: "5 min",
      resumen: [
        "Pones tus costos, tu tiempo y las comisiones.",
        "Eliges cuánto quieres ganar con un toque.",
        "Recibes el precio exacto y uno redondeado, listo para publicar."
      ],
      guia: [
        { t: "h", x: "Cómo llenarla" },
        { t: "pasos", items: [
          "<b>Materiales por unidad.</b> Si compras por paquete, divide: un kilo de harina a 2,40 que rinde 8 tortas son 0,30 por torta.",
          "<b>Empaque y etiquetas.</b> Caja, bolsa, sticker, tarjeta, cinta. Todo lo que sale con el producto.",
          "<b>Tu tiempo.</b> Los minutos que te lleva hacer una unidad y el valor de tu hora. Tu trabajo es un costo, no un regalo.",
          "<b>Comisiones e impuestos sobre la venta.</b> El porcentaje que te descuenta la plataforma, el medio de pago o el impuesto que se cobra sobre cada venta.",
          "<b>Costos invisibles.</b> Llegan solos desde el Detector. Si aún no lo usaste, este valor queda en cero y tu precio sale más bajo de lo real.",
          "<b>Cuánto quieres ganar.</b> Elige el margen y compara."
        ]},
        { t: "tip", titulo: "¿Cómo elijo el valor de mi hora?", x: "Divide cuánto quieres ganarte como sueldo al mes entre las horas que trabajas en producción. Si quieres ganar 600 y produces 100 horas al mes, tu hora vale 6. Ese sueldo es aparte de la ganancia del negocio." },
        { t: "h", x: "Margen no es “costo por 1,4”" },
        { t: "p", x: "Un margen de 40% significa que, de cada 100 que cobras, 40 quedan como ganancia después de pagar costos y comisiones. Por eso la app divide en lugar de multiplicar." },
        { t: "ejemplo", titulo: "La trampa de multiplicar", x: "Costo 9,20 y comisión de 8%. Si multiplicas 9,20 × 1,4 cobras 12,88 y te quedan solo 2,65 por venta (21%, no 40%). Con la fórmula de la app el precio es 17,69 y la ganancia real sí es 40% del precio." },
        { t: "tabla", cab: ["Margen", "Punto de partida para…"], filas: [
          ["20%", "Reventa y productos de mucho volumen y poca elaboración."],
          ["30%", "Productos con mucha competencia directa y precios conocidos."],
          ["40%", "Productos hechos a mano o personalizados."],
          ["50%", "Regalos premium, pedidos urgentes o ediciones limitadas."]
        ], nota: "Son referencias para empezar, no reglas. Tu mercado y tu marca deciden el margen final." },
        { t: "h", x: "Ejemplo completo" },
        { t: "ejemplo", titulo: "Vela de soja de 200 g", x: "Materiales 3,10 · empaque 0,90 · 15 min de trabajo a 6 la hora (1,50) · costos invisibles 0,60. Costo por unidad: 6,10. Comisión 5% y margen 40%: precio exacto 11,09, precio para publicar 11,90 y ganancia real de 5,21 por vela." },
        { t: "alerta", x: "El precio redondeado siempre queda igual o por encima del exacto: termina en ,90 para que se vea cuidado y nunca te quite ganancia." }
      ]
    },
    {
      n: 2, id: "detector", tipo: "herramienta", tool: "detector",
      titulo: "Detector de Costos Invisibles",
      corto: "Costos invisibles",
      img: "img/02-detector.jpg",
      tiempo: "6 min",
      resumen: [
        "Luz, internet, publicidad, material que se pierde.",
        "Escribes cada gasto por mes o por unidad.",
        "La app lo divide y lo suma a tu precio."
      ],
      guia: [
        { t: "h", x: "Por mes o por unidad" },
        { t: "pasos", items: [
          "<b>Gasto por mes:</b> lo pagas igual vendas 10 o 100 (internet, publicidad, la parte del alquiler). La app lo divide entre las unidades que produces al mes.",
          "<b>Gasto por unidad:</b> aparece en cada producto que vendes (el envío que absorbes, la merma de cada pieza).",
          "<b>Unidades al mes:</b> cuántas unidades produces en un mes normal, sumando todos tus productos."
        ]},
        { t: "ejemplo", titulo: "Así se reparte", x: "Luz extra del horno 18 + parte del internet 10 + publicidad 40 + insumos pequeños 12 = 80 al mes. Si produces 120 unidades al mes, cada una carga 0,67 de costos invisibles. Parece poco, pero en 120 ventas son 80 que antes salían de tu bolsillo." },
        { t: "tip", titulo: "Empieza por el checklist", x: "El Bono #1 tiene 20 gastos que casi nadie cuenta. Cada uno que marques se puede añadir aquí con un toque." },
        { t: "alerta", x: "No cuentes dos veces lo mismo. Si el empaque ya está en la calculadora, no lo pongas otra vez aquí." },
        { t: "tip", titulo: "Si vendes poco este mes", x: "Usa un mes normal, no el mejor ni el peor. Si divides entre muy pocas unidades, cada producto carga demasiado y el precio se dispara." }
      ]
    },
    {
      n: 3, id: "ganancia", tipo: "herramienta", tool: "ganancia",
      titulo: "Calculadora de Ganancia Real",
      corto: "Ganancia real",
      img: "img/03-ganancia.jpg",
      tiempo: "2 min",
      resumen: [
        "Escribe el precio al que vendes hoy.",
        "Descubre cuánto queda para ti de verdad.",
        "Verde, amarillo o rojo: sabes al instante si tu precio está sano."
      ],
      guia: [
        { t: "h", x: "Qué significa cada color" },
        { t: "tabla", cab: ["Color", "Qué pasa", "Qué hacer"], filas: [
          ["Verde", "Cubres todo y ganas tu margen o más.", "Mantén el precio y revísalo cuando suban los materiales."],
          ["Amarillo", "Ganas, pero menos de lo que quieres.", "Sube poco a poco o mejora la presentación para justificarlo."],
          ["Rojo", "Cada venta te cuesta dinero.", "Sube el precio ya o deja de vender ese producto así."]
        ]},
        { t: "p", x: "Ganancia real = precio − comisiones − costo por unidad. Es lo que te queda después de pagar todo, incluido tu tiempo." },
        { t: "ejemplo", titulo: "La vela que se vendía a 9,00", x: "Con un costo de 6,10 y 5% de comisión, venderla a 9,00 deja 2,45 por vela: 27% del precio. Está en amarillo. Cobrando 11,90 ganaría 2,76 más en cada una; en 100 velas son 276." },
        { t: "tip", titulo: "Subir sin miedo", x: "Si tu precio está en amarillo, no hace falta un salto grande. Subir en dos pasos, con un mes entre uno y otro, suele pasar desapercibido para tus clientas fieles. El Bono #2 tiene mensajes para avisar el aumento." }
      ]
    },
    {
      n: 4, id: "simulador", tipo: "herramienta", tool: "simulador",
      titulo: "Simulador de Precios y Descuentos",
      corto: "Simulador",
      img: "img/04-simulador.jpg",
      tiempo: "3 min",
      resumen: [
        "Mueve la barra y mira qué pasa con tu ganancia.",
        "Ves tu descuento máximo antes de decir que sí.",
        "Y cuántas ventas más necesitas para compensarlo."
      ],
      guia: [
        { t: "h", x: "Un 20% de descuento no es un 20% menos de ganancia" },
        { t: "p", x: "El descuento sale entero de tu ganancia, porque tus costos no bajan. Por eso un descuento pequeño en el precio es un golpe grande en lo que te queda." },
        { t: "ejemplo", titulo: "La vela de 11,90 con 20% de descuento", x: "Pasa a costar 9,52 y la ganancia baja de 5,21 a 2,94. El descuento se llevó el 43% de tu ganancia. Para ganar lo mismo que antes necesitas vender 1,8 veces más." },
        { t: "tabla", cab: ["Estado", "Cuándo aparece"], filas: [
          ["OK", "Ganas al menos la mitad de tu ganancia normal."],
          ["Riesgo", "Sigues ganando, pero menos de la mitad. Úsalo solo con una razón clara."],
          ["Pérdida", "El precio con descuento no cubre tus costos. Cada venta te hace perder."]
        ]},
        { t: "tip", titulo: "Descuento siempre a cambio de algo", x: "Más unidades, pago por adelantado, retiro en tu taller, una reseña con foto. Así el descuento tiene sentido y no se vuelve costumbre." }
      ]
    },
    {
      n: 5, id: "minimo", tipo: "herramienta", tool: "minimo",
      titulo: "Calculadora de Precio Mínimo",
      corto: "Precio mínimo",
      img: "img/05-minimo.jpg",
      tiempo: "2 min",
      resumen: [
        "El límite por debajo del cual pierdes dinero.",
        "Cubre costos y comisiones, sin ganancia.",
        "Ideal para promociones, liquidaciones y ventas al por mayor."
      ],
      guia: [
        { t: "p", x: "Precio mínimo = costo por unidad ÷ (1 − comisión). Vender a ese precio te deja exactamente en cero: recuperas lo que gastaste, pero no ganas nada." },
        { t: "h", x: "Cuándo usarlo" },
        { t: "pasos", items: [
          "<b>Liquidar stock</b> que está por vencer o pasó de temporada.",
          "<b>Responder una contraoferta</b>: si la cifra que te proponen queda por debajo, la respuesta es no.",
          "<b>Armar precios por mayor</b> con un piso claro."
        ]},
        { t: "alerta", x: "El precio mínimo nunca es tu precio de todos los días. Es un piso de emergencia, no una estrategia." },
        { t: "tip", titulo: "Mayoreo prudente", x: "La app te muestra también el precio con la mitad de tu margen. Es un punto de partida razonable para pedidos grandes: sigues ganando y el cliente siente la diferencia." },
        { t: "ejemplo", titulo: "La vela de soja", x: "Costo 6,10 y comisión 5%: precio mínimo 6,42. Por debajo de 6,42, cada vela vendida te cuesta dinero." }
      ]
    },
    {
      n: 6, id: "checklist", tipo: "bono", bono: 1, tool: "checklist",
      titulo: "Checklist de los Costos Invisibles",
      corto: "Checklist",
      img: "img/06-checklist.jpg",
      tiempo: "6 min",
      resumen: [
        "Lo que no anotas igual sale de tu bolsillo.",
        "Revisa estos 20 gastos antes de poner cualquier precio.",
        "Los que marques pasan a tu precio con un toque."
      ],
      guia: [
        { t: "tip", titulo: "Cómo usarlo", x: "Marca los gastos que tienes en tu negocio. Los mensuales y por unidad tienen el botón “Añadir al Detector”; los porcentajes van al campo de comisiones de la Calculadora. Tu avance queda guardado." }
      ]
    },
    {
      n: 7, id: "respuestas", tipo: "bono", bono: 2, tool: "respuestas",
      titulo: "Manual de Respuestas para Clientes que Piden Descuentos",
      corto: "Respuestas",
      img: "img/07-respuestas.jpg",
      tiempo: "3 min por situación",
      resumen: [
        "“Está muy caro”, “en otro lugar cuesta menos”, “¿me haces un descuento?”.",
        "8 situaciones con 3 respuestas cada una.",
        "Se completan con tu producto y tu precio, listas para copiar y pegar."
      ],
      guia: [
        { t: "tip", titulo: "Cómo usarlo", x: "Elige la situación, el producto y el tono. Completa los datos que falten y toca Copiar. Guarda tus favoritas con la estrella." },
        { t: "alerta", x: "Ajusta cada mensaje a tu forma de hablar. Una respuesta que suena a ti vende más que una perfecta que suena a guion." }
      ]
    },
    {
      n: 8, id: "meta", tipo: "bono", bono: 3, tool: "meta",
      titulo: "Calculadora de Meta de Ventas Mensual",
      corto: "Meta de ventas",
      img: "img/08-meta.jpg",
      tiempo: "3 min",
      resumen: [
        "Escribe cuánto quieres ganar al mes.",
        "Descubre cuántas unidades vender por mes, semana y día.",
        "Metas reales, hechas con tu ganancia por venta."
      ],
      guia: [
        { t: "p", x: "Unidades al mes = (ganancia que quieres + gastos fijos que todavía no están en tu precio) ÷ ganancia real por venta." },
        { t: "alerta", x: "Si ya pusiste tus gastos mensuales en el Detector, deja el campo de gastos fijos en cero. Si no, los contarías dos veces." },
        { t: "ejemplo", titulo: "Meta de 400 con la vela de 11,90", x: "Cada vela deja 5,21. Para ganar 400 al mes necesitas 77 velas: unas 18 por semana o 4 por día si trabajas 22 días." },
        { t: "tip", titulo: "Si la meta se ve imposible", x: "Tienes tres palancas: subir el precio, bajar costos o vender un producto con más ganancia. Prueba cada una aquí antes de decidir." }
      ]
    }
  ],

  /* Bono #1 · 20 gastos en 4 categorías.
     tipo: "mes" = gasto mensual, "unidad" = por unidad, "pct" = porcentaje sobre la venta */
  checklist: [
    { cat: "Producción", d: "Lo que se gasta al fabricar y no aparece en la receta.", items: [
      { id: "c1", t: "Merma y material que se pierde", d: "Pruebas, cortes, piezas que salen mal. Calcula qué parte del material terminas tirando.", tipo: "unidad" },
      { id: "c2", t: "Insumos pequeños", d: "Hilo, pegamento, cinta, guantes, papel manteca. Lo que compras del mes, dividido entre las unidades.", tipo: "mes" },
      { id: "c3", t: "Gas o luz de tus equipos", d: "Horno, máquina de coser, plancha, impresora. La diferencia en tu factura en los meses de producción.", tipo: "mes" },
      { id: "c4", t: "Desgaste de herramientas", d: "Moldes, tijeras, máquinas. Su precio dividido entre los meses que duran.", tipo: "mes" },
      { id: "c5", t: "Agua y limpieza del espacio de trabajo", d: "Productos de limpieza, agua extra, paños y bolsas de basura.", tipo: "mes" }
    ]},
    { cat: "Venta y cobro", d: "Lo que se queda en el camino entre la clienta y tu cuenta.", items: [
      { id: "c6", t: "Comisión de la plataforma o marketplace", d: "El porcentaje que cobra la tienda online, la app de pedidos o el marketplace.", tipo: "pct" },
      { id: "c7", t: "Comisión del medio de pago", d: "Tarjeta, link de pago, terminal POS. Suele ser un porcentaje y a veces un fijo por venta.", tipo: "pct" },
      { id: "c8", t: "Envío que absorbes", d: "El “envío gratis” o la parte del delivery que pagas tú.", tipo: "unidad" },
      { id: "c9", t: "Muestras, regalos y degustaciones", d: "Lo que regalas para que te conozcan o para agradecer.", tipo: "mes" },
      { id: "c10", t: "Cambios, devoluciones y daños", d: "Productos que se rompen en el envío o que repones sin cobrar.", tipo: "mes" }
    ]},
    { cat: "Promoción", d: "Lo que pagas para que te vean.", items: [
      { id: "c11", t: "Publicidad pagada", d: "Anuncios en Instagram, Facebook o TikTok, y publicaciones promocionadas.", tipo: "mes" },
      { id: "c12", t: "Fotos y contenido", d: "Fondos, luz, accesorios para fotos o la sesión con una fotógrafa.", tipo: "mes" },
      { id: "c13", t: "Plan de celular e internet", d: "Solo la parte que usas para el negocio. Si es la mitad, cuenta la mitad.", tipo: "mes" },
      { id: "c14", t: "Apps y suscripciones", d: "Diseño, catálogo, dominio, tienda online, editor de fotos.", tipo: "mes" },
      { id: "c15", t: "Ferias y eventos", d: "Stand, transporte, decoración y lo que gastas el día de la feria.", tipo: "mes" }
    ]},
    { cat: "Tu negocio y tú", d: "Lo que sostiene el negocio aunque no se vea en el producto.", items: [
      { id: "c16", t: "Transporte", d: "Viajes para comprar insumos y entregar pedidos.", tipo: "mes" },
      { id: "c17", t: "Alquiler o la parte de tu casa que usas", d: "Si trabajas en un cuarto de tu casa, cuenta una parte proporcional del alquiler y los servicios.", tipo: "mes" },
      { id: "c18", t: "Impuestos fijos, permisos y contador", d: "Lo que pagas cada mes o cada año para estar en regla. Si es anual, divídelo entre 12.", tipo: "mes" },
      { id: "c19", t: "Horas que no son producción", d: "Responder mensajes, comprar, publicar. Horas al mes por el valor de tu hora.", tipo: "mes" },
      { id: "c20", t: "Fondo para imprevistos y reposición", d: "Un ahorro mensual para cuando se rompa la máquina o suba un material.", tipo: "mes" }
    ]}
  ],

  /* Bono #2 · 8 situaciones × 3 respuestas.
     {campos} se completan con tus datos. "evaluar" muestra el chequeo de descuento. */
  campos: {
    nombre: "Nombre de la clienta o el cliente", producto: "Producto", precio: "Tu precio",
    alternativa: "Opción alternativa", precio_alternativo: "Precio de la alternativa",
    cantidad: "Cantidad mínima", precio_descuento: "Precio con descuento",
    precio_nuevo: "Precio nuevo", precio_cliente: "Precio que te proponen", fecha: "Fecha",
    beneficio_1: "Beneficio 1", beneficio_2: "Beneficio 2", beneficio_3: "Beneficio 3",
    diferencial: "Lo que te hace diferente", incluye: "Qué incluye", extra: "Lo que otros no incluyen",
    cupos: "Lugares disponibles", diferencia: "Qué cambia", condicion: "Condición",
    cantidad_2: "Cantidad para precio por mayor", adelanto: "Adelanto (%)", variable: "De qué depende el precio",
    zona: "Zona de envío", precio_envio: "Precio del envío"
  },
  respuestas: [
    {
      id: "r1", cliente: "¿Me haces un descuento?", evaluar: true,
      contexto: "Un descuento no es un favor: sale de tu ganancia. Antes de responder, mira cuánto puedes ceder sin perder.",
      antes: "Abre el chequeo de abajo con este producto. Si el descuento te deja en Riesgo o Pérdida, usa la respuesta 1 o 2. Si queda en OK, puedes usar la 3, siempre a cambio de algo.",
      opciones: [
        { tono: "Amable, mantengo el precio", x: "¡Hola, {nombre}! Gracias por tenerme en cuenta. {producto} cuesta {precio} porque cada pieza la preparo a mano, con materiales que elijo uno por uno. Prefiero mantener ese precio para no bajar la calidad de lo que recibes. Si quieres, te lo aparto hoy y coordinamos la entrega." },
        { tono: "Con alternativa", x: "Entiendo que quieras cuidar tu presupuesto. {producto} se mantiene en {precio}, pero tengo una opción para ti: {alternativa} queda en {precio_alternativo}. ¿Cuál prefieres?" },
        { tono: "Con condición", x: "¡Claro, podemos ver algo! Si llevas {cantidad} unidades o pagas por adelantado, te dejo cada una en {precio_descuento}. Así quedamos bien las dos partes. ¿Te lo anoto?" }
      ],
      evita: "Pedir perdón por tu precio (“sé que es caro, pero…”), explicar tus costos en detalle y ofrecer un descuento antes de que te digan una cifra."
    },
    {
      id: "r2", cliente: "Está muy caro.",
      contexto: "Casi nunca significa “no”. Suele querer decir “no entiendo por qué vale eso” o “ahora no me alcanza”. Tu trabajo es descubrir cuál de las dos.",
      antes: "Ten a mano tres cosas concretas que recibe la clienta: material, terminación, tiempo de entrega, presentación.",
      opciones: [
        { tono: "Muestro el valor", x: "Te entiendo, {nombre}. Te cuento lo que incluye: {beneficio_1}, {beneficio_2} y {beneficio_3}. Por eso cuesta {precio}. ¿Quieres que te muestre fotos de pedidos anteriores para que veas la terminación?" },
        { tono: "Pregunto primero", x: "¡Gracias por decírmelo con confianza! ¿Lo ves caro comparado con algo en particular, o es que este mes no entra en tu presupuesto? Así te recomiendo la mejor opción." },
        { tono: "Ofrezco algo más simple", x: "Si buscas algo más accesible, tengo {alternativa} por {precio_alternativo}. Mantiene la misma calidad; solo cambia {diferencia}. ¿Te muestro?" }
      ],
      evita: "Bajar el precio en el primer mensaje. Si lo bajas sin que pase nada, le enseñas a la clienta que tu precio anterior no era real."
    },
    {
      id: "r3", cliente: "En otro lugar cuesta menos.",
      contexto: "Comparar es normal. No tienes que ser la más barata: tienes que dejar claro qué recibe contigo.",
      antes: "No hables mal de la competencia. Habla de lo tuyo.",
      opciones: [
        { tono: "Seguro y tranquilo", x: "Puede ser, y está muy bien que compares. Lo mío cuesta {precio} porque {diferencial}. No busco ser la más barata, sino que lo que recibes llegue perfecto y a tiempo. Si decides llevarlo conmigo, aquí estoy." },
        { tono: "Comparar igual con igual", x: "¡Qué bueno que estés comparando! Para que sea justo: el mío incluye {incluye}. ¿El otro también lo trae? A veces el precio parece menor porque no incluye {extra}." },
        { tono: "Cierro con agenda", x: "Te agradezco que me lo cuentes. No puedo igualar ese precio sin bajar la calidad, y eso no te lo quiero hacer. Si te interesa, te guardo un lugar en mi agenda para el {fecha}." }
      ],
      evita: "Igualar el precio de otra persona sin mirar tus números. Sus costos no son los tuyos."
    },
    {
      id: "r4", cliente: "Lo pienso y te aviso.",
      contexto: "A veces es una duda que no te dijeron. A veces es un “no” educado. Una buena respuesta despeja la duda sin presionar.",
      antes: "La respuesta 3 es para enviar dos días después si no te escribió.",
      opciones: [
        { tono: "Con fecha", x: "¡Claro! Tómate tu tiempo. Solo te cuento que esta semana tengo {cupos} lugares para entregas. Si te decides antes del {fecha}, te lo aseguro." },
        { tono: "Abro la duda", x: "Perfecto, {nombre}. ¿Hay algo que te pueda aclarar ahora? A veces es el tamaño, la fecha o la forma de pago, y eso lo resolvemos rápido." },
        { tono: "Seguimiento", x: "¡Hola, {nombre}! Te escribo por {producto}, que te había gustado. ¿Pudiste pensarlo? Si quieres, te lo aparto con un adelanto y coordinamos el resto después." }
      ],
      evita: "Escribir todos los días. Un seguimiento es atención; tres son presión."
    },
    {
      id: "r5", cliente: "¿Y si llevo varios?", evaluar: true,
      contexto: "Un pedido grande es una gran noticia, siempre que el precio por mayor no te deje trabajando gratis.",
      antes: "Mira tu precio mínimo y el de mayoreo en el chequeo. El descuento por volumen debe salir de lo que ahorras (menos envíos, compra de material en cantidad), no de toda tu ganancia.",
      opciones: [
        { tono: "Precio por cantidad", x: "¡Me encanta! A partir de {cantidad} unidades, cada {producto} queda en {precio_descuento} en lugar de {precio}. ¿Cuántas necesitas y para qué fecha?" },
        { tono: "Tabla escalonada", x: "Te dejo mis precios por cantidad: de 1 a {cantidad} unidades, {precio} cada una. Desde {cantidad_2} unidades, {precio_descuento} cada una. Así eliges lo que más te conviene." },
        { tono: "Con adelanto", x: "Para pedidos grandes trabajo con un adelanto del {adelanto}% para comprar los materiales. Con eso te aseguro el precio de {precio_descuento} por unidad y la fecha de entrega." }
      ],
      evita: "Aceptar un pedido grande sin calcular si tienes tiempo para hacerlo. Un pedido que no cumples cuesta más que el que no aceptas."
    },
    {
      id: "r6", cliente: "¿Por qué subiste el precio?",
      contexto: "Subir el precio es parte de tener un negocio sano. Avisar con tiempo y con seguridad evita casi todos los reclamos.",
      antes: "La respuesta 1 es para avisar antes del aumento. Las otras dos, para cuando ya preguntan.",
      opciones: [
        { tono: "Aviso con tiempo", x: "¡Hola, {nombre}! Te aviso con tiempo: desde el {fecha}, {producto} pasa a costar {precio_nuevo}. Si quieres hacer un pedido al precio actual, tienes hasta esa fecha." },
        { tono: "Explico breve", x: "Sí, actualicé mis precios. Los materiales subieron y quiero seguir usando los mismos de siempre, sin cambiar la calidad. Gracias por entenderlo y por seguir eligiéndome." },
        { tono: "Cuido a la clienta fiel", x: "Por ser de mis clientas de siempre, te respeto el precio anterior en tu próximo pedido si lo haces antes del {fecha}. Después queda en {precio_nuevo}." }
      ],
      evita: "Disculparte o justificarte con una lista larga. Una razón corta y segura alcanza."
    },
    {
      id: "r7", cliente: "¿Me lo dejas en…?", evaluar: true,
      contexto: "Una contraoferta es una negociación, no un insulto. La cifra decide la respuesta.",
      antes: "Escribe en el chequeo el precio que te proponen. Si queda por debajo de tu precio mínimo, la respuesta es no.",
      opciones: [
        { tono: "Sí, con condición", x: "Te lo puedo dejar en {precio_cliente} si {condicion}. ¿Te parece?" },
        { tono: "No, con cariño", x: "Gracias por la propuesta. A ese precio no me alcanza para cubrir los materiales, así que no puedo aceptarlo. Lo más cerca que puedo llegar es {precio_descuento}." },
        { tono: "Punto medio", x: "Hagamos algo: quedemos en {precio_descuento} y te lo entrego el {fecha}. ¿Trato hecho?" }
      ],
      evita: "Responder en el momento sin mirar tus números. “Déjame revisar y te confirmo en un rato” es una respuesta válida."
    },
    {
      id: "r8", cliente: "¿Precio?",
      contexto: "El mensaje más corto del mundo. Una respuesta cálida y completa convierte la curiosidad en conversación.",
      antes: "Responde siempre con el precio y una pregunta. Esconder el precio genera desconfianza.",
      opciones: [
        { tono: "Directo con pregunta", x: "¡Hola! Gracias por escribir. {producto} cuesta {precio} e incluye {incluye}. ¿Para qué fecha lo necesitas? Así reviso mi agenda." },
        { tono: "Desde", x: "¡Hola! Tengo {producto} desde {precio}. El precio final depende de {variable}. ¿Me cuentas qué tienes en mente y te paso el valor exacto?" },
        { tono: "Con envío", x: "¡Hola, bienvenida! Te dejo los precios: {producto}, {precio}. Envío a {zona}: {precio_envio}. ¿Te ayudo a elegir?" }
      ],
      evita: "Responder solo con el número. Sin una pregunta, la conversación termina ahí."
    }
  ],

  /* Producto de ejemplo para probar la app sin escribir nada */
  ejemplo: {
    nombre: "Vela de soja 200 g", mat: 3.10, emp: 0.90, min: 15, vh: 6, com: 5, fija: 0, margen: 40,
    unidadesMes: 120, precioActual: 9,
    invisibles: [
      { n: "Luz extra del horno", v: 18, tipo: "mes" },
      { n: "Parte del internet", v: 10, tipo: "mes" },
      { n: "Publicidad", v: 40, tipo: "mes" },
      { n: "Insumos pequeños", v: 4, tipo: "mes" }
    ]
  },

  aviso: "Los cálculos son estimaciones a partir de los datos que ingresas. No reemplazan la asesoría de una contadora ni garantizan la rentabilidad de tu negocio, que también depende de tus ventas y de otros gastos."
};
