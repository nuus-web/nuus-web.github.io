/* Contenido provisional de los tres portales (ES). *palabra* = énfasis (peso Regular dentro de Light).
   Cada capítulo sigue la misma estructura de Sleep Well: umbral (túnel) → intro → ideas / escena → frase para llevarte.
   Tipos de escena: intro · duo · scene · balls · orbit · tip · finale · reveal · hero */
window.NUUS = {
  ui: {
    loading: 'Cargando', enter: 'Entrar', scroll: 'Scroll para explorar',
    chapter: 'Capítulo', home: 'Inicio', portals: 'Portales', tipLabel: 'Para llevarte',
    selKicker: 'Después de comprar', selTitle: 'Tu Nuus ya está en casa. Ahora toca entender qué dice.',
    selLead: 'Elige dónde vive tu módulo. Cada lugar tiene su propio portal, con su ritmo y sus palabras.',
    finKicker: 'Para terminar', finLead: 'La cuerda sigue ahí. Ahora también tienes *palabras*.',
    top: 'Volver al inicio', other: 'Otros portales'
  },
  portals: {

  /* ═══════════ CASA ═══════════ */
  casa: {
    name: 'Casa', tag: 'Íntimo y pausado', chapterLabel: 'Capítulo',
    theme: { c1:'#FCFBF5', c2:'#2E0606', ink1:'#2E0606', ink2:'#FCFBF5', sh1:'#2E0606', sh2:'#FCFBF5' },
    selFig: 'hug',
    pre: [
      { type:'hero', kicker:'Una guía para entender lo que no se dice', title:'NUUS CASA', fig:'hug' },
      { type:'reveal', text:'En casa casi nunca gritamos. Tiramos de la cuerda y esperamos que alguien la vea.' },
      { type:'reveal', alt:true, kicker:'Antes de empezar', text:'Esta guía no te enseña a usar un objeto. Te invita a mirar *lo que pasa entre las personas* cuando algo no se dice.' }
    ],
    end: 'Hay cosas que se dicen mejor sin decirlas. Y otras que merecen su palabra.',
    chapters: [
      { title:'La cuerda', scenes:[
        { type:'intro', kicker:'Lo que se tira', fig:'c5', text:'Hay días en que algo se estira por dentro y no sabemos cómo decirlo. La cuerda existe para eso: para que ese tirón *se vea*.' },
        { type:'duo', title:'Un lenguaje sin palabras', items:[
          { h:'Lo que se ve', b:'Una cuerda estirada no explica nada. Solo avisa de que algo pasa y deja que el otro decida cómo acercarse.' },
          { h:'Lo que no se cuenta', b:'No hace falta decirlo todo. A veces basta con que alguien sepa que hoy pesa más que ayer.' } ] },
        { type:'scene', fig:'c6', text:'Una cuerda no es una queja. Es una forma de decir: *estoy aquí*.' },
        { type:'tip', fig:'c2', h:'No todo se resuelve hablando', b:'Pero casi todo se entiende mejor cuando se ve.' }
      ]},
      { title:'Lo que no se dice', scenes:[
        { type:'intro', kicker:'Callar para cuidar', fig:'c4', text:'Entre dos personas que se quieren siempre hay cosas que se callan. No por falta de cariño, sino *por falta de palabras*.' },
        { type:'duo', title:'Por qué callamos', items:[
          { h:'Para no cargar al otro', b:'Pensamos que hablar es pesar. A veces, callar pesa más.' },
          { h:'Porque no sabemos cómo', b:'Sentir y nombrar son dos cosas distintas. La segunda se aprende.' } ] },
        { type:'balls', fig:'c1', words:['«estoy bien»','«luego lo hablamos»','«da igual»','«no pasa nada»'], lines:['Callamos para cuidar.','Pero lo callado no desaparece.','Se queda esperando.'] },
        { type:'tip', fig:'c5', h:'Lo que no se nombra se queda', b:'Un silencio también es un mensaje. Solo que cada uno lo lee a su manera.' }
      ]},
      { title:'Lo que el otro ve', scenes:[
        { type:'intro', kicker:'Siempre lo nota', fig:'c6', text:'Quien vive contigo lee tu cara, tu paso por el pasillo, el ruido de las tazas. *Siempre nota algo*, aunque no sepa qué.' },
        { type:'duo', title:'Lo que llega al otro', items:[
          { h:'La tensión se contagia', b:'Un cuerpo tenso en una habitación cambia el aire de todos.' },
          { h:'La duda también', b:'Sin explicación, el otro rellena el hueco. Y rara vez lo hace con ternura.' } ] },
        { type:'scene', fig:'c3', text:'Cuando no explicas, el otro *inventa* la explicación.' },
        { type:'tip', fig:'c5', h:'Explicar es una forma de cuidar', b:'No hace falta contarlo todo: basta con decir que no va contra ellos.' }
      ]},
      { title:'El silencio también habla', scenes:[
        { type:'intro', kicker:'Dos silencios', fig:'c5', text:'Hay silencios que abrazan y silencios que alejan. Por fuera se parecen mucho.' },
        { type:'duo', title:'Dos maneras de callar', items:[
          { h:'El silencio que acompaña', b:'Se queda cerca. Se nota en el cuerpo: los hombros sueltos, la mirada que no huye.' },
          { h:'El silencio que aleja', b:'Cierra la puerta sin portazo. Y el otro se queda fuera sin saber por qué.' } ] },
        { type:'scene', fig:'c4', text:'La diferencia no está en el silencio. Está en *lo que dice el cuerpo* mientras tanto.' },
        { type:'tip', fig:'c2', h:'Un gesto cuenta', b:'Una mano en el hombro puede decir lo que una frase entera no alcanza.' }
      ]},
      { title:'Lo que se acumula', scenes:[
        { type:'intro', kicker:'Una más, y otra', fig:'c1', text:'Cada cosa que no se dice se queda en alguna parte. Hasta que *un día la cuerda ya no da más*.' },
        { type:'orbit', title:'Cómo se acumula', items:[
          { t:'Un detalle', b:'Algo pequeño que no merecía una conversación.' },
          { t:'Una repetición', b:'Ese detalle vuelve. Y vuelve.' },
          { t:'Una distancia', b:'Se empieza a evitar hablar de ello.' },
          { t:'Un estallido', b:'Sale lo de hoy y todo lo de antes.' } ] },
        { type:'tip', fig:'c6', h:'Lo pequeño importa', b:'Decir una cosa pequeña a tiempo evita tener que decir una enorme después.' }
      ]},
      { title:'Palabras que abren', scenes:[
        { type:'intro', kicker:'Cómo empezar', fig:'c3', text:'Hay frases que empiezan hablando de ti y frases que empiezan acusando al otro. *La primera abre una puerta.*' },
        { type:'duo', title:'Dos maneras de empezar', items:[
          { h:'«Siempre haces…»', b:'Suena a sentencia. El otro solo puede defenderse.' },
          { h:'«Me siento…»', b:'Suena a información. El otro puede escuchar sin protegerse.' } ] },
        { type:'scene', fig:'c2', text:'Decir lo que sientes no es reprochar. Es *dar una pista*.' },
        { type:'tip', fig:'c1', h:'Una frase pequeña', b:'Cuando… me siento… necesito… Tres pasos para empezar sin herir.' }
      ]},
      { title:'La cuerda y las palabras', scenes:[
        { type:'intro', kicker:'Se acompañan', fig:'hug', text:'La cuerda sigue ahí. Ahora, además, tienes palabras. Una no sustituye a la otra: *se acompañan*.' },
        { type:'duo', title:'Dos formas de decir', items:[
          { h:'La cuerda avisa', b:'Cuando las palabras no llegan, ella llega primero.' },
          { h:'Las palabras explican', b:'Cuando hay palabras, la cuerda puede quedarse tranquila.' } ] },
        { type:'finale', fig:'hug' }
      ]}
    ]
  },

  /* ═══════════ OFICINA ═══════════ */
  oficina: {
    name: 'Oficina', tag: 'Sereno y claro', chapterLabel: 'Capítulo',
    theme: { c1:'#FCFBF5', c2:'#705D3C', ink1:'#705D3C', ink2:'#FCFBF5', sh1:'#705D3C', sh2:'#FCFBF5' },
    selFig: 'o1',
    pre: [
      { type:'hero', kicker:'Una guía para entender lo que no cabe en un correo', title:'NUUS OFICINA', fig:'o1' },
      { type:'reveal', text:'En la oficina casi todo se dice en reuniones y correos. La tensión viaja por otro lado.' },
      { type:'reveal', alt:true, kicker:'Antes de empezar', text:'Esta guía no habla de productividad. Habla de *lo que pasa entre las personas* cuando algo se queda sin decir.' }
    ],
    end: 'Lo que se nombra a tiempo se resuelve. Lo que no, se queda en la sala.',
    chapters: [
      { title:'La cuerda', scenes:[
        { type:'intro', kicker:'Un aviso a la vista', fig:'o3', text:'Hay días en que algo se estira y no hay ni el momento ni la forma de explicarlo. La cuerda hace que ese tirón *se vea*.' },
        { type:'duo', title:'Un lenguaje sin palabras', items:[
          { h:'Lo que se ve', b:'Una cuerda estirada no explica nada. Avisa de que hoy conviene acercarse con calma.' },
          { h:'Lo que no se cuenta', b:'No hace falta justificarlo. A veces basta con que el equipo sepa cómo está el aire.' } ] },
        { type:'scene', fig:'c6', text:'Hacer visible la tensión no es exponerse. Es *darle al equipo una pista a tiempo*.' },
        { type:'tip', fig:'o1', h:'Lo visible se puede cuidar', b:'Lo que no se ve solo se descubre cuando ya es tarde.' }
      ]},
      { title:'Lo que no cabe en un correo', scenes:[
        { type:'intro', kicker:'Fuera del asunto', fig:'o2', text:'Hay cosas que un correo no sabe llevar: el cansancio, la duda, el «no me da la vida». *Se quedan fuera del asunto.*' },
        { type:'duo', title:'Lo escrito y lo que no', items:[
          { h:'Lo escrito', b:'Es claro, rápido y archivable. Y casi nunca dice cómo estamos.' },
          { h:'Lo no escrito', b:'Es lo que decide si un mensaje se lee como ayuda o como reproche.' } ] },
        { type:'balls', fig:'o3', words:['«lo reviso luego»','«sin problema»','«como veáis»','«ok»'], lines:['Escribimos para ser eficaces.','Pero el tono se pierde.','Y lo no dicho se queda en la bandeja.'] },
        { type:'tip', fig:'o2', h:'El tono también es información', b:'Una línea de contexto vale más que diez adjetivos.' }
      ]},
      { title:'Lo que el equipo ve', scenes:[
        { type:'intro', kicker:'Se lee sin querer', fig:'c6', text:'Un equipo lee a sus personas sin proponérselo: la cámara apagada, la respuesta tardía, la puerta cerrada.' },
        { type:'duo', title:'Lo que llega al equipo', items:[
          { h:'La tensión se contagia', b:'Una persona al límite cambia el ritmo de toda la sala.' },
          { h:'La duda también', b:'Sin contexto, cada uno completa el silencio con su peor versión.' } ] },
        { type:'scene', fig:'c3', text:'Cuando no hay explicación, el equipo *la imagina*.' },
        { type:'tip', fig:'o1', h:'Contexto es cuidado', b:'Una línea de contexto ahorra diez interpretaciones.' }
      ]},
      { title:'El silencio en la reunión', scenes:[
        { type:'intro', kicker:'Quien calla, dice', fig:'c5', text:'En una reunión, quien no habla también está diciendo algo. *No siempre es acuerdo.*' },
        { type:'duo', title:'Dos maneras de callar', items:[
          { h:'El silencio que concentra', b:'Piensa, escucha, deja espacio. La sala se nota ligera.' },
          { h:'El silencio que se retira', b:'Ya no cree que merezca la pena decirlo. La sala se vuelve más fría.' } ] },
        { type:'scene', fig:'c4', text:'La diferencia se ve en *lo que pasa después* de la reunión.' },
        { type:'tip', fig:'o3', h:'Dejar un hueco', b:'Preguntar «¿falta algo por decir?» abre más que cualquier agenda.' }
      ]},
      { title:'Lo que se acumula', scenes:[
        { type:'intro', kicker:'Todo cabe, hasta que no', fig:'o3', text:'Un plazo, una prioridad que cambia, una petición sin contexto. Cada cosa cabe. *Todas juntas, no.*' },
        { type:'orbit', title:'Cómo se acumula', items:[
          { t:'Una petición', b:'Pequeña, razonable, urgente.' },
          { t:'Otra más', b:'También razonable. Nadie ve la suma.' },
          { t:'Un cansancio', b:'Se responde más seco y se pospone lo importante.' },
          { t:'Una fricción', b:'Estalla por algo menor y parece desproporcionado.' } ] },
        { type:'tip', fig:'o2', h:'La suma importa', b:'Mirar el conjunto, y no solo la última tarea, cambia la conversación.' }
      ]},
      { title:'Pedir con claridad', scenes:[
        { type:'intro', kicker:'Describir, no juzgar', fig:'c3', text:'Pedir bien no es pedir con suavidad. Es darle al otro *lo que necesita para ayudarte*.' },
        { type:'duo', title:'Dos maneras de pedir', items:[
          { h:'Un reproche', b:'«Otra vez tarde.» Habla de la persona y cierra la conversación.' },
          { h:'Una petición', b:'«Necesito esto el jueves para poder entregar.» Habla de la necesidad y abre una solución.' } ] },
        { type:'scene', fig:'c2', text:'Un buen mensaje *describe*, no juzga.' },
        { type:'tip', fig:'o1', h:'Hecho, efecto, propuesta', b:'Cuando ocurre esto, me cuesta aquello. ¿Podemos probar esto otro?' }
      ]},
      { title:'La cuerda y las palabras', scenes:[
        { type:'intro', kicker:'Se acompañan', fig:'o1', text:'La cuerda sigue en la mesa. Ahora hay también palabras. Una no sustituye a la otra: *se acompañan*.' },
        { type:'duo', title:'Dos formas de decir', items:[
          { h:'La cuerda avisa', b:'Cuando no hay momento para explicarlo, ella ya está contando.' },
          { h:'Las palabras acuerdan', b:'Cuando hay momento, convierten el aviso en una decisión.' } ] },
        { type:'finale', fig:'o1' }
      ]}
    ]
  },

  /* ═══════════ COLEGIO ═══════════ */
  cole: {
    name: 'Colegio', tag: 'Corto y sencillo', chapterLabel: 'Parte',
    theme: { c1:'#F4D1DA', c2:'#FCFBF5', ink1:'#371718', ink2:'#371718', sh1:'#FCFBF5', sh2:'#F4D1DA' },
    selFig: 'cole',
    pre: [
      { type:'hero', kicker:'Un viaje corto para hablar de lo que sientes', title:'NUUS COLE', fig:'cole' },
      { type:'reveal', text:'Hay días de sol y días de tormenta. A todos nos pasa. A los mayores también.' },
      { type:'reveal', alt:true, kicker:'Antes de empezar', text:'Esta guía es para leerla con tu profe, *poco a poco*, y mirar juntos qué pasa por dentro.' }
    ],
    end: 'Hoy has aprendido un poquito más sobre ti. Eso ya es mucho.',
    chapters: [
      { title:'Mi clima', scenes:[
        { type:'intro', kicker:'Lo que hay dentro', fig:'cole', text:'Dentro de ti hoy hace un tiempo. A veces sol, a veces nubes, a veces tormenta. *Todos los tiempos valen.*' },
        { type:'duo', title:'Una cuerda para el tiempo', items:[
          { h:'La cuerda dice «hoy hay tormenta»', b:'Y tu clase lo ve sin que tengas que explicarlo.' },
          { h:'Tú decides cuándo contarlo', b:'Hay días que apetece hablar y otros que no. Los dos están bien.' } ] },
        { type:'balls', fig:'c1', words:['sol','nubes','lluvia','tormenta'], lines:['Cada día es distinto.','Ningún tiempo es malo.','Lo bonito es saber cuál tienes.'] },
        { type:'tip', fig:'c5', h:'Todos los climas pasan', b:'Hasta la tormenta más grande termina.' }
      ]},
      { title:'Mi cuerpo habla', scenes:[
        { type:'intro', kicker:'Antes de las palabras', fig:'c2', text:'Antes de que lo digas con palabras, tu cuerpo ya lo ha dicho: el corazón, la barriga, las manos.' },
        { type:'orbit', title:'Mi cuerpo avisa', items:[
          { t:'Corazón', b:'Late más rápido cuando estás nervioso.' },
          { t:'Barriga', b:'Se hace un nudo cuando algo te preocupa.' },
          { t:'Manos', b:'Se aprietan cuando estás enfadado.' },
          { t:'Respiración', b:'Se hace corta cuando tienes miedo.' } ] },
        { type:'tip', fig:'c5', h:'Escucha a tu cuerpo', b:'Si respiras despacio, el tiempo de dentro cambia.' }
      ]},
      { title:'Palabras que pinchan, palabras que abrazan', scenes:[
        { type:'intro', kicker:'Se parecen, pero no', fig:'c3', text:'Hay palabras que pinchan como espinas y palabras que abrazan. Se parecen, pero se sienten muy distinto.' },
        { type:'duo', title:'Dos tipos de palabras', items:[
          { h:'Las que pinchan', b:'«Eres tonto». Hacen daño aunque se digan sin querer.' },
          { h:'Las que abrazan', b:'«Me he sentido triste». Cuentan lo que pasa sin hacer daño a nadie.' } ] },
        { type:'scene', fig:'c6', text:'Una palabra pequeña *puede cambiar un recreo*.' },
        { type:'tip', fig:'cole', h:'Antes de decirla', b:'Pregúntate: ¿esta palabra pincha o abraza?' }
      ]},
      { title:'La frase mágica', scenes:[
        { type:'intro', kicker:'Tres trocitos', fig:'c6', text:'Hay una frase que ayuda a todo el mundo. Tiene tres trocitos y es muy fácil.' },
        { type:'duo', title:'Los tres trocitos', items:[
          { h:'Cuando…', b:'Cuentas lo que ha pasado. «Cuando no me dejan jugar…»' },
          { h:'Me siento… y necesito…', b:'Dices cómo estás y qué te ayudaría. «…me siento solo y necesito compañía.»' } ] },
        { type:'scene', fig:'c1', text:'Decir lo que sientes *es de valientes*.' },
        { type:'tip', fig:'cole', h:'Tu frase mágica', b:'Cuando… me siento… y necesito…' }
      ]},
      { title:'La cuerda y las palabras', scenes:[
        { type:'intro', kicker:'Se acompañan', fig:'cole', text:'La cuerda sigue ahí para los días raros. Y ahora también tienes palabras para contarlo.' },
        { type:'duo', title:'Dos formas de decir', items:[
          { h:'La cuerda avisa', b:'Cuando no te salen las palabras, ella habla por ti.' },
          { h:'Las palabras cuentan', b:'Cuando te salen, todos entienden mejor.' } ] },
        { type:'finale', fig:'cole' }
      ]}
    ]
  }

  }
};
