/* Portal CASA · contenido (provisional, para revisar). Voz: íntima, pausada, de tú. */
export default {
  key: 'casa',
  name: 'Casa',
  theme: { night: '#2E0606', day: '#FCFBF5', ink: '#2E0606', acc: '#F5EF9C', soft: '#F4D1DA', fig: 'c1', cover: 'hug' },
  cover: {
    kicker: 'Portal Casa',
    title: 'Lo que no se dice',
    lead: 'Un recorrido lento para entender qué pasa dentro de casa cuando algo no sale con palabras. No hay nada que hacer: solo leer y, quizá, reconocerse.'
  },
  chapters: [
    {
      title: 'La cuerda', q: '¿Cuánto pesa lo que nadie ve?', fig: 'cord',
      p: [
        'En una casa se comparte casi todo: la mesa, el sofá, las llaves. Pero hay una parte que no se comparte aunque todos estén en la misma habitación: lo que cada uno lleva dentro ese día.',
        'Esa carga no hace ruido. Se parece más a una cuerda que se va tensando. Al principio apenas se nota; después condiciona cómo contestas, cuánto aguantas y cuánto te apetece estar cerca.',
        'Nuus existe para que esa cuerda tenga un lugar donde verse. Pero un objeto solo enseña *dónde* está la tensión. Entender de qué es, y cómo contarla, es lo que viene ahora.'
      ],
      idea: { t: 'Sentir y decir son dos pasos distintos. Casi todos aprendemos el primero sin que nadie nos enseñe el segundo.' },
      take: 'Sentirlo no es lo mismo que saber decirlo.'
    },
    {
      title: 'Antes de las palabras', q: '¿Dónde lo notas primero?', fig: 'body',
      p: [
        'Casi nunca empieza en la cabeza. Empieza en el cuerpo: un nudo en el estómago, los hombros hacia arriba, la mandíbula apretada, una respiración que se queda corta.',
        'El cuerpo avisa antes de que tengamos una frase. Por eso, cuando alguien pregunta «¿qué te pasa?», muchas veces la respuesta honesta es «no sé»: la señal ha llegado, pero todavía no tiene nombre.',
        'Aprender a leer esas señales no exige hacer nada con ellas. Basta con notar que existen, y que cada persona las tiene en un sitio distinto.'
      ],
      idea: { t: 'Poner nombre a una emoción reduce la actividad de la amígdala, una zona del cerebro ligada a la alarma.', s: 'Lieberman y colegas, UCLA, 2007' },
      take: 'El cuerpo lo sabe primero. Las palabras llegan después.'
    },
    {
      title: 'Lo que el otro ve', q: '¿Se nota tanto como crees?', fig: 'pend',
      p: [
        'Cuando algo nos pesa solemos pensar que se nota: que la cara lo cuenta, que el tono lo delata, que quien nos quiere lo ha tenido que ver.',
        'Tendemos a creer que los demás leen nuestro interior mucho mejor de lo que de verdad lo hacen. Y, a la vez, esperamos que si nos quieren nos entiendan sin explicación.',
        'El resultado es una escena muy común en casa: uno espera ser entendido sin hablar, el otro espera que le digan qué pasa, y los dos se quedan esperando.'
      ],
      idea: { t: 'Se llama ilusión de transparencia: la gente sobreestima cuánto se filtran sus emociones hacia los demás.', s: 'Gilovich, Savitsky y Medvec, 1998' },
      take: 'Lo que no se dice no llega, aunque se sienta muy fuerte.',
      labels: ['Lo que siento', 'Lo que digo', 'Lo que el otro ve']
    },
    {
      title: 'El silencio también habla', q: '¿Qué dice un silencio?', fig: 'silence',
      p: [
        'Un mismo silencio puede querer decir cosas muy distintas. Puede ser cansancio, puede ser cuidado, puede ser miedo a empeorarlo todo, puede ser enfado.',
        'Desde fuera suenan igual. Quien calla sabe por qué calla; quien escucha el silencio lo completa con lo que más teme.',
        'Por eso un silencio largo en casa rara vez se queda vacío: se llena de interpretaciones. Y las interpretaciones suelen ser más duras que la realidad.'
      ],
      idea: { t: 'Ante la falta de información, el cerebro rellena. Con frecuencia lo hace con la versión más amenazante.' },
      take: 'Un silencio no es una respuesta. Es una pregunta sin hacer.',
      labels: ['Cansancio', 'Cuidado', 'Miedo', 'Enfado']
    },
    {
      title: 'Lo que se acumula', q: '¿Hasta dónde cabe?', fig: 'window',
      p: [
        'Cada persona tiene una zona en la que puede sentir y pensar a la vez. Dentro de ella, aunque algo duela, se puede hablar, escuchar y decidir.',
        'Lo pequeño que no se dice no desaparece: se suma. Un comentario, un cansancio, una tarea de más. Ninguno parece grave por separado.',
        'Cuando la suma se sale de esa zona, ya no hablamos desde lo que sentimos sino desde lo que desborda: contestamos seco, nos cerramos o estallamos por algo mínimo. Casi nunca el motivo es lo último que pasó.'
      ],
      idea: { t: 'A esa zona se la llama ventana de tolerancia, un término del psiquiatra Daniel Siegel.', s: 'Siegel, 1999' },
      take: 'Casi nunca se rompe por lo último. Se rompe por todo lo anterior.',
      labels: ['un comentario', 'cansancio', 'una tarea de más', 'se desborda']
    },
    {
      title: 'Palabras que abren', q: '¿Cómo se dice sin atacar?', fig: 'words',
      p: [
        'Hablar de lo que sentimos no es contarlo todo. Es encontrar una frase pequeña y verdadera que deje entrar al otro sin que se ponga a la defensiva.',
        'Ayuda empezar por uno mismo: «me siento», «necesito», «me pasa que», en lugar de «tú siempre» o «tú nunca». Las primeras abren una puerta; las segundas la cierran.',
        'Y ayuda ser preciso. Entre «estoy mal» y «estoy agotado y me da vergüenza no llegar a todo» hay mucho camino, y es en ese camino donde el otro puede acompañarte.'
      ],
      idea: { t: 'A esa precisión se la llama granularidad emocional, y se asocia con regular mejor lo que sentimos.', s: 'Lisa Feldman Barrett' },
      take: 'Cuanto más preciso, más fácil es que el otro te alcance.',
      words: ['agotado', 'decepcionado', 'ignorado', 'desbordado', 'preocupado', 'solo']
    },
    {
      title: 'La cuerda y las palabras', q: '¿Y ahora?', fig: 'end',
      p: [
        'La cuerda sigue ahí. Seguirá marcando cuándo algo pesa, y está bien: es un buen aviso.',
        'Lo que cambia es que ahora sabes dónde mirar. El cuerpo, que avisa antes. El silencio, que no siempre dice lo que parece. La suma de lo pequeño. Y unas pocas frases con las que empezar.',
        'No hace falta usarlo todo. A veces basta una sola frase, dicha a tiempo, a la persona adecuada.'
      ],
      take: ''
    }
  ],
  end: { lead: 'La cuerda sigue ahí. Ahora también tienes palabras.', sub: 'Puedes volver a cualquier capítulo cuando quieras.' }
};
