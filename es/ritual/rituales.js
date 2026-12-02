/* Ritual 17:17 de Rosalie. 6 rituales (uno por situación del quiz; "Terminamos" se divide en dos según la duda)
   + una frase y un pedido por cada duda del quiz.
   Marcadores: {u} tu nombre, {h} nombre de la otra persona, {q} tu pregunta. Sin género gramatical a propósito. */
const RITUALES = {

puerta: {
  nombre: "Ritual de la Puerta Abierta",
  situacion: "Terminamos",
  promesa: "Siete días, 17 minutos a las 17:17, para dejar de esperar a ciegas.",
  intro: "{u}, esto no es para que te quedes esperando. Es para que dejes de esperar a ciegas. La pregunta «{q}» no se calma con distracciones ni mirando el teléfono. Se calma con un acto. Durante siete días, a las 17:17, le vas a hablar a la puerta que quedó entreabierta entre {h} y tú, y tú te quedas de pie en tu lado.",
  extra: "Una llave (la que sea)",
  pasos: [
    ["17:10","Prepara tu lado de la puerta","Pon el teléfono boca abajo, solo lo usas para ver la hora. Enciende la vela. Coloca la llave frente a ella y el vaso de agua a tu derecha. Siéntate con la espalda recta y respira hondo tres veces."],
    ["17:12","Escribe lo que no le dijiste","En la hoja, sin filtro y sin releer, escribe lo que no le dijiste a {h} y lo que todavía necesitas saber. Termina con tu pregunta tal cual: «{q}»."],
    ["17:15","Bendice el agua","Sostén el vaso con las dos manos y piensa en {h} diez segundos, sin rabia, con claridad. Di en voz baja: «Lo que tenga que acercarse, que se acerque. Lo que no, que se aclare.»"],
    ["17:17","La frase de las 17:17","Mira la hora. En cuanto marque 17:17, toma la llave con la mano izquierda, mira la llama y di tres veces, en voz alta: «{frase}»"],
    ["17:21","Abre la puerta","Dobla la hoja en tres partes y mete la llave dentro del doblez. Bebe tres sorbos de agua. El resto lo derramas afuera, en una planta o en la tierra."],
    ["17:26","Sella","Apaga la vela con los dedos mojados. Di: «Hecho. Ya no espero a ciegas.» Guarda la hoja con la llave y no mires nada de {h} esta noche."]
  ],
  dias: [
    "Noche 2, 17:17: enciende la vela tres minutos, toma la hoja doblada sin abrirla y repite tu frase una vez.",
    "Noche 3, 17:17: escribe una sola línea con lo que sentiste hoy al pensar en {h}. Guárdala con la hoja.",
    "Noche 4, 17:17: bebe un vaso de agua en silencio, mirando por la ventana. Pregúntate qué harías hoy si no estuvieras esperando. Y hazlo.",
    "Noche 5, 17:17: relee todo lo que escribiste hasta hoy. Subraya la palabra que más se repite. Esa palabra es lo que más pesa.",
    "Noche 6, 17:17: tu frase, tres veces, con la vela encendida. Hoy no le escribes a {h}, no le das like, no preguntas por esa persona.",
    "Noche 7, 17:17: cierre. Mira abajo."
  ],
  cierre: "Noche 7, 17:17. Enciende la vela, saca la llave y la hoja y léelas completas. Di: «Dejé la puerta abierta y yo de pie.» Apaga la vela. Lo que venga después tiene que encontrarte viviendo, no esperando.",
  no: [
    "Durante los siete días no le escribes primero a {h}.",
    "A las 17:17 no miras sus redes. Esa hora es tuya.",
    "No repitas la noche 1 dos veces en un día. La fuerza está en la constancia, no en la cantidad."
  ]
},

cierre: {
  nombre: "Ritual para Soltar y Cerrar el Ciclo",
  situacion: "Terminamos",
  promesa: "Siete días, 17 minutos a las 17:17, para cortar lo que ya no te devuelve nada y abrir espacio.",
  intro: "{u}, a veces la mejor respuesta a «{q}» es tuya y llega cuando dejas de preguntarle a otro. Este ritual no te ata a {h}. Te suelta. Siete noches a las 17:17 para cerrar lo que ya te dio todo lo que tenía, y dejar el lugar limpio para lo que viene.",
  extra: "Un plato de cerámica o metal y fósforos",
  pasos: [
    ["17:10","Prepara el cierre","Teléfono boca abajo. Pon el plato frente a ti, la vela a un lado y el vaso de agua al otro, al alcance de la mano. Respira hondo tres veces."],
    ["17:12","Escribe el balance","En la hoja, haz dos columnas. A la izquierda, lo que {h} te dio de verdad. A la derecha, lo que te quitó o te dejó esperando. Sin suavizar nada, aquí nadie te lee."],
    ["17:15","Di lo que cierras","Lee en voz alta la columna de la derecha. Después, en voz baja: «Esto ya no me pertenece.»"],
    ["17:17","La frase de las 17:17","Mira la hora. En cuanto marque 17:17, sostén la hoja sobre el plato y di tres veces, en voz alta: «{frase}»"],
    ["17:21","Quema el balance","Acerca una esquina de la hoja a la vela y déjala arder dentro del plato, con el agua a un lado. Mírala hasta que se apague sola. Nada de dejarla sin vigilar."],
    ["17:26","Sella","Echa las cenizas al fregadero con el agua y deja correr el grifo diez segundos. Apaga la vela. Di: «Cerrado. Espacio libre.»"]
  ],
  dias: [
    "Noche 2, 17:17: guarda o saca de tu vista una cosa que te ate a {h} (una foto, un regalo, una conversación fijada).",
    "Noche 3, 17:17: escribe una cosa que hiciste por {h} y que nunca volverás a hacer por nadie sin que te lo devuelvan.",
    "Noche 4, 17:17: baña o lava tu rostro con agua fría, mírate al espejo y di tu frase una vez.",
    "Noche 5, 17:17: escribe tres cosas que quieres sentir con alguien nuevo. No un nombre, tres sensaciones.",
    "Noche 6, 17:17: haz hoy algo que no hacías cuando estabas con {h}. Sal, llama a alguien, cámbiate de lugar.",
    "Noche 7, 17:17: cierre. Mira abajo."
  ],
  cierre: "Noche 7, 17:17. Enciende la vela y lee las tres sensaciones de la noche 5 en voz alta. Di: «Me quedo con lo que fui y suelto lo que no me sirve.» Apaga la vela. Desde mañana, la pregunta ya no es qué piensa {h}, es qué quieres tú.",
  no: [
    "En los siete días no vuelves a leer la conversación con {h}.",
    "No dejes el ritual a medias si un día te duele más. Ese día es el que más cuenta.",
    "No le cuentes a nadie que lo estás haciendo hasta la noche 7."
  ]
},

chispa: {
  nombre: "Ritual para Reavivar la Chispa",
  situacion: "Estamos juntos, pero algo no va bien",
  promesa: "Siete días, 17 minutos a las 17:17, para volver a lo que los unió y dejar de convivir con la duda.",
  intro: "{u}, la duda de «{q}» no te deja en paz porque algo ya cambió y lo sabes. Esto no es para vigilar a {h}. Es para que tú vuelvas a ocupar tu lugar en la relación y para que lo que está callado empiece a salir. Siete noches, a las 17:17, con una vela y una cucharadita de miel.",
  extra: "Una cucharadita de miel",
  pasos: [
    ["17:10","Prepara el espacio","Teléfono boca abajo. Vela encendida, miel en un platito, vaso de agua a tu derecha. Siéntate con la espalda recta. Respira hondo tres veces."],
    ["17:12","Escribe cómo empezó","En la hoja, escribe tres cosas de {h} que te enamoraron al principio y una cosa que hoy extrañas. Con detalle, como si lo estuvieras viendo."],
    ["17:15","Escribe lo que callas","Debajo, escribe en una sola frase lo que no le estás diciendo a {h}. La más incómoda. Esa."],
    ["17:17","La frase de las 17:17","Mira la hora. En cuanto marque 17:17, pon un dedo en la miel y dile a la llama, tres veces y en voz alta: «{frase}»"],
    ["17:21","Endulza","Prueba la miel. Con el sabor en la boca, lee en voz baja las tres cosas del principio. Después, dobla la hoja con la frase incómoda hacia adentro."],
    ["17:26","Sella","Apaga la vela con los dedos mojados. Di: «Lo que está callado va a salir a la luz.» Guarda la hoja doblada donde solo tú la encuentres."]
  ],
  dias: [
    "Noche 2, 17:17: haz hoy algo pequeño por {h} sin que lo pida y sin esperar nada. Observa cómo reacciona.",
    "Noche 3, 17:17: escribe en una línea una cosa que {h} hizo esta semana que no habías notado.",
    "Noche 4, 17:17: apaga todas las pantallas durante diez minutos y pasa ese rato cerca de {h}. Si no es posible, pásalo contigo en el balcón o la ventana.",
    "Noche 5, 17:17: saca la hoja y lee la frase incómoda. Pregúntate cuándo es el momento de decirla, sin ataque y sin reproche.",
    "Noche 6, 17:17: prepara cómo la dirás, en tres frases. Empieza por «Me importa esto porque…».",
    "Noche 7, 17:17: cierre. Mira abajo."
  ],
  cierre: "Noche 7, 17:17. Enciende la vela, lee la frase incómoda y di: «Hoy elijo hablar en lugar de adivinar.» Apaga la vela y busca el momento esta misma semana para decirla. La chispa no vuelve sola: vuelve cuando alguien se atreve a prender el fósforo.",
  no: [
    "No interrogues a {h} esta semana ni revises su teléfono. Eso apaga lo que este ritual quiere encender.",
    "No saques reproches del pasado. Una sola frase incómoda, la de la hoja.",
    "No hagas el ritual si estás en medio de una discusión. Primero respira, después enciendes la vela."
  ]
},

eleccion: {
  nombre: "Ritual de la Elección",
  situacion: "Es complicado",
  promesa: "Siete días, 17 minutos a las 17:17, para dejar de quedarte en el medio.",
  intro: "{u}, «{q}» se repite porque {h} y tú están en un punto donde nadie decide. Este ritual no obliga a nadie. Te devuelve a ti la decisión que llevas semanas esperando que tome otro. Siete noches, a las 17:17, con una vela y una moneda.",
  extra: "Una moneda",
  pasos: [
    ["17:10","Prepara el espacio","Teléfono boca abajo. Vela encendida, moneda frente a ti, vaso de agua a la derecha. Respira hondo tres veces."],
    ["17:12","Escribe lo que aceptas y lo que no","En la hoja, dos columnas. A la izquierda, lo que sí aceptas de esta situación con {h}. A la derecha, lo que ya no. Sin justificar nada."],
    ["17:15","Lanza la moneda","Pregunta en voz alta: «¿Sigo así?» Lanza la moneda. Cara significa sí, cruz significa no. No importa lo que salga. Lo que importa es lo que sientes en el pecho mientras cae: alivio o peso."],
    ["17:17","La frase de las 17:17","Mira la hora. En cuanto marque 17:17, pon la moneda sobre la hoja y di tres veces, en voz alta: «{frase}»"],
    ["17:21","Marca tu límite","Elige una cosa de la columna derecha. Subráyala dos veces. Esa es tu primera regla de esta semana."],
    ["17:26","Sella","Apaga la vela con los dedos mojados. Di: «Ya elijo yo.» Guarda la moneda en tu bolsillo y llévala contigo siete días."]
  ],
  dias: [
    "Noche 2, 17:17: toca la moneda y lee en voz baja tu regla de esta semana.",
    "Noche 3, 17:17: si {h} te propuso un plan de último momento o te escribió de madrugada, anota cómo te hizo sentir. Sin responder.",
    "Noche 4, 17:17: escribe qué le dirías a una amiga que viviera exactamente lo mismo que tú.",
    "Noche 5, 17:17: lanza otra vez la moneda con la misma pregunta. Compara lo que sientes con la noche 1.",
    "Noche 6, 17:17: escribe en una frase lo que necesitas de {h} para quedarte. Y en otra, lo que harás si no llega.",
    "Noche 7, 17:17: cierre. Mira abajo."
  ],
  cierre: "Noche 7, 17:17. Enciende la vela, lee tu frase de necesidad y tu plan B. Di: «Ya no me quedo en el medio.» Apaga la vela. Desde mañana, lo que haga {h} deja de ser el centro: ahora el centro es lo que tú ya decidiste.",
  no: [
    "No aceptes migajas esta semana: ni mensajes de madrugada ni planes que se cancelan a último momento sin explicación.",
    "No le des una oportunidad más sin decirle antes cuál es tu regla.",
    "No cuentes la moneda como destino. Es un espejo, la decisión es tuya."
  ]
},

conexion: {
  nombre: "Ritual de la Conexión",
  situacion: "Nos estamos conociendo",
  promesa: "Siete días, 17 minutos a las 17:17, para que lo que sienten deje de ser una duda.",
  intro: "{u}, cuando alguien recién entra en tu vida, «{q}» pesa el doble porque todavía no hay nada firme. Este ritual no manipula a {h}. Te aclara a ti, te pone en tu mejor energía y te prepara para que lo que sea real se note. Siete noches, a las 17:17, con una vela y un objeto tuyo.",
  extra: "Un objeto pequeño tuyo (un anillo, una pulsera, un llavero)",
  pasos: [
    ["17:10","Prepara el espacio","Teléfono boca abajo. Vela encendida, tu objeto frente a ella, vaso de agua a la derecha. Respira hondo tres veces."],
    ["17:12","Escribe lo que sientes de verdad","En la hoja, tres frases: lo que sientes por {h}, lo que te gustaría que pasara y lo que te da miedo."],
    ["17:15","Carga tu objeto","Toma tu objeto con las dos manos y piensa en la última vez que te sentiste bien con {h}. Quédate diez segundos en esa sensación."],
    ["17:17","La frase de las 17:17","Mira la hora. En cuanto marque 17:17, aprieta el objeto en la mano y di tres veces, en voz alta: «{frase}»"],
    ["17:21","Elige tu gesto","Escribe un gesto claro que harás esta semana con {h}: una invitación, una pregunta directa, una conversación sin juegos. Uno solo."],
    ["17:26","Sella","Apaga la vela con los dedos mojados. Di: «Lo que es real se va a notar.» Lleva el objeto contigo estos siete días."]
  ],
  dias: [
    "Noche 2, 17:17: toca tu objeto y piensa en una cosa que te gusta de ti, no de {h}.",
    "Noche 3, 17:17: escribe una pregunta directa que te gustaría hacerle a {h}. Sin disfrazarla.",
    "Noche 4, 17:17: haz hoy algo que te guste mucho, solo para ti. Llega a la próxima conversación con energía propia.",
    "Noche 5, 17:17: relee tu gesto elegido en la noche 1 y decide cuándo lo haces. Ponle día.",
    "Noche 6, 17:17: haz el gesto o prepara lo que dirás. Una frase corta y clara.",
    "Noche 7, 17:17: cierre. Mira abajo."
  ],
  cierre: "Noche 7, 17:17. Enciende la vela, sostén tu objeto y di: «Me muestro tal como soy, y lo que sea mío se queda.» Apaga la vela. Observa cómo responde {h} a la claridad: esa respuesta vale más que cualquier señal.",
  no: [
    "No juegues a los silencios estratégicos ni a aparentar que no te importa. Eso confunde, no atrae.",
    "No analices cada mensaje con tus amigas durante estos siete días.",
    "No esperes que {h} adivine. Dilo tú, en una frase."
  ]
},

vinculo: {
  nombre: "Ritual para Blindar el Vínculo",
  situacion: "Estamos casados",
  promesa: "Siete días, 17 minutos a las 17:17, para volver a sentirse cerca dentro de su propia casa.",
  intro: "{u}, en un matrimonio «{q}» no se pregunta en voz alta, pero pesa. Este ritual no es contra {h}, es a favor de lo que construyeron. Siete noches, a las 17:17, con una vela y un objeto de la casa que usen los dos, para proteger lo que vale la pena proteger y mover lo que está estancado.",
  extra: "Un objeto de la casa que usen los dos (una taza, una llave, un cojín)",
  pasos: [
    ["17:10","Prepara el espacio","Teléfono boca abajo. Vela encendida, el objeto compartido frente a ella, vaso de agua a la derecha. Respira hondo tres veces."],
    ["17:12","Escribe lo que construyeron","En la hoja, escribe tres cosas que solo ustedes dos saben hacer juntos y una cosa que hace tiempo no hacen."],
    ["17:15","Escribe lo que cuidas","Debajo, una frase: lo que más quieres proteger de este matrimonio."],
    ["17:17","La frase de las 17:17","Mira la hora. En cuanto marque 17:17, coloca las dos manos alrededor del objeto compartido y di tres veces, en voz alta: «{frase}»"],
    ["17:21","Bendice el hogar","Bebe tres sorbos de agua y camina por la casa con la vela apagada o el vaso en la mano, pasando por cada habitación y diciendo en voz baja: «Aquí hay un vínculo que vale la pena cuidar.»"],
    ["17:26","Sella","Vuelve al punto de partida, apaga la vela con los dedos mojados y di: «Lo nuestro tiene suelo firme.» Devuelve el objeto a su lugar. Guarda la hoja."]
  ],
  dias: [
    "Noche 2, 17:17: haz hoy una cosa pequeña por {h} que no sea tu obligación de siempre. Sin avisar.",
    "Noche 3, 17:17: escribe una cosa que {h} hace bien y que hace tiempo no le dices. Dísela hoy.",
    "Noche 4, 17:17: diez minutos sin pantallas con {h}. Una sola pregunta: «¿Cómo estás de verdad?»",
    "Noche 5, 17:17: haz lo que hace tiempo no hacen, aunque sea corto: una caminata, un café, una cena en casa a la luz de una vela.",
    "Noche 6, 17:17: escribe en tres líneas lo que quieres que sea distinto este año. Prepárate para decirlo sin reproche.",
    "Noche 7, 17:17: cierre. Mira abajo."
  ],
  cierre: "Noche 7, 17:17. Enciende la vela, lee la frase de lo que cuidas y di: «Elijo cuidar lo nuestro.» Apaga la vela. Esta semana busca el momento de decirle a {h} lo de la noche 6. Los matrimonios no se rompen por una conversación incómoda, se rompen por las que nunca llegan.",
  no: [
    "No saques reproches del pasado durante los siete días.",
    "No compares tu matrimonio con el de nadie, ni mires redes durante el ritual.",
    "No uses la vela como señal para esperar. Es para actuar."
  ]
}
};

/* Cómo se mapea cada situación del quiz a un ritual. */
const RITUAL_DE = (s, q) =>
  s === "Terminamos" ? (q === "¿Debería pasar la página?" ? "cierre" : "puerta") :
  s === "Estamos juntos, pero algo no va bien" ? "chispa" :
  s === "Es complicado" ? "eleccion" :
  s === "Nos estamos conociendo" ? "conexion" :
  s === "Estamos casados" ? "vinculo" : "puerta";

/* Pedido y frase por duda. Clave: "situación|pregunta". */
const POR_DUDA = {
"Estamos juntos, pero algo no va bien|¿Está perdiendo el interés en mí?":["Pido ver con claridad si el interés de {h} cambió y qué hacer con eso.","Veo lo que de verdad pasa con {h} y no me quedo en la duda."],
"Estamos juntos, pero algo no va bien|¿Me está ocultando algo?":["Pido que lo que {h} calla salga a la luz, sin que yo lo busque a la fuerza.","Lo oculto sale a la luz y yo puedo mirarlo de frente."],
"Estamos juntos, pero algo no va bien|¿Todavía siente la chispa?":["Pido saber si queda chispa entre {h} y yo y que vuelva a prender si es real.","Lo que nos unió todavía tiene fuego y yo lo cuido."],
"Estamos juntos, pero algo no va bien|¿Qué está pasando de verdad en esta relación?":["Pido ver lo que de verdad pasa entre {h} y yo, sin adornos.","Veo la verdad de esta relación y puedo con ella."],
"Estamos juntos, pero algo no va bien|¿Qué debería hacer ahora?":["Pido saber cuál es mi siguiente paso en esta relación, uno solo, el correcto.","Mi siguiente paso es claro y lo doy sin miedo."],

"Es complicado|¿Qué siente de verdad por mí?":["Pido ver lo que {h} siente de verdad por mí, sin lo que dice ni lo que calla.","Lo que {h} siente por mí se hace claro y yo lo recibo."],
"Es complicado|¿Hay otra persona de por medio?":["Pido saber si hay otra persona de por medio y qué lugar ocupo yo.","La verdad sobre esto sale a la luz y no me quita mi lugar."],
"Es complicado|¿Me elegirá algún día?":["Pido saber si {h} puede elegirme y, si no, la fuerza para elegirme yo.","Me elijo a mí primero y lo que sea mío me elige de vuelta."],
"Es complicado|¿Hacia dónde va esto de verdad?":["Pido ver hacia dónde va esto con {h}, sin promesas vacías.","Veo el rumbo real de esto y decido con los ojos abiertos."],
"Es complicado|¿Qué debería hacer ahora?":["Pido claridad sobre mi siguiente paso con {h}, uno solo.","Sé lo que tengo que hacer y lo hago sin miedo."],

"Terminamos|¿Todavía piensa en mí?":["Pido ver si {h} todavía piensa en mí y qué lugar ocupo en sus pensamientos.","Lo que {h} guarda de mí sale a la luz y yo puedo mirarlo de frente."],
"Terminamos|¿Se arrepiente de haberme dejado ir?":["Pido ver si hay arrepentimiento en {h} y qué haría con él.","Lo que {h} siente de haberme perdido se aclara, y yo no espero."],
"Terminamos|¿Volverá?":["Pido ver si la puerta entre {h} y yo puede volver a abrirse.","La puerta está abierta y yo estoy de pie en mi lado."],
"Terminamos|¿Ya está con otra persona?":["Pido saber la verdad sobre si {h} está con alguien, sin que me destruya.","La verdad llega a mí en su momento y yo la sostengo."],
"Terminamos|¿Debería pasar la página?":["Pido la fuerza para soltar lo que ya me dio todo lo que podía darme.","Suelto lo que terminó y dejo espacio para lo que viene."],

"Nos estamos conociendo|¿Siente lo mismo que yo?":["Pido ver si {h} siente lo mismo que yo y que se note sin forzar nada.","Lo que sentimos se hace claro y yo me muestro sin miedo."],
"Nos estamos conociendo|¿Está hablando con alguien más?":["Pido saber la verdad sobre si {h} habla con alguien más, sin obsesionarme.","Lo que tiene que saberse se sabe, y yo sigo en mi eje."],
"Nos estamos conociendo|¿Querrá hacerlo oficial?":["Pido que lo que hay con {h} pueda volverse claro, con nombre, si es real.","Lo que es real entre nosotros se nombra y se afirma."],
"Nos estamos conociendo|¿Va en serio conmigo?":["Pido ver si {h} va en serio conmigo y qué muestra con sus actos.","Veo con claridad si va en serio y lo recibo sin ilusión ni miedo."],
"Nos estamos conociendo|¿Qué debería hacer ahora?":["Pido claridad sobre mi siguiente paso con {h}, uno solo.","Mi siguiente paso es claro y lo doy con confianza."],

"Estamos casados|¿Sigue enamorad{o} de mí?":["Pido ver si el amor de {h} sigue vivo y cómo se reaviva si hace falta.","El amor que nos unió sigue aquí y yo lo cuido."],
"Estamos casados|¿Me es fiel?":["Pido saber la verdad sobre la fidelidad de {h}, sin hundirme en la sospecha.","La verdad sale a la luz y yo la recibo completa."],
"Estamos casados|¿Qué desea en secreto?":["Pido ver lo que {h} desea y no dice, para poder escucharlo.","Lo que {h} calla se hace palabra y yo puedo oírlo."],
"Estamos casados|¿Está nuestro matrimonio sobre terreno firme?":["Pido ver si el suelo de este matrimonio es firme y qué lo sostiene.","Lo nuestro tiene suelo firme y yo lo refuerzo."],
"Estamos casados|¿Cómo volvemos a sentirnos cerca?":["Pido el camino para sentirnos cerca otra vez, uno claro y posible.","Volvemos a sentirnos cerca y yo doy el primer paso."]
};
