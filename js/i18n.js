/* Nuus · idiomas (es · ca · en). Se elige el del navegador; el selector lo recuerda. */
(function () {
  const LANGS = ['es', 'ca', 'en'];
  const D = {
    es: {
      nav_mat: 'Material', nav_fun: 'Funcionamiento', nav_per: 'Personalizar', nav_apr: 'Aprender', nav_buy: 'Comprar',
      hero_q: '¿Te cuesta comunicar<br>cómo te sientes?',
      hero_l2: 'A veces lo sabemos.<br>Pero no sabemos cómo decirlo.',
      d1: 'tiene dificultades para mostrarse vulnerable.',
      d2: 'siente vergüenza a la hora de hablar de sus sentimientos.',
      d3: 'no habla nunca con sus amigos de sentimientos negativos.',
      d_hint: 'Elige un dato',
      d_aria: 'Miles de partículas que se juntan para formar una figura; la parte coloreada es el porcentaje del dato.',
      s1: 'Pero, ¿qué pasa con todo aquello que no decimos?',
      s2: 'La carga emocional puede ser acumulativa, variable, subjetiva e invisible.',
      s3: '¿Y si pudieras cambiarlo?',
      slogan: 'Entendernos mejor para relacionarnos mejor.',
      idea_k: 'La idea',
      idea_1: 'Hay cosas que se sienten mucho antes de poder decirse. Nuus las deja a la vista, sin obligar a nadie a explicarse.',
      idea_2: 'Un cubo de corcho, un botón y una cuerda. Estírala cuando quieras hacer visible tu carga. Recógela cuando se te haya pasado. En medio queda espacio para hablar.',
      idea_3: 'Una casa, un aula, una oficina: tres ritmos distintos y la misma necesidad de poder decir cómo estás.',
      mat_k: 'Material', mat_h: 'Corcho, porque es natural, cálido y se puede personalizar.',
      m1k: 'Natural', m1h: 'Viene de la corteza.', m1p: 'El corcho se obtiene de la corteza del alcornoque, y el árbol sigue en pie. Un material vivo para un objeto que se queda en casa.',
      m2k: 'Cálido', m2h: 'Agradable al tacto.', m2p: 'Ligero, silencioso y suave. Un objeto que acompaña la habitación sin llamar la atención hasta que hace falta.',
      m3k: 'Personalizable', m3h: 'Se le clava lo que quieras.', m3p: 'El corcho admite pines. Se colocan y se cambian cuando cambia el día, la casa o quien la habita.',
      fun_k: 'Funcionamiento', fun_h: 'Hay días que pesan.<br>No hace falta explicarlo todo.',
      cv_aria: 'Módulo Nuus en 3D. Arrastra la bola para estirar la cuerda, pulsa el botón para recogerla, arrastra el fondo para girarlo.',
      n1b: 'Botón', n1t: 'Recoge cuando se te haya pasado.',
      n2b: 'Cuerda', n2t: 'Estira cuando quieras hacer visible tu carga.',
      per_k: 'Personaliza', per_h: '¿Y si quieres<br>hacerlo tuyo?', per_p: 'Arrastra un pin y clávalo en el corcho. Para quitarlo, sácalo fuera.',
      pins_aria: 'Pines disponibles', pins_clear: 'Quitar todos',
      hint: 'Arrastra la bola',
      shop_k: 'Comprar', shop_h: 'Elige cuántos módulos necesitas.',
      mod1: '1 módulo', mod2: '2 módulos', mod3: '3 módulos', mod4: '4 módulos', custom: 'Customizar',
      minus: 'Quitar un módulo', plus: 'Añadir un módulo',
      tiers_p: 'Elige cuántos módulos quieres. Cuantos más pidas, menos pagas por cada uno.',
      buy: 'Comprar', buy_p: 'Incluye el acceso a los portales de aprendizaje.',
      each: '{p} cada módulo', disc_on: 'Descuento por cantidad: −{d} %', disc_off: 'Desde 5 módulos, cada uno sale más barato.',
      co_k: 'Tu pedido', co_h: 'Cómo quieres pagar', co_sum: '{n} · {t}',
      co_card: 'Tarjeta', co_bizum: 'Bizum', co_paypal: 'PayPal', co_apple: 'Apple Pay',
      co_demo: 'Es una demostración: no se pide ninguna tarjeta ni se cobra nada.',
      co_pay: 'Pagar {t}', co_wait: 'Procesando…', co_close: 'Cerrar',
      ok_k: 'Pedido realizado', ok_h: 'Gracias.<br>Tu Nuus ya está en camino.', ok_p: 'Con tu compra se abren los tres portales de aprendizaje.', ok_go: 'Entrar a los portales',
      ctx_k: 'Tu compra', ctx_h: 'Tres lugares. Tres maneras de hablar.', ctx_p: 'Los portales de aprendizaje ya están abiertos.',
      c1: 'Casa', c1p: 'Para lo que no se dice en la mesa.', c2: 'Oficina', c2p: 'Para lo que no cabe en un correo.', c3: 'Colegio', c3p: 'Para ponerle nombre a lo que siento.', enter: 'Entrar →',
      nl_k: 'Newsletter', nl_p: 'Suscríbete a nuestra newsletter para recibir información sobre novedades y próximos eventos.', nl_ph: 'Email', nl_b: 'Unirte', nl_toast: 'La newsletter aún no está conectada.',
      f_us: 'Nosotros', f_about: 'Sobre Nuus', f_prod: 'Productos', f_buy: 'Compra',
      f_sup: 'Soporte', f_ret: 'Cambios y devoluciones', f_faq: 'Preguntas frecuentes', f_ship: 'Envíos internacionales',
      f_leg: 'Legal', f_l1: 'Aviso legal', f_l2: 'Política de privacidad', f_l3: 'Términos y condiciones',
      f_con: 'Contacto', f_addr: 'Carrer dels Pins, 47, 08003<br>Barcelona, España', f_base: 'Proyecto transversal · Elisava',
      title: 'Nuus · entendernos mejor',
      lang: 'Idioma'
    },
    ca: {
      nav_mat: 'Material', nav_fun: 'Funcionament', nav_per: 'Personalitzar', nav_apr: 'Aprendre', nav_buy: 'Comprar',
      hero_q: 'Et costa comunicar<br>com et sents?',
      hero_l2: 'De vegades ho sabem.<br>Però no sabem com dir-ho.',
      d1: 'té dificultats per mostrar-se vulnerable.',
      d2: 'sent vergonya a l’hora de parlar dels seus sentiments.',
      d3: 'no parla mai amb els seus amics de sentiments negatius.',
      d_hint: 'Tria una dada',
      d_aria: 'Milers de partícules que s’ajunten per formar una figura; la part acolorida és el percentatge de la dada.',
      s1: 'Però, què passa amb tot allò que no diem?',
      s2: 'La càrrega emocional pot ser acumulativa, variable, subjectiva i invisible.',
      s3: 'I si poguessis canviar-ho?',
      slogan: 'Entendre’ns millor per relacionar-nos millor.',
      idea_k: 'La idea',
      idea_1: 'Hi ha coses que se senten molt abans de poder dir-se. Nuus les deixa a la vista, sense obligar ningú a explicar-se.',
      idea_2: 'Un cub de suro, un botó i una corda. Estira-la quan vulguis fer visible la teva càrrega. Recull-la quan ja hagi passat. Enmig queda espai per parlar.',
      idea_3: 'Una casa, una aula, una oficina: tres ritmes diferents i la mateixa necessitat de poder dir com estàs.',
      mat_k: 'Material', mat_h: 'Suro, perquè és natural, càlid i es pot personalitzar.',
      m1k: 'Natural', m1h: 'Ve de l’escorça.', m1p: 'El suro s’obté de l’escorça de l’alzina surera, i l’arbre continua dret. Un material viu per a un objecte que es queda a casa.',
      m2k: 'Càlid', m2h: 'Agradable al tacte.', m2p: 'Lleuger, silenciós i suau. Un objecte que acompanya l’habitació sense cridar l’atenció fins que cal.',
      m3k: 'Personalitzable', m3h: 'Hi pots clavar el que vulguis.', m3p: 'El suro admet xinxetes. Es posen i es canvien quan canvia el dia, la casa o qui hi viu.',
      fun_k: 'Funcionament', fun_h: 'Hi ha dies que pesen.<br>No cal explicar-ho tot.',
      cv_aria: 'Mòdul Nuus en 3D. Arrossega la bola per estirar la corda, prem el botó per recollir-la, arrossega el fons per girar-lo.',
      n1b: 'Botó', n1t: 'Recull quan ja t’hagi passat.',
      n2b: 'Corda', n2t: 'Estira quan vulguis fer visible la teva càrrega.',
      per_k: 'Personalitza', per_h: 'I si el vols<br>fer teu?', per_p: 'Arrossega una xinxeta i clava-la al suro. Per treure-la, treu-la fora.',
      pins_aria: 'Xinxetes disponibles', pins_clear: 'Treure-les totes',
      hint: 'Arrossega la bola',
      shop_k: 'Comprar', shop_h: 'Tria quants mòduls necessites.',
      mod1: '1 mòdul', mod2: '2 mòduls', mod3: '3 mòduls', mod4: '4 mòduls', custom: 'Personalitza',
      minus: 'Treure un mòdul', plus: 'Afegir un mòdul',
      tiers_p: 'Tria quants mòduls vols. Com més en demanis, menys pagues per cadascun.',
      buy: 'Comprar', buy_p: 'Inclou l’accés als portals d’aprenentatge.',
      each: '{p} cada mòdul', disc_on: 'Descompte per quantitat: −{d} %', disc_off: 'A partir de 5 mòduls, cadascun surt més barat.',
      co_k: 'La teva comanda', co_h: 'Com vols pagar', co_sum: '{n} · {t}',
      co_card: 'Targeta', co_bizum: 'Bizum', co_paypal: 'PayPal', co_apple: 'Apple Pay',
      co_demo: 'És una demostració: no es demana cap targeta ni es cobra res.',
      co_pay: 'Pagar {t}', co_wait: 'Processant…', co_close: 'Tancar',
      ok_k: 'Comanda feta', ok_h: 'Gràcies.<br>El teu Nuus ja és en camí.', ok_p: 'Amb la teva compra s’obren els tres portals d’aprenentatge.', ok_go: 'Entrar als portals',
      ctx_k: 'La teva compra', ctx_h: 'Tres llocs. Tres maneres de parlar.', ctx_p: 'Els portals d’aprenentatge ja són oberts.',
      c1: 'Casa', c1p: 'Per al que no es diu a taula.', c2: 'Oficina', c2p: 'Per al que no cap en un correu.', c3: 'Escola', c3p: 'Per posar nom al que sento.', enter: 'Entrar →',
      nl_k: 'Newsletter', nl_p: 'Subscriu-te a la nostra newsletter per rebre informació sobre novetats i propers esdeveniments.', nl_ph: 'Correu electrònic', nl_b: 'Unir-me', nl_toast: 'La newsletter encara no està connectada.',
      f_us: 'Nosaltres', f_about: 'Sobre Nuus', f_prod: 'Productes', f_buy: 'Compra',
      f_sup: 'Suport', f_ret: 'Canvis i devolucions', f_faq: 'Preguntes freqüents', f_ship: 'Enviaments internacionals',
      f_leg: 'Legal', f_l1: 'Avís legal', f_l2: 'Política de privacitat', f_l3: 'Termes i condicions',
      f_con: 'Contacte', f_addr: 'Carrer dels Pins, 47, 08003<br>Barcelona, Espanya', f_base: 'Projecte transversal · Elisava',
      title: 'Nuus · entendre’ns millor',
      lang: 'Idioma'
    },
    en: {
      nav_mat: 'Material', nav_fun: 'How it works', nav_per: 'Customise', nav_apr: 'Learn', nav_buy: 'Buy',
      hero_q: 'Do you find it hard<br>to say how you feel?',
      hero_l2: 'Sometimes we know.<br>But we don’t know how to say it.',
      d1: 'find it hard to show vulnerability.',
      d2: 'feel ashamed when talking about their feelings.',
      d3: 'never talk to their friends about negative feelings.',
      d_hint: 'Pick a figure',
      d_aria: 'Thousands of particles gathering into a figure; the coloured part is the percentage of the figure.',
      s1: 'But what happens to everything we don’t say?',
      s2: 'Emotional load can be cumulative, variable, subjective and invisible.',
      s3: 'What if you could change it?',
      slogan: 'Understanding each other better, to relate better.',
      idea_k: 'The idea',
      idea_1: 'Some things are felt long before they can be said. Nuus keeps them in sight, without making anyone explain themselves.',
      idea_2: 'A cork cube, a button and a cord. Pull it when you want to make your load visible. Let it back in when it has passed. In between, there is room to talk.',
      idea_3: 'A home, a classroom, an office: three different rhythms and the same need to be able to say how you are.',
      mat_k: 'Material', mat_h: 'Cork, because it is natural, warm and can be personalised.',
      m1k: 'Natural', m1h: 'It comes from the bark.', m1p: 'Cork is harvested from the bark of the cork oak, and the tree keeps standing. A living material for an object that stays at home.',
      m2k: 'Warm', m2h: 'Pleasant to the touch.', m2p: 'Light, quiet and soft. An object that keeps the room company without drawing attention until it is needed.',
      m3k: 'Customisable', m3h: 'Pin whatever you like.', m3p: 'Cork takes pins. Place them and change them when the day, the home or the people in it change.',
      fun_k: 'How it works', fun_h: 'Some days weigh a lot.<br>You don’t have to explain everything.',
      cv_aria: 'Nuus module in 3D. Drag the ball to pull the cord, press the button to retract it, drag the background to rotate.',
      n1b: 'Button', n1t: 'Retract it when it has passed.',
      n2b: 'Cord', n2t: 'Pull it when you want to make your load visible.',
      per_k: 'Customise', per_h: 'What if you<br>made it yours?', per_p: 'Drag a pin and push it into the cork. To remove it, drag it outside.',
      pins_aria: 'Available pins', pins_clear: 'Remove all',
      hint: 'Drag the ball',
      shop_k: 'Buy', shop_h: 'Choose how many modules you need.',
      mod1: '1 module', mod2: '2 modules', mod3: '3 modules', mod4: '4 modules', custom: 'Custom',
      minus: 'Remove a module', plus: 'Add a module',
      tiers_p: 'Choose how many modules you want. The more you order, the less you pay for each.',
      buy: 'Buy', buy_p: 'Includes access to the learning portals.',
      each: '{p} per module', disc_on: 'Quantity discount: −{d} %', disc_off: 'From 5 modules, each one costs less.',
      co_k: 'Your order', co_h: 'How would you like to pay', co_sum: '{n} · {t}',
      co_card: 'Card', co_bizum: 'Bizum', co_paypal: 'PayPal', co_apple: 'Apple Pay',
      co_demo: 'This is a demo: no card is requested and nothing is charged.',
      co_pay: 'Pay {t}', co_wait: 'Processing…', co_close: 'Close',
      ok_k: 'Order placed', ok_h: 'Thank you.<br>Your Nuus is on its way.', ok_p: 'Your purchase opens the three learning portals.', ok_go: 'Enter the portals',
      ctx_k: 'Your purchase', ctx_h: 'Three places. Three ways to talk.', ctx_p: 'The learning portals are now open.',
      c1: 'Home', c1p: 'For what isn’t said at the table.', c2: 'Office', c2p: 'For what doesn’t fit in an email.', c3: 'School', c3p: 'To put a name to what I feel.', enter: 'Enter →',
      nl_k: 'Newsletter', nl_p: 'Subscribe to our newsletter to get news and upcoming events.', nl_ph: 'Email', nl_b: 'Join', nl_toast: 'The newsletter is not connected yet.',
      f_us: 'About us', f_about: 'About Nuus', f_prod: 'Products', f_buy: 'Buy',
      f_sup: 'Support', f_ret: 'Returns and exchanges', f_faq: 'FAQ', f_ship: 'International shipping',
      f_leg: 'Legal', f_l1: 'Legal notice', f_l2: 'Privacy policy', f_l3: 'Terms and conditions',
      f_con: 'Contact', f_addr: 'Carrer dels Pins, 47, 08003<br>Barcelona, Spain', f_base: 'Transversal project · Elisava',
      title: 'Nuus · understanding each other better',
      lang: 'Language'
    }
  };

  let saved = null;
  try { saved = localStorage.getItem('nuus-lang'); } catch (e) {}
  const fromBrowser = () => {
    for (const l of (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'es'])) {
      const c = String(l).toLowerCase().slice(0, 2);
      if (LANGS.includes(c)) return c;
    }
    return 'es';
  };
  const lang = LANGS.includes(saved) ? saved : fromBrowser();
  const dict = D[lang];
  const t = (k, v) => { let s = dict[k] != null ? dict[k] : (D.es[k] != null ? D.es[k] : k); if (v) for (const x in v) s = s.split('{' + x + '}').join(v[x]); return s; };

  document.documentElement.lang = lang;
  document.title = t('title');
  document.querySelectorAll('[data-L]').forEach(el => { el.innerHTML = t(el.dataset.l); });
  document.querySelectorAll('[data-La]').forEach(el => el.dataset.la.split(';').forEach(p => { const [a, k] = p.split(':'); el.setAttribute(a.trim(), t(k.trim())); }));
  document.querySelectorAll('.lang button').forEach(b => {
    b.classList.toggle('on', b.dataset.lang === lang);
    b.addEventListener('click', () => { try { localStorage.setItem('nuus-lang', b.dataset.lang); } catch (e) {} location.reload(); });
  });
  window.NUUS_LANG = lang;
  window.NT = t;
})();
