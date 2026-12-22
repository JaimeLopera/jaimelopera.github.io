"use strict";

/* ==========================================================
   Cambio de idioma ES / EN
   - Español es el idioma "original" del HTML.
   - Cada clave de abajo es el texto exacto en español y su
     valor es la traducción al inglés.
   - Si cambias un texto en español en el HTML, cambia también
     la clave aquí (si no, esa frase se quedará en español).
   ========================================================== */

const CLAVE_IDIOMA = "idioma";

const traducciones = {
    "¿Necesitas una web?": "Need a website?",
    "Convierto diseños de Figma o hechos con IA en webs de verdad, y hago webs para restaurantes y otros negocios. Desde 80 $, por Fiverr.": "I turn Figma or AI-made designs into real websites, and build sites for restaurants and other businesses. From $80, on Fiverr.",
    "Ver servicios y demos": "See services and demos",
    "Fixer:": "Fixer:",
    "un asistente al que le hablo desde cualquier página: entiende la voz, contesta con mis datos y apunta lo que le pido.": "an assistant I can talk to from any page: it understands speech, answers using my data and logs whatever I ask.",
    "Diseño y programo webs a medida para negocios y proyectos: desde una landing hasta la web completa. Se contrata a través de Fiverr.": "I design and build custom websites for businesses and projects, from a landing page to a full site. Hired through Fiverr.",
    "Para cualquier otro proyecto": "For any other project",
    "¿Necesitas otra web?": "Need a different website?",
    "Los dos servicios de arriba son los que tengo de ejemplo, pero hago webs para cualquier negocio: una tienda pequeña, un portfolio, una landing para un evento… Cuéntame qué necesitas y te preparo una oferta a medida.": "The two services above are the ones I have examples of, but I build websites for any business: a small shop, a portfolio, a landing page for an event… Tell me what you need and I'll put together a custom offer.",
    "Escríbeme en Fiverr": "Message me on Fiverr",
    "Contactar": "Get in touch",
    "¿Solo haces webs de restaurantes?": "Do you only build restaurant websites?",
    "No. Son los ejemplos que tengo publicados, pero hago webs para cualquier negocio o proyecto. Escríbeme y te preparo una oferta a medida en Fiverr.": "No. Those are the examples I have published, but I build websites for any business or project. Message me and I'll send you a custom offer on Fiverr.",
    "Asador a la brasa, cálido y con carácter": "A wood-fire grill, warm and full of character",
    "Cocina mediterránea con terraza, luminosa": "A bright Mediterranean kitchen with a terrace",
    "Portada de la demo Ardenta": "Ardenta demo homepage",
    "Portada de la demo Parravia": "Parravia demo homepage",
    "La carta de la demo Ardenta, con los platos y sus fotos": "The Ardenta demo's menu, with its dishes and photos",
    "Webs por encargo": "Custom websites",
    "Pago protegido por Fiverr": "Payment protected by Fiverr",
    "Todo por mensaje": "Everything by message",
    "Tu web, en tu dominio": "Your website, on your domain",
    "Código a medida, sin constructores": "Custom code, no page builders",
    "Para diseñadores y startups": "For designers and startups",
    "Para restaurantes, bares y cafeterías": "For restaurants, bars and cafés",
    "Desde 80 $": "From $80",
    "Me pasas tu diseño, de Figma o hecho con IA, y te devuelvo una web de verdad: programada a medida, responsive y lista para publicar.": "You send me your design, from Figma or made with AI, and I hand back a real website: custom-coded, responsive and ready to publish.",
    "Fiel a tu diseño, píxel a píxel": "Faithful to your design, pixel by pixel",
    "Adaptada a móvil, tableta y ordenador": "Works on mobile, tablet and desktop",
    "HTML, CSS y JavaScript, sin WordPress ni constructores": "HTML, CSS and JavaScript, no WordPress or page builders",
    "Código ordenado, accesible y fácil de mantener": "Clean, accessible code that is easy to maintain",
    "Una web rápida para que tus clientes vean la carta y reserven desde el móvil.": "A fast website so your customers can see the menu and book from their phone.",
    "Carta fácil de leer en el móvil": "Menu that is easy to read on mobile",
    "Horario, mapa y botón de WhatsApp": "Opening hours, map and WhatsApp button",
    "Código QR para la carta, gratis": "Free QR code for the menu",
    "Publicada en tu propio dominio": "Published on your own domain",
    "Demos": "Demos",
    "Tres webs de ejemplo, con estilos muy distintos, para que veas cómo trabajo.": "Three sample websites in very different styles, so you can see how I work.",
    "Landing de una app, de Figma a web": "An app landing page, from Figma to website",
    "Abrir demo →": "Open demo →",
    "Portada de la demo Lumen": "Lumen demo homepage",
    "Preguntas frecuentes": "Frequently asked questions",
    "¿Necesito tener el diseño hecho?": "Do I need to have the design ready?",
    "Para «De Figma a web», sí: me pasas tu diseño, de Figma o hecho con una IA. Para restaurantes no hace falta; parto de tu carta, tus fotos y tu estilo.": "For “Figma to website”, yes: you send me your design, from Figma or made with AI. For restaurants you don't; I start from your menu, your photos and your style.",
    "¿Quién paga el dominio y el alojamiento?": "Who pays for the domain and hosting?",
    "Tú, y quedan a tu nombre. Así la web es tuya desde el primer día.": "You do, and they are in your name. That way the website is yours from day one.",
    "¿Cuánto tarda?": "How long does it take?",
    "Depende del paquete. El plazo exacto aparece en cada servicio de Fiverr antes de contratar.": "It depends on the package. The exact delivery time is shown on each Fiverr service before you order.",
    "¿Puedo pedir cambios?": "Can I ask for changes?",
    "Sí. Cada paquete incluye revisiones y, si necesitas más, se pueden añadir como extra.": "Yes. Every package includes revisions, and you can add more as an extra.",
    "¿Y los textos legales?": "What about the legal texts?",
    "La política de privacidad y los términos los aporta tu negocio; yo los coloco en la web.": "Your business provides the privacy policy and terms; I add them to the website.",
    "¿Hacemos videollamada?": "Do we need a video call?",
    "No hace falta: todo se habla por mensaje en Fiverr, y así queda por escrito lo que acordamos.": "No need: we talk everything through by message on Fiverr, so what we agree is in writing.",
    "¿Tienes una web en mente?": "Got a website in mind?",
    "Ver mi perfil de Fiverr": "See my Fiverr profile",
    "Ver mis servicios": "See my services",
    "Cómo funciona": "How it works",
    "El pago y las entregas van por Fiverr, así que tu dinero está protegido hasta que recibes la web.": "Payment and delivery go through Fiverr, so your money is protected until you receive the website.",
    "Me escribes": "You message me",
    "Por Fiverr, con tu diseño o lo que necesitas. Todo por mensaje.": "On Fiverr, with your design or what you need. Everything by message.",
    "La programo": "I build it",
    "HTML, CSS y JavaScript, adaptada a móvil, tableta y ordenador.": "HTML, CSS and JavaScript, working on mobile, tablet and desktop.",
    "La revisas": "You review it",
    "Te paso un enlace de prueba y ajusto lo que haga falta.": "I send you a preview link and adjust whatever is needed.",
    "Se publica": "It goes live",
    "En tu propio dominio y a tu nombre.": "On your own domain and in your name.",
    "Servicios": "Services",
    "De Figma a web": "Figma to website",
    "Web para restaurantes": "Restaurant websites",
    "Contratar en Fiverr": "Hire on Fiverr",
    "Ver demo": "View demo",
    "Un diseño de Figma convertido en una web en ordenador y móvil": "A Figma design turned into a website on desktop and mobile",
    "¿Necesitas una web?": "Need a website?",
    "Convierto tu diseño en una web de verdad y hago webs a medida.": "I turn your design into a real website and build custom sites.",
    "Sección de la historia del chef en la portada": "The chef's story section on the homepage",
    "Nuestra historia": "Our story",
    "Portada de Hotaru en el móvil": "Hotaru homepage on mobile",
    "Carta de invierno con los dos menús degustación": "Winter menu with the two tasting menus",
    "La carta": "The menu",
    "Platos de temporada": "Seasonal dishes",
    "Platos de la temporada de invierno": "Dishes from the winter season",
    "Carta de invierno en el móvil": "Winter menu on mobile",
    "Carta en el móvil": "Menu on mobile",
    "Tarjetas de los menús de invierno con sus precios": "Winter menu cards with their prices",
    "Menús de invierno": "Winter menus",
    "Captura ampliada": "Enlarged screenshot",
    "Anterior": "Previous",
    "Siguiente": "Next",
    /* ---------- Dashboard (dic 2026: bot de Telegram) ---------- */
    "Un dashboard y un bot de Telegram con IA que uso cada día.": "A dashboard and an AI Telegram bot that I use every day.",
    "Aprendo construyendo cosas que uso de verdad: un dashboard y un bot para organizar mi semana y mis finanzas, unas notas de todo lo que estudio y webs que diseño antes en Figma. La IA la uso como una herramienta más, entendiendo lo que hace.": "I learn by building things I actually use: a dashboard and a bot to organise my week and my money, notes on everything I study, and websites I design in Figma first. I use AI as one more tool, understanding what it does.",
    "Una web app privada y un bot de Telegram que uso cada día para organizar mi semana, mis proyectos y mi dinero.": "A private web app and a Telegram bot I use every day to organise my week, my projects and my money.",
    "Las páginas Hoy, Semana, Finanzas y Encargos del dashboard, junto a la app en el móvil y el bot de Telegram": "The dashboard's Today, Week, Finance and Commissions pages, with the mobile app and the Telegram bot",
    "Página Hoy del dashboard": "The dashboard's Today page",
    "Hoy me dice qué toca ahora y cuánto le queda, y junta el resto del día, las tareas, las entregas de la semana y cómo van mis proyectos de Obsidian.": "Today tells me what's on right now and how long is left, and brings together the rest of the day, my tasks, the week's deadlines and how my Obsidian projects are going.",
    "Mensaje de la mañana del bot de Telegram": "The Telegram bot's morning message",
    "Un bot que me escribe a las 7:30": "A bot that messages me at 7:30",
    "Cada mañana me llega por Telegram el plan, las tareas, lo que se acerca y cómo voy de dinero. Le escribo «1,20 de café» o «examen de mates el 20» y lo apunta, con un botón para deshacer.": "Every morning Telegram sends me the plan, my tasks, what's coming up and how my money is doing. I write \"1.20 on coffee\" or \"maths exam on the 20th\" and it logs it, with a button to undo.",
    "Página Semana con el plan generado": "Week page with the generated plan",
    "Una semana que se adapta": "A week that adapts",
    "Con mis exámenes, entregas y compromisos puntuales, la IA reparte la semana. Si le digo que ya he entregado algo, reorganiza el día; lo que ya ha pasado no se toca.": "From my exams, deadlines and one-off appointments, the AI plans out the week. If I tell it I've already handed something in, it reorganises the day; what has already happened is never touched.",
    "Página de finanzas con el objetivo de ahorro y los gráficos": "Finance page with the savings goal and the charts",
    "Dinero con un objetivo": "Money with a goal",
    "Gastos e ingresos escritos como hablo, gráficos dibujados sin librerías y un objetivo de ahorro que solo cuenta el porcentaje de lo que gano trabajando.": "Expenses and income written the way I talk, charts drawn without libraries and a savings goal that only counts a percentage of what I earn from work.",
    "Dashboard instalado como app en el móvil": "Dashboard installed as an app on the phone",
    "Instalado como app": "Installed as an app",
    "En el móvil se instala en la pantalla de inicio y se maneja con una barra inferior; en el ordenador, con menú lateral y atajos de teclado.": "On the phone it installs on the home screen and works with a bottom bar; on the computer, with a side menu and keyboard shortcuts.",
    "El dashboard personal en el ordenador, en el móvil y su bot de Telegram": "The personal dashboard on the computer, on the phone and its Telegram bot",
    "Web app privada y bot de Telegram para organizar mi día, mi semana, mis proyectos y mi dinero. Sin frameworks, con Supabase y Gemini de Google como IA por detrás.": "A private web app and Telegram bot to organise my day, my week, my projects and my money. No frameworks, with Supabase and Google's Gemini as the AI behind it.",
    "JavaScript, Supabase, PostgreSQL, Gemini, Telegram y Vercel": "JavaScript, Supabase, PostgreSQL, Gemini, Telegram and Vercel",
    "Todas las partes del dashboard con datos de ejemplo": "Every part of the dashboard with sample data",
    "Quería tener en un solo sitio lo que tengo que hacer cada día, mis entregas, mis proyectos y mis gastos, desde el ordenador y desde el móvil, y sin pagar nada por ello. La primera versión era una web que acababa sin abrir, así que la rehice alrededor de un bot de Telegram que me escribe él a mí.": "I wanted what I have to do each day, my deadlines, my projects and my expenses in one place, on my computer and my phone, without paying anything for it. The first version was a website I ended up not opening, so I rebuilt it around a Telegram bot that messages me instead.",
    "Bot de Telegram:": "Telegram bot:",
    "un resumen cada mañana a las 7:30 y otro el domingo por la noche; apunta gastos, ingresos, exámenes, tareas y notas escritos como hablo, con botón para deshacer, y reorganiza el día si le digo que ya he entregado algo.": "a summary every morning at 7:30 and another on Sunday evening; it logs expenses, income, exams, tasks and notes written the way I talk, with an undo button, and reorganises the day if I tell it I've handed something in.",
    "Hoy:": "Today:",
    "lo que toca ahora con su cuenta atrás, el resto del día, las tareas, las entregas de la semana y el progreso de mis proyectos.": "what's on now with its countdown, the rest of the day, my tasks, the week's deadlines and my projects' progress.",
    "Semana:": "Week:",
    "exámenes, entregas y compromisos puntuales; con eso la IA genera el plan de la semana.": "exams, deadlines and one-off appointments; from those the AI builds the week's plan.",
    "Finanzas:": "Finance:",
    "movimientos con búsqueda, filtros, edición con deshacer, gráficos dibujados sin librerías y un objetivo de ahorro.": "transactions with search, filters, editing with undo, charts drawn without libraries and a savings goal.",
    "Encargos:": "Commissions:",
    "un tablero para webs por encargo, separado de las finanzas personales (de momento, en vista previa).": "a board for commissioned websites, kept apart from my personal finances (a preview for now).",
    "HTML, CSS y JavaScript sin frameworks, desplegado en Vercel desde GitHub e instalable como app en el móvil.": "HTML, CSS and JavaScript with no frameworks, deployed to Vercel from GitHub and installable as an app on the phone.",
    "Supabase, con login por correo, PostgreSQL con RLS en todas las tablas y seis Edge Functions en Deno.": "Supabase, with email login, PostgreSQL with RLS on every table and six Edge Functions on Deno.",
    "Bot:": "Bot:",
    "un webhook de Telegram a una Edge Function, y pg_cron que cada 15 minutos decide si toca mandar algo.": "a Telegram webhook to an Edge Function, plus pg_cron checking every 15 minutes whether something needs sending.",
    "Obsidian:": "Obsidian:",
    "un script en mi PC sube el progreso de los proyectos de mis notas y baja las notas que le mando al bot.": "a script on my PC uploads my projects' progress from my notes and downloads the notes I send to the bot.",
    "Las claves de la IA, de Gmail y de Telegram se guardan como secretos en Supabase y nunca llegan al navegador.": "The AI, Gmail and Telegram keys are stored as secrets in Supabase and never reach the browser.",
    "Cuando vi que no abría la web cada día, quité lo que no usaba (el correo y el temporizador) y llevé lo importante al bot, que me escribe sin que yo tenga que entrar.": "When I saw I wasn't opening the site every day, I removed what I didn't use (email and the timer) and moved what mattered to the bot, which messages me without me having to log in.",
    "Cada mensaje del bot queda registrado, así que cualquier cosa que apunta se puede deshacer con un botón.": "Every bot action is logged, so anything it records can be undone with one button.",
    "El plan se genera en dos pasos, primero la estrategia y luego cada día, para no pasarse del límite de tokens; lo que ya ha pasado no se reescribe.": "The plan is generated in two steps, strategy first and then each day, to stay within the token limit; what has already happened is never rewritten.",
    "Mis notas de Obsidian no se suben a ningún sitio: solo viaja a la base de datos el progreso de cada proyecto.": "My Obsidian notes aren't uploaded anywhere: only each project's progress goes to the database.",
    "Página Hoy con lo que toca ahora y el resto del día": "Today page with what's on now and the rest of the day",
    "Hoy": "Today",
    "Bot de Telegram": "Telegram bot",
    "Plan semanal generado por la IA y compromisos puntuales": "Weekly plan generated by the AI, with one-off appointments",
    "Semana": "Week",
    "Finanzas con el objetivo de ahorro y los gráficos": "Finance with the savings goal and the charts",
    "Página Hoy en el móvil": "Today page on the phone",
    "Tablero de webs por encargo en vista previa": "Board for commissioned websites, in preview",
    "Encargos": "Commissions",
    /* ---------- Dashboard (11 dic 2026: Físico, Encargos reales, mediodía y cierre) ---------- */
    "un resumen corto a las 7:30, un repaso a mediodía, el cierre del día por la noche y un resumen el domingo; apunta gastos, ingresos, exámenes, tareas y notas escritos como hablo, con botón para deshacer, y rehace el plan él solo cuando apunto algo nuevo, entrego algo o le digo que hoy no hay clase.": "a short summary at 7:30, a midday check-in, a wrap-up at night and a recap on Sundays; it logs expenses, income, exams, tasks and notes written the way I talk, with an undo button, and rebuilds the plan on its own when I add something new, hand something in or tell it there's no class today.",
    "lo que toca ahora con su cuenta atrás, el resto del día, las tareas, las entregas de la semana, el progreso de mis proyectos, los pasos y las prácticas de autoescuela.": "what's on now with its countdown, the rest of the day, my tasks, the week's deadlines, my projects' progress, my steps and my driving lessons.",
    "exámenes, entregas y compromisos puntuales; con eso la IA genera el plan, que se consulta día a día con un selector.": "exams, deadlines and one-off appointments; from those the AI builds the plan, which I browse day by day with a selector.",
    "todo en una pantalla: movimientos con búsqueda, filtros y edición con deshacer, gráficos dibujados sin librerías y un objetivo de ahorro.": "everything on one screen: transactions with search, filters and editing with undo, charts drawn without libraries and a savings goal.",
    "un tablero por estados para mis webs por encargo, separado de las finanzas personales. Los pedidos de Fiverr entran solos desde el correo y, al cobrarlos, el ingreso pasa a Finanzas.": "a status board for my commissioned websites, kept apart from my personal finances. Fiverr orders come in automatically from my email and, once paid, the income moves to Finance.",
    "Físico:": "Fitness:",
    "los pasos del iPhone con el día de hoy, ayer, medias, racha, récords y una gráfica semanal que se recorre con flechas.": "my iPhone steps with today, yesterday, averages, streak, records and a weekly chart you can browse with arrows.",
    "iPhone:": "iPhone:",
    "las entregas, exámenes y citas salen solas en la app Calendario con sus avisos, y una automatización de Atajos manda los pasos sola a lo largo del día.": "deadlines, exams and appointments show up on their own in the Calendar app with reminders, and a Shortcuts automation sends my steps automatically throughout the day.",
    "Frontend:": "Frontend:",
    "Backend:": "Backend:",
    "Supabase, con login por correo, PostgreSQL con RLS en todas las tablas y diez Edge Functions en Deno.": "Supabase, with email login, PostgreSQL with RLS on every table and ten Edge Functions on Deno.",
    "un Google Apps Script lee Gmail; la IA resume lo importante y reconoce los correos de pedidos de Fiverr.": "a Google Apps Script reads Gmail; the AI summarises what matters and spots Fiverr order emails.",
    "Calendario:": "Calendar:",
    "Atajos:": "Shortcuts:",
    "una automatización del iPhone lee los pasos de Salud y los manda a una Edge Function con una clave. Los pasos de un día solo pueden subir, así que si el móvil está bloqueado y llega un 0, se conserva el dato bueno.": "an iPhone automation reads my steps from Health and sends them to an Edge Function with a key. A day's steps can only go up, so if the phone is locked and a 0 comes in, the correct figure is kept.",
    "una Edge Function genera un calendario iCalendar (.ics) al que se suscribe el iPhone, protegido con una clave en la dirección.": "an Edge Function generates an iCalendar (.ics) feed the iPhone subscribes to, protected by a key in the URL.",
    "El mensaje de la mañana es corto a propósito: el plan hora por hora lo pido con /plan o con un botón.": "The morning message is short on purpose: I ask for the hour-by-hour plan with /plan or a button.",
    "De Fiverr solo leo los correos oficiales de pedido: la IA dice qué ha pasado (pedido nuevo, entregado, completado…) y el código mueve el encargo, lo pone en el calendario y apunta el cobro.": "From Fiverr I only read the official order emails: the AI says what happened (new order, delivered, completed…) and the code moves the commission, adds it to the calendar and records the payment.",
    "Las clases son fijas y ninguna tarea puede quitarlas. Si un día no hay clase o cambia de hora, ese hueco lo recalcula el código y no la IA, así que el plan nunca se salta una clase por error.": "Classes are fixed and no task can replace them. If a class is cancelled or moved, the code recalculates that slot, not the AI, so the plan never skips a class by mistake.",
    "Página Hoy con las tareas, los proyectos, los pasos y las prácticas de autoescuela": "Today page with tasks, projects, steps and driving lessons",
    "Hoy: proyectos, pasos y autoescuela": "Today: projects, steps and driving lessons",
    "Plan de la semana generado por la IA, con un selector de días": "Weekly plan generated by the AI, with a day selector",
    "Finanzas en una sola pantalla con el objetivo de ahorro y los gráficos": "Finance on a single screen with the savings goal and the charts",
    "Tablero de webs por encargo con sus estados": "Board of commissioned websites by status",
    "Página Físico con los pasos, las medias, la racha y los récords": "Fitness page with steps, averages, streak and records",
    "Físico": "Fitness",
    "Las páginas Hoy, Semana, Finanzas, Encargos y Físico del dashboard, junto a la app en el móvil y el bot de Telegram": "The dashboard's Today, Week, Finance, Commissions and Fitness pages, with the mobile app and the Telegram bot",
    "Hoy me dice qué toca ahora y cuánto le queda, y junta el resto del día, las tareas, las entregas de la semana, cómo van mis proyectos de Obsidian y las prácticas de autoescuela que llevo.": "Today tells me what's on right now and how long is left, and brings together the rest of the day, my tasks, the week's deadlines, how my Obsidian projects are going and how many driving lessons I've had.",
    "Cada mañana me llega por Telegram un resumen corto con lo que se acerca, mis tareas, el correo importante y cómo voy de dinero; a mediodía y por la noche me pregunta qué he hecho. Le escribo «1,20 de café» o «examen de mates el 20» y lo apunta, con un botón para deshacer.": "Every morning Telegram sends me a short summary of what's coming up, my tasks, important email and how my money is doing; at midday and at night it asks what I've done. I write \"1.20 on coffee\" or \"maths exam on the 20th\" and it logs it, with a button to undo.",
    "Con mis exámenes, entregas y compromisos puntuales, la IA reparte la semana alrededor de mis clases. Si apunto algo nuevo o le digo que hoy no hay clase, rehace el día él solo; lo que ya ha pasado no se toca.": "From my exams, deadlines and one-off appointments, the AI plans the week around my classes. If I add something new or tell it there's no class today, it rebuilds the day on its own; what has already happened is never touched.",
    "Gastos e ingresos escritos como hablo, todo en una pantalla y un objetivo de ahorro que solo cuenta un porcentaje de lo que gano trabajando. Los pedidos de Fiverr van solos a Encargos y, al cobrarlos, a Finanzas.": "Expenses and income written the way I talk, all on one screen, and a savings goal that only counts a percentage of what I earn from work. Fiverr orders go straight to Commissions and, once paid, to Finance.",
    "Página Físico con los pasos del iPhone": "Fitness page with my iPhone steps",
    "Los pasos, sin tocar nada": "Steps, hands-free",
    "Una automatización de Atajos del iPhone manda los pasos cada vez que abro una app que uso a diario, así que se actualizan solos sin que yo haga nada. En Físico veo las medias, la racha y los récords, y el bot me dice por la mañana si ayer anduve más o menos que el día anterior.": "A Shortcuts automation on my iPhone sends my steps every time I open an app I use daily, so they update on their own without me doing anything. In Fitness I see my averages, streak and records, and in the morning the bot tells me whether I walked more or less than the day before.",
    "Edge Functions": "Edge Functions",
    "comandos en el bot": "bot commands",
    /* ---------- Proyectos (rediseño) ---------- */
    "Tres proyectos hechos de principio a fin. En cada uno cuento qué problema resuelve y cómo lo hice.": "Three projects built from start to finish. For each one I explain what problem it solves and how I built it.",
    "Web de un restaurante": "Restaurant website",
    "Práctica de Diseño de Interfaces Web: la web de Hotaru, un restaurante japonés de lujo inventado. Diseñé el mockup en Figma y después lo maqueté página a página.":
        "A Web Interface Design assignment: the website for Hotaru, a made-up luxury Japanese restaurant. I designed the mockup in Figma and then built it page by page.",
    "Páginas": "Pages",
    "Home, Team, Menu y Contact": "Home, Team, Menu and Contact",
    "Práctica de Diseño de Interfaces Web en 2º de DAW: la web de un restaurante de lujo. Me inventé Hotaru, un omakase de diez plazas junto a un río en Seki (Japón).":
        "A Web Interface Design assignment in my 2nd year of DAW: a website for a luxury restaurant. I made up Hotaru, a ten-seat omakase by a river in Seki, Japan.",
    "Cuatro páginas: Home, Team, Menu y Contact.": "Four pages: Home, Team, Menu and Contact.",
    "Un mockup antes de programar y la web en inglés.": "A mockup before coding, and the site in English.",
    "Que se viera como un restaurante de lujo de verdad y funcionara en móvil.": "It had to look like a real luxury restaurant and work on mobile.",
    "Con qué": "Tools",
    "HTML y CSS": "HTML and CSS",
    "para el diseño de todas las páginas.": "for the design of every page.",
    "para la web, sin JavaScript.": "for the site, with no JavaScript.",
    "Primero diseñé todo en Figma: la paleta, las fuentes y cada página. Luego lo pasé a código.": "I designed everything in Figma first: the palette, the fonts and every page. Then I turned it into code.",
    "Los colores y las fuentes van en variables CSS, así cambio un tono en un sitio y se aplica en toda la web.": "Colours and fonts live in CSS variables, so I change a shade in one place and it applies across the whole site.",
    "Escribí el CSS con anidación nativa, para que cada bloque se lea igual que el HTML.": "I wrote the CSS with native nesting, so each block reads just like the HTML.",
    "Los tamaños se adaptan con clamp() y luego ajusto con media queries para tablet y móvil.": "Sizes scale with clamp(), and then I fine-tune with media queries for tablet and mobile.",
    "Si el usuario tiene activado reducir el movimiento, la web quita las animaciones.": "If the user has reduced motion turned on, the site removes the animations.",
    "Página del equipo": "Team page",
    "Formulario de reserva": "Booking form",
    "Captura de la portada de la web del restaurante Hotaru": "Screenshot of the Hotaru restaurant homepage",
    "Portada de la web de Hotaru con la barra del restaurante y el río al fondo": "Hotaru homepage with the restaurant counter and the river behind it",
    "Página del equipo con la foto y la historia del jefe de cocina": "Team page with the head chef's photo and story",
    "Página de contacto con el formulario de reserva": "Contact page with the booking form",
    "Índice de proyectos": "Project index",
    "Lista de proyectos": "Project list",
    "Tecnologías": "Tech",
    "Estado": "Status",
    "Contenido": "Content",
    "JavaScript, Supabase, PostgreSQL, Gemini y Vercel": "JavaScript, Supabase, PostgreSQL, Gemini and Vercel",
    "Publicado y en uso cada día": "Live and in daily use",
    "HTML, CSS y Figma": "HTML, CSS and Figma",
    "Markdown, Obsidian y Git": "Markdown, Obsidian and Git",
    "209 notas en 16 bloques": "209 notes in 16 sections",
    "Visitar la web ↗": "Visit the site ↗",
    "Ver el código en GitHub ↗": "View the code on GitHub ↗",
    "Ver las notas en GitHub ↗": "View the notes on GitHub ↗",
    /* ---------- Política de privacidad (nueva versión) ---------- */
    "Qué datos trato, por qué y cómo puedes controlarlos. Explicado sin letra pequeña.": "What data I process, why, and how you can control it. Explained without the small print.",
    "Resumen": "Summary",
    "Esta web no usa cookies de seguimiento, ni analítica, ni publicidad.": "This website uses no tracking cookies, analytics or advertising.",
    "Solo trato datos personales si me escribes por el formulario de contacto, y únicamente para responderte.": "I only process personal data if you write to me through the contact form, and only to reply to you.",
    "No vendo ni cedo tus datos a nadie.": "I don't sell or share your data with anyone.",
    "Quién es el responsable": "Who is responsible",
    "Jaime Lopera Velázquez, persona física, titular de esta web personal sin actividad comercial.": "Jaime Lopera Velázquez, an individual who owns this personal, non-commercial website.",
    "Correo de contacto:": "Contact email:",
    "Qué datos trato": "What data I process",
    "Si usas el formulario de contacto:": "If you use the contact form:",
    "Nombre": "Name",
    "Correo electrónico": "Email address",
    "Asunto, si lo rellenas": "Subject, if you fill it in",
    "Mensaje": "Message",
    "Que has aceptado esta política": "That you have accepted this policy",
    "Te pido solo lo necesario para poder contestarte. No escribas en el mensaje datos sensibles, como datos de salud o ideología.": "I only ask for what I need to reply. Please don't include sensitive data, such as health information or beliefs, in your message.",
    "Para qué los uso": "What I use it for",
    "Para leer tu mensaje, contestarte y, si me escribes por un trabajo o un proyecto, mantener esa conversación.": "To read your message, reply and, if you write about a job or a project, keep that conversation going.",
    "No los uso para enviarte publicidad, no creo perfiles y no tomo decisiones automatizadas con ellos.": "I don't use it to send you advertising, I don't build profiles and I don't make automated decisions with it.",
    "Base legal": "Legal basis",
    "Tu consentimiento (artículo 6.1.a del RGPD), que das al marcar la casilla y enviar el formulario.": "Your consent (Article 6(1)(a) GDPR), which you give by ticking the box and sending the form.",
    "Puedes retirarlo cuando quieras escribiéndome. Retirarlo no afecta a lo que ya se hizo antes con tu consentimiento.": "You can withdraw it at any time by writing to me. Withdrawing it doesn't affect what was already done with your consent.",
    "Quién más los recibe": "Who else receives it",
    "No cedo tus datos a terceros. Para que la web funcione intervienen estos proveedores, que actúan por cuenta propia o como encargados del tratamiento:": "I don't share your data with third parties. These providers are involved in running the website, acting on their own behalf or as data processors:",
    "Formspree": "Formspree",
    ": recibe el formulario y me lo reenvía por correo. Es una empresa de Estados Unidos que protege las transferencias internacionales con cláusulas contractuales tipo aprobadas por la Comisión Europea.": ": receives the form and forwards it to me by email. It is a US company that protects international transfers with Standard Contractual Clauses approved by the European Commission.",
    "Google (Gmail)": "Google (Gmail)",
    ": es mi proveedor de correo, donde recibo tu mensaje y te respondo.": ": my email provider, where I receive your message and reply to you.",
    "GitHub Pages": "GitHub Pages",
    ": aloja esta web. Como cualquier servidor, GitHub registra la dirección IP de quien visita la página por motivos de seguridad. Yo no tengo acceso a esos registros.": ": hosts this website. Like any server, GitHub logs visitors' IP addresses for security purposes. I have no access to those logs.",
    "Algunos de estos servicios guardan datos fuera del Espacio Económico Europeo. Cada uno explica cómo lo hace en su política:": "Some of these services store data outside the European Economic Area. Each one explains how in its own policy:",
    "Seguridad y RGPD de Formspree": "Formspree security and GDPR",
    "Privacidad de Google": "Google privacy",
    "Privacidad de GitHub": "GitHub privacy",
    "Cuánto tiempo los conservo": "How long I keep it",
    "Mientras dure nuestra conversación. Cuando termine, borro el mensaje de mi correo y del panel de Formspree, y en ningún caso lo guardo más de un año.": "For as long as our conversation lasts. When it ends, I delete the message from my inbox and from the Formspree dashboard, and I never keep it for more than a year.",
    "Si me pides que lo borre antes, lo hago.": "If you ask me to delete it sooner, I will.",
    "Almacenamiento en tu navegador": "Storage in your browser",
    "Esta web no usa cookies. Solo guarda en tu navegador, con localStorage, dos preferencias que eliges tú:": "This website uses no cookies. It only stores two preferences that you choose in your browser, using localStorage:",
    "El modo claro u oscuro, cuando pulsas el botón del sol o la luna": "Light or dark mode, when you press the sun or moon button",
    "El idioma, cuando cambias entre ES y EN": "The language, when you switch between ES and EN",
    "No sirven para identificarte ni salen de tu navegador. Al ser preferencias que eliges tú, no necesitan consentimiento. Puedes borrarlas desde los ajustes de tu navegador.": "They can't identify you and never leave your browser. Since they are preferences you choose yourself, they don't require consent. You can delete them in your browser settings.",
    "Las fuentes de letra están alojadas en esta misma web, así que no se carga nada de Google Fonts ni de otros servidores externos.": "Fonts are hosted on this website, so nothing is loaded from Google Fonts or other external servers.",
    "Tus derechos": "Your rights",
    "Puedes pedirme en cualquier momento:": "You can ask me at any time to:",
    "Acceder a tus datos": "Access your data",
    "Corregirlos": "Correct it",
    "Borrarlos": "Delete it",
    "Limitar su uso u oponerte a él": "Restrict or object to its use",
    "Recibirlos en un formato que puedas llevarte a otro sitio": "Receive it in a format you can take elsewhere",
    "Retirar tu consentimiento": "Withdraw your consent",
    "Escríbeme al correo de arriba indicando qué quieres. Te responderé en un plazo máximo de un mes.": "Write to the email above saying what you'd like. I'll reply within one month at most.",
    "Si crees que no he tratado bien tus datos, puedes reclamar ante la": "If you think I haven't handled your data properly, you can complain to the",
    "Agencia Española de Protección de Datos": "Spanish Data Protection Agency (AEPD)",
    "Menores de edad": "Minors",
    "Si tienes menos de 14 años, no uses el formulario de contacto sin el permiso de tu madre, padre o tutor.": "If you are under 14, don't use the contact form without permission from a parent or guardian.",
    "Seguridad": "Security",
    "La web funciona siempre con HTTPS y el formulario se envía cifrado.": "The website always runs over HTTPS and the form is sent encrypted.",
    "Contenido de terceros": "Third-party content",
    "Algunas capturas de proyectos de clase pueden mostrar imágenes de terceros, que se usan solo con fines educativos y sin ánimo de lucro.": "Some screenshots of class projects may show third-party images, used only for educational, non-profit purposes.",
    "Si eres titular de algún contenido y quieres que lo retire, escríbeme y lo quitaré lo antes posible.": "If you own any of this content and want it removed, write to me and I'll take it down as soon as possible.",
    "Cambios en esta política": "Changes to this policy",
    "Si cambio algo importante, lo actualizaré aquí. Última actualización: 11 de noviembre de 2026.": "If I change anything important, I'll update it here. Last updated: 11 November 2026.",
    "Responsable: Jaime Lopera Velázquez. Uso tus datos solo para responderte, con tu consentimiento. El envío pasa por Formspree (EE. UU.). Puedes acceder a tus datos, corregirlos o borrarlos escribiéndome. Más información en la": "Controller: Jaime Lopera Velázquez. I only use your data to reply to you, with your consent. The form is sent through Formspree (USA). You can access, correct or delete your data by writing to me. More information in the",
    "política de privacidad": "privacy policy",
    /* ---------- Común: navbar, footer, títulos ---------- */
    "Inicio": "Home",
    "Experiencia": "Experience",
    "Proyectos": "Projects",
    "Sobre mí": "About me",
    "Contacto": "Contact",
    "Desarrollo web | Granada": "Web development | Granada",
    "Privacidad": "Privacy",
    "Jaime Lopera | Desarrollo web": "Jaime Lopera | Web development",
    "Experiencia y formación — Jaime Lopera": "Experience and education — Jaime Lopera",
    "Contacto — Jaime Lopera": "Contact — Jaime Lopera",
    "Privacidad — Jaime Lopera": "Privacy — Jaime Lopera",
    "Proyectos — Jaime Lopera": "Projects — Jaime Lopera",
    "Sobre mí — Jaime Lopera": "About me — Jaime Lopera",

    /* ---------- index.html ---------- */
    "Hola, soy Jaime · Estudiante de DAW": "Hi, I'm Jaime · DAW student",
    "Diseño y programo webs": "I design and build websites",
    "de la idea a producción.": "from idea to production.",
    "Estudio 2º de": "I'm in my 2nd year of",
    "en Granada. Diseño en Figma, programo con HTML, CSS, JavaScript y PHP, y publico lo que hago.": "in Granada. I design in Figma, code with HTML, CSS, JavaScript and PHP, and ship what I build.",
    "Full-stack": "Full-stack",
    "Front, back y base de datos": "Front end, back end and database",
    "Inglés, ciclo bilingüe": "English, bilingual programme",
    "Donde vivo y estudio": "Where I live and study",
    "Para reclutadores": "For recruiters",
    "Yo, en 30 segundos": "Me, in 30 seconds",
    "Qué hago": "What I do",
    "Webs completas: diseño la interfaz, la maqueto y la conecto a una base de datos.": "Complete websites: I design the interface, build it and connect it to a database.",
    "En producción": "In production",
    "Un dashboard con login, base de datos e IA que uso cada día.": "A dashboard with login, a database and AI that I use every day.",
    "Ver cómo funciona →": "See how it works →",
    "Prácticas en AbroadLink a partir de febrero de 2027. Antes, en Kliché Marketing y Publicidad, maquetando webs.": "Internship at AbroadLink starting February 2027. Before that, at Kliché Marketing y Publicidad, building websites.",
    "Ver experiencia →": "See experience →",
    "2º de DAW bilingüe en el IES Zaidín Vergeles.": "2nd year of bilingual DAW at IES Zaidín Vergeles.",
    "Apuntes públicos": "Public notes",
    "notas técnicas de HTML, CSS, JavaScript, PHP, Python y SQL en GitHub.": "technical notes on HTML, CSS, JavaScript, PHP, Python and SQL on GitHub.",
    "Disponible": "Available",
    "Abierto a proyectos y colaboraciones.": "Open to projects and collaborations.",
    "Escríbeme →": "Get in touch →",
    "Lo que aporto": "What I bring",
    "Por qué contar conmigo": "Why work with me",
    "Cuatro cosas que hago, y dónde puedes comprobarlas.": "Four things I do, and where you can check them.",
    "Termino lo que empiezo": "I finish what I start",
    "Mi dashboard está publicado y lo uso a diario: login, base de datos, IA y despliegue automático.": "My dashboard is live and I use it every day: login, database, AI and automatic deployment.",
    "Ver el caso →": "See the case study →",
    "Diseño antes de programar": "I design before I code",
    "Hago el mockup en Figma, para escritorio y móvil, y después lo paso a código cuidando la accesibilidad.": "I make the mockup in Figma, for desktop and mobile, and then turn it into code with accessibility in mind.",
    "Uso la IA con criterio": "I use AI with judgement",
    "La integro donde aporta, con las claves siempre en el servidor, y tengo un curso de usos profesionales de la IA generativa.": "I build it in where it adds value, always keeping keys on the server, and I hold a course certificate in professional uses of generative AI.",
    "Ver formación →": "See education →",
    "Llevo mis apuntes de desarrollo web en Obsidian y los publico en GitHub, organizados por lenguaje.": "I keep my web development notes in Obsidian and publish them on GitHub, organised by language.",
    "Ver DevNotes →": "See DevNotes →",
    "De la idea a producción": "From idea to production",
    "Diseño": "Design",
    "Mockup en Figma, primero para móvil.": "Figma mockup, mobile first.",
    "Código": "Code",
    "HTML, CSS y JavaScript ordenados, con PHP o Supabase detrás si hace falta.": "Tidy HTML, CSS and JavaScript, with PHP or Supabase behind it when needed.",
    "Publicación": "Shipping",
    "Git y despliegue en GitHub Pages o Vercel.": "Git and deployment to GitHub Pages or Vercel.",
    "Documentación": "Documentation",
    "Un README claro y mis notas al día.": "A clear README and my notes up to date.",
    "Jaime Lopera, estudiante de 2º de DAW en Granada. Diseño y programo webs de la idea a producción.": "Jaime Lopera, 2nd-year DAW student in Granada. I design and build websites from idea to production.",
    "Proyectos propios y de clase. En cada uno cuento qué problema resuelve y cómo lo hice.": "Personal and class projects. For each one I explain the problem it solves and how I built it.",
    "Filtrar proyectos": "Filter projects",
    "Todos": "All",
    "Propios": "Personal",
    "De clase": "Class",
    "Mis apuntes de desarrollo web: 209 notas organizadas por lenguaje, escritas en Obsidian y publicadas en GitHub para tenerlas siempre a mano.": "My web development notes: 209 notes organised by language, written in Obsidian and published on GitHub so they're always at hand.",
    "Conceptos": "Concepts",
    "+10 bloques más · 209 notas": "+10 more sections · 209 notes",
    "¿Tienes un hueco en tu equipo?": "Got a spot on your team?",
    "Hablemos.": "Let's talk.",
    "Estudiante de DAW": "DAW student",
    "Desarrollo web": "Web development",
    "Aprendo construyendo cosas que uso de verdad: un dashboard para mis finanzas y mi semana, unas notas de todo lo que estudio y webs que diseño antes en Figma. La IA la uso como una herramienta más, entendiendo lo que hace.": "I learn by building things I actually use: a dashboard for my money and my week, notes on everything I study, and websites I design in Figma first. I use AI as one more tool, understanding what it does.",
    "Mi dashboard personal": "My personal dashboard",
    "Una web app privada que uso cada día para mis finanzas, mi plan de estudio y mi correo.": "A private web app I use every day for my money, my study plan and my email.",
    "Mi día en una pantalla": "My day on one screen",
    "El inicio me dice qué toca ahora y cuánto le queda, y junta el día completo, el balance del mes, las próximas entregas y un temporizador pomodoro.": "The home page tells me what's on right now and how long is left, and brings together the full day, the month's balance, upcoming deadlines and a pomodoro timer.",
    "Gastos escritos como hablo": "Expenses written the way I talk",
    "Escribo «un eurillo en café» y una Edge Function se lo pasa a Gemini, que devuelve el movimiento con importe y categoría.": "I type “a euro on coffee” and an Edge Function sends it to Gemini, which returns the transaction with its amount and category.",
    "Un plan semanal que se adapta": "A weekly plan that adapts",
    "A partir de mis exámenes y entregas, la IA reparte la semana en dos pasos. Lo que ya ha pasado nunca se reescribe: lo protege el propio JavaScript.": "Based on my exams and deadlines, the AI plans the week in two steps. What has already happened is never rewritten: the JavaScript itself protects it.",
    "También en el móvil": "On mobile too",
    "Mi correo, resumido": "My email, summarised",
    "Un Apps Script lee Gmail y la IA separa lo de las últimas 24 horas en importantes, por responder y el resto.": "An Apps Script reads Gmail and the AI splits the last 24 hours into important, to answer and the rest.",
    "En el ordenador tiene menú lateral y atajos de teclado; en el móvil, una barra inferior para cambiar de sección con el pulgar.": "On a computer it has a sidebar and keyboard shortcuts; on a phone, a bottom bar to switch sections with your thumb.",
    "Resumen del correo": "Email summary",
    "Resumen del correo de las últimas 24 horas": "Summary of the last 24 hours of email",
    "Pantalla de acceso": "Sign-in screen",
    "Acceso": "Sign in",
    "Página de finanzas con el rosco de gastos por categoría": "Finance page with the spending-by-category donut",
    "páginas": "pages",
    "tablas con RLS": "tables with RLS",
    "Ver el caso completo": "See the full case study",
    "Pantalla de inicio del dashboard": "Dashboard home screen",
    "Página de finanzas con gráficos": "Finance page with charts",
    "Plan semanal generado": "Generated weekly plan",
    "Dashboard en el móvil": "Dashboard on mobile",
    "Descargar CV": "Download CV",
    "Estoy haciendo el ciclo de": "I'm doing the",
    "Desarrollo de Aplicaciones Web (DAW) bilingüe": "bilingual Web Application Development (DAW)",
    "Abierto a proyectos": "Open to projects",
    "Prácticas en AbroadLink · 2027": "Internship at AbroadLink · 2027",
    "Ver mis proyectos": "See my projects",
    "Escríbeme": "Get in touch",
    "2º DAW": "2nd-year DAW",
    "Inglés": "English",
    "Lo que he ido aprendiendo en clase y por mi cuenta.": "What I've been learning in class and on my own.",
    "Programación web": "Web programming",
    "Maqueto con HTML y CSS, actualmente formándome en JavaScript, PHP y SQL. También he usado Python.":
        "I build layouts with HTML and CSS, and I'm currently training in JavaScript, PHP and SQL. I've also used Python.",
    "Ver proyectos →": "See projects →",
    "Diseño de interfaces": "Interface design",
    "Antes de programar una web suelo diseñarla en Figma. Así veo antes los problemas y el resultado queda más cuidado.":
        "Before coding a website I usually design it in Figma. That way I spot problems earlier and the result is more polished.",
    "Documento lo que aprendo": "I document what I learn",
    "Llevo mis propias notas de desarrollo web organizadas por lenguaje y herramienta en":
        "I keep my own web development notes, organised by language and tool, in",
    "Visualizar →": "View →",
    "Con qué trabajo": "What I work with",
    "¿Buscas un Desarrollador Junior?": "Looking for a Junior Developer?",

    /* ---------- experiencia.html ---------- */
    "Experiencia y formación": "Experience and education",
    "Dónde he trabajado y qué he estudiado hasta ahora.": "Where I've worked and what I've studied so far.",
    "Febrero 2027": "February 2027",
    "Desarrollador web — AbroadLink": "Web developer — AbroadLink",
    "Granada | Prácticas de Grado · Próximamente": "Granada | Degree work placement · Coming soon",
    "Haré las prácticas de 2º de DAW en AbroadLink, una empresa de traducción de Granada, en el área de desarrollo web.":
        "I'll do my 2nd-year DAW work placement at AbroadLink, a translation company in Granada, in web development.",
    "Mayo 2026": "May 2026",
    "Diseñador web — Kliché Marketing y Publicidad": "Web designer — Kliché Marketing y Publicidad",
    "Granada | Prácticas de Grado": "Granada | Degree work placement",
    "Trabajé en la maquetación de páginas web dentro de una agencia de marketing.":
        "I worked on building web page layouts at a marketing agency.",
    "Formación": "Education",
    "DAW bilingüe (Grado Superior)": "Bilingual DAW (Higher Vocational Degree)",
    "Aquí aprendo desarrollo front-end y back-end, bases de datos y sistemas. Parte de las asignaturas se dan en inglés.":
        "Here I learn front-end and back-end development, databases and systems. Some of the subjects are taught in English.",
    "Bachillerato Tecnológico": "Technological Baccalaureate",
    "Me dio buena base en matemáticas y física, y me ayudó a pensar los problemas con más lógica.":
        "It gave me a solid base in maths and physics, and helped me approach problems more logically.",
    "Cursos y programas": "Courses and programmes",
    "Usos profesionales de la IA generativa": "Professional uses of generative AI",
    "Curso sobre cómo usar herramientas de IA en el trabajo y en programación, y sobre todo cuándo no fiarse de ellas.":
        "A course on how to use AI tools at work and when programming, and above all when not to trust them.",
    "Intercambio juvenil sobre bienestar y salud mental, donde trabajé con gente de otros países.":
        "A youth exchange on wellbeing and mental health, where I worked with people from other countries.",

    /* ---------- proyectos.html ---------- */
    "Mis proyectos": "My projects",
    "Trabajos de clase y proyectos propios. Estoy preparando nuevos proyectos.":
        "Class assignments and personal projects. I'm working on new ones.",
    "Trabajo de clase": "Class assignment",
    "Proyecto propio": "Personal project",
    "Dashboard personal": "Personal dashboard",
    "Qué pedían": "The brief",
    "Cómo lo resolví": "How I solved it",
    "Formulario de contacto": "Contact form",
    "IA (Gemini)": "AI (Gemini)",
    "Web app privada para mis finanzas, mi plan de estudio semanal y mi correo. Sin frameworks, con Supabase y Gemini de Google como IA por detrás.": "A private web app for my money, my weekly study plan and my email. No frameworks, with Google's Gemini as the AI behind it.",
    "Ver caso de estudio": "View case study",
    "Captura del dashboard personal": "Screenshot of the personal dashboard",
    "Cerrar": "Close",
    "Inicio del dashboard con datos de ejemplo": "Dashboard home with sample data",
    "Quería tener en un solo sitio mis gastos, lo que tengo que estudiar cada día y lo importante de mi correo, desde el ordenador y desde el móvil, y sin pagar nada por ello.": "I wanted my expenses, what I need to study each day and the important part of my email in one place, on my computer and my phone, without paying anything for it.",
    "Qué hace": "What it does",
    "Inicio:": "Home:",
    "lo que toca ahora según el plan con su cuenta atrás, el día completo, un temporizador pomodoro, el balance del mes y las próximas entregas.": "what's on now according to the plan with its countdown, the full day, a pomodoro timer, the month's balance and upcoming deadlines.",
    "Finanzas:": "Finance:",
    "movimientos que se apuntan escribiendo como hablas, con búsqueda, filtros, edición con deshacer, gasto medio diario, comparación con el mes anterior y gráficos dibujados sin librerías.": "transactions you log by typing the way you talk, with search, filters, editing with undo, average daily spend, a comparison with last month and charts drawn without libraries.",
    "Plan:": "Plan:",
    "exámenes, entregas y compromisos; con eso la IA genera el plan de la semana.": "exams, deadlines and appointments; from those the AI builds the week's plan.",
    "Correo:": "Email:",
    "resumen de las últimas 24 horas en importantes, por responder y resto.": "a summary of the last 24 hours split into important, to answer and the rest.",
    "Cómo está hecho": "How it's built",
    "HTML, CSS y JavaScript sin frameworks, desplegado en Vercel desde GitHub.": "HTML, CSS and JavaScript without frameworks, deployed to Vercel from GitHub.",
    "Supabase, con login por correo, PostgreSQL con RLS y Edge Functions en Deno.": "Supabase, with email login, PostgreSQL with RLS and Edge Functions on Deno.",
    "IA:": "AI:",
    "Gemini Flash-Lite de Google (con un modelo de Groq de respaldo), al que solo se llama desde las Edge Functions.": "Google's Gemini Flash-Lite (with a Groq model as backup), only ever called from the Edge Functions.",
    "un Google Apps Script lee Gmail y lo expone como una API protegida con clave.": "a Google Apps Script reads Gmail and exposes it as a key-protected API.",
    "Decisiones que tomé": "Decisions I made",
    "Las claves de la IA y de Gmail se guardan como secretos en Supabase y nunca llegan al navegador.": "The AI and Gmail keys are stored as Supabase secrets and never reach the browser.",
    "El plan se genera en dos pasos, primero la estrategia y luego cada día, para no pasarse del límite de tokens.": "The plan is generated in two steps, first the strategy and then each day, to stay within the token limit.",
    "Lo que ya ha pasado no se reescribe: el JavaScript descarta los bloques de la IA que pisan horas pasadas.": "The past is never rewritten: the JavaScript discards any AI blocks that overlap hours already gone.",
    "Cada página tiene su propia hoja de estilos, colgada de la clase del body, para que no se pisen entre ellas.": "Each page has its own stylesheet, scoped to the body class, so they never clash.",
    "Diseño propio y minimalista: cada sección tiene un número y un color que solo aparece como acento, menú lateral en el ordenador, barra inferior en el móvil y atajos de teclado.": "My own minimal design: each section has a number and a colour used only as an accent, a sidebar on desktop, a bottom bar on mobile and keyboard shortcuts.",
    "Finanzas": "Finance",
    "Plan semanal": "Weekly plan",
    "Móvil": "Mobile",
    "Plan semanal generado por la IA": "Weekly plan generated by the AI",
    "Inicio del dashboard en el móvil": "Dashboard home on mobile",
    "Capturas con datos de ejemplo. El repositorio es privado y el acceso a la app está limitado a mi cuenta.": "Screenshots use sample data. The repository is private and access to the app is limited to my account.",
    "Práctica de Diseño de Interfaces Web. Primero hice el mockup en Figma y luego lo pasé a código, intentando que se viera igual que el diseño.":
        "Assignment for Web Interface Design. I first made the mockup in Figma and then turned it into code, trying to make it look just like the design.",
    "Visitar ↗": "Visit ↗",
    "Ver en Github ↗": "View on GitHub ↗",

    /* ---------- sobre-mi.html ---------- */
    "Un poco sobre mí": "A little about me",
    "Quién soy, cómo trabajo y con qué herramientas.": "Who I am, how I work and what tools I use.",
    "Hola, soy Jaime": "Hi, I'm Jaime",
    "Vivo en Granada y estudio el grado superior de": "I live in Granada and I'm studying the higher vocational degree in",
    "DAW bilingüe": "bilingual DAW",
    ". Además, fuera de clase, sigo aprendiendo por mi cuenta: hago mis propios proyectos y voy apuntando todo lo que aprendo en mis notas.":
        ". On top of that, outside class I keep learning on my own: I build my own projects and write down everything I learn in my notes.",
    "He trabajado atendiendo al público y con grupos de gente, y eso me ha enseñado a ser cercano, a escuchar y a organizarme cuando hay prisa. Creo que en un equipo importa tanto saber programar como saber explicar lo que haces.":
        "I've worked serving the public and with groups of people, and that has taught me to be approachable, to listen and to organise myself when things get rushed. I think that in a team, knowing how to code matters as much as knowing how to explain what you do.",
    "Quién soy":
        "Who I am",
    "Soy Jaime, vivo en Granada y estudio el grado superior de Desarrollo de Aplicaciones Web (DAW) en modalidad bilingüe.":
        "I'm Jaime, I live in Granada and I'm studying the higher vocational degree in Web Application Development (DAW), bilingual track.",
    "Vivo en Granada y estudio el grado superior de Desarrollo de Aplicaciones Web (DAW) en modalidad bilingüe.": "I live in Granada and I'm studying the higher vocational degree in Web Application Development (DAW), bilingual track.",
    "2º DAW bilingüe": "2nd year DAW, bilingual",
    "Inglés B2": "English B2",
    "Aprendo por mi cuenta": "I learn on my own",
    "Trato con la gente": "I work well with people",
    "En un equipo": "In a team",
    "Aprendo rápido": "I learn fast",
    "Código ordenado": "Tidy code",
    "Hablo claro": "I speak clearly",
    "Si no sé algo, lo busco, lo pruebo y lo pregunto.": "If I don't know something, I look it up, try it and ask.",
    "Prefiero algo sencillo que se entienda a algo \"listo\" que nadie pueda tocar.": "I prefer something simple that people understand over something \"clever\" nobody can touch.",
    "Aviso pronto si algo no va a llegar a tiempo.": "I flag early if something won't be ready on time.",
    "Lo que más me gusta de esta profesión es poder construir cosas que funcionen de principio a fin: desde la idea y el diseño hasta tenerlas publicadas y a la vista de cualquiera.": "What I like most about this profession is being able to build things that work from start to finish: from the idea and the design to having them published and visible to anyone.",
    "Fuera de clase sigo aprendiendo por mi cuenta. Desarrollo mis propios proyectos, pruebo herramientas nuevas y voy documentando todo lo que aprendo en una base de conocimiento personal, así tengo siempre a mano lo que he visto y puedo repasarlo o compartirlo cuando hace falta.":
        "Outside class I keep learning on my own. I build my own projects, try out new tools and document everything I learn in a personal knowledge base, so I always have what I've seen at hand and can review it or share it when needed.",
    "Antes de dedicarme al desarrollo he trabajado de cara al público y con grupos grandes de personas. Esa experiencia me enseñó a ser cercano, a escuchar de verdad y a mantener la calma y organizarme cuando hay prisa, cosas que ahora aplico al trabajo en equipo.":
        "Before getting into development I worked serving the public and with large groups of people. That experience taught me to be approachable, to really listen, and to stay calm and organised when things get rushed, which I now apply to teamwork.",
    "Creo que en un equipo importa tanto saber programar como saber explicar lo que haces, y por eso cuido tanto el código como la forma de comunicarlo. Busco un lugar donde seguir creciendo, aportar desde el primer día y aprender de gente con más experiencia.":
        "I think that in a team, knowing how to code matters as much as knowing how to explain what you do, which is why I care as much about my code as about how I communicate it. I'm looking for a place where I can keep growing, contribute from day one and learn from more experienced people.",
    "Cómo trabajo": "How I work",
    "Aprendo rápido:": "I learn fast:",
    "si no sé algo, lo busco, lo pruebo y lo pregunto.": "if I don't know something, I look it up, try it out and ask.",
    "Código ordenado:": "Tidy code:",
    "prefiero algo sencillo que se entienda a algo \"listo\" que nadie pueda tocar.":
        "I prefer something simple that can be understood over something \"clever\" that nobody can touch.",
    "Hablo claro:": "I communicate clearly:",
    "aviso pronto si algo no va a llegar a tiempo.": "I give early warning if something isn't going to be ready on time.",
    "Tecnologías": "Technologies",
    "Con las que trabajo más": "The ones I use most",
    "Herramientas": "Tools",
    "Idiomas": "Languages",
    "Español": "Spanish",
    "Nativo": "Native",
    "Parte del ciclo lo cursé en inglés, así que estoy acostumbrado a leer documentación y trabajar en ese idioma.":
        "Part of my course was taught in English, so I'm used to reading documentation and working in that language.",

    /* ---------- contacto.html ---------- */
    "Hablemos": "Let's talk",
    "Para una propuesta de trabajo, una duda sobre algún proyecto o simplemente para saludar.":
        "About a job opportunity, a question about a project, or just to say hi.",
    "Cómo contactarme": "How to reach me",
    "El correo y LinkedIn son lo que más miro. Suelo contestar el mismo día.":
        "Email and LinkedIn are what I check most. I usually reply the same day.",
    "Ubicación": "Location",
    "Granada, España": "Granada, Spain",
    "Correo": "Email",
    "Escribir correo": "Write an email",
    "Copiar correo": "Copy email",
    "Envíame un mensaje": "Send me a message",
    "Nombre *": "Name *",
    "Tu correo *": "Your email *",
    "Asunto": "Subject",
    "Mensaje *": "Message *",
    "He leído y acepto la": "I have read and accept the",
    "política de privacidad": "privacy policy",
    "Enviar mensaje": "Send message",
    "Página no encontrada — Jaime Lopera": "Page not found — Jaime Lopera",
    "Página no encontrada": "Page not found",
    "Esta dirección no existe o ha cambiado de sitio.": "This address doesn't exist or has moved.",
    "Volver al inicio": "Back to home",
    "No se ha podido enviar el mensaje. Inténtalo de nuevo o escríbeme por correo.": "The message could not be sent. Please try again or email me.",
    "Currículum": "Résumé",
    "Descargar CV en PDF": "Download résumé (PDF)",
    "¡Gracias! He recibido tu mensaje y te responderé pronto.": "Thanks! I've received your message and I'll reply soon.",

    /* ---------- privacidad.html ---------- */
    "Política de privacidad": "Privacy policy",
    "Qué datos recojo con el formulario de contacto y qué hago con ellos.":
        "What data I collect with the contact form and what I do with it.",
    "Responsable": "Data controller",
    "Jaime Lopera Velázquez. Puedes escribirme a": "Jaime Lopera Velázquez. You can write to me at",
    "Qué datos recojo": "What data I collect",
    "Solo los que escribes tú en el formulario de contacto:": "Only what you type into the contact form:",
    "Nombre": "Name",
    "Correo electrónico": "Email address",
    "Asunto (si lo rellenas)": "Subject (if you fill it in)",
    "Mensaje": "Message",
    "Para qué los uso": "What I use it for",
    "Únicamente para leer tu mensaje y responderte. No los uso para publicidad, no los vendo y no los cedo a nadie con otros fines.":
        "Only to read your message and reply to you. I don't use it for advertising, I don't sell it and I don't pass it on to anyone for other purposes.",
    "Base legal": "Legal basis",
    "Tu consentimiento, que das al marcar la casilla de aceptación y enviar el formulario.":
        "Your consent, which you give by ticking the acceptance box and submitting the form.",
    "Formspree: el servicio que envía el formulario": "Formspree: the service that sends the form",
    "Esta web no tiene servidor propio, así que el formulario se gestiona con":
        "This website has no server of its own, so the form is handled by",
    "), un servicio externo con sede en Estados Unidos.": "), an external service based in the United States.",
    "Cuando pulsas \"Enviar mensaje\", tus datos pasan por los servidores de Formspree, que me los reenvía por correo. Esto implica una transferencia de datos fuera de la Unión Europea.":
        "When you press \"Send message\", your data goes through Formspree's servers, which forward it to me by email. This involves a transfer of data outside the European Union.",
    "Formspree tiene su propia política de privacidad, que puedes consultar en su web.":
        "Formspree has its own privacy policy, which you can read on its website.",
    "Cuánto tiempo los conservo": "How long I keep it",
    "El tiempo necesario para atender tu mensaje. Después los elimino de mi correo y del panel de Formspree.":
        "Only as long as needed to deal with your message. After that I delete it from my email and from the Formspree dashboard.",
    "Tus derechos": "Your rights",
    "Puedes pedirme acceso, rectificación o eliminación de tus datos escribiéndome al correo de arriba. Si consideras que no los trato bien, puedes reclamar ante la":
        "You can ask me for access to, correction of or deletion of your data by writing to the email address above. If you think I'm not handling it properly, you can lodge a complaint with the",
    "Agencia Española de Protección de Datos": "Spanish Data Protection Agency (AEPD)",

    /* ---------- Atributos (placeholder, alt, aria-label) ---------- */
    "Tu nombre": "Your name",
    "tu@correo.com": "you@email.com",
    "Trabajo, proyecto, saludo...": "Job, project, hello...",
    "Cuéntame...": "Tell me...",
    "Abrir menú": "Open menu",
    "Cambiar a modo oscuro": "Switch to dark mode",
    "Cambiar a modo claro": "Switch to light mode"
};

/* ---------- Utilidades ---------- */

// Quita el selector de emoji (\uFE0F), colapsa espacios y recorta
function normalizar(texto) {
    return texto.replace(/\uFE0F/g, "").replace(/\s+/g, " ").trim();
}

// Diccionario con las claves ya normalizadas
const diccionario = new Map(
    Object.entries(traducciones).map(([es, en]) => [normalizar(es), en])
);

const ATRIBUTOS_TRADUCIBLES = ["placeholder", "alt", "aria-label"];
const originalesTexto = new WeakMap(); // nodo de texto -> texto original en español
let idiomaActual = "es";

/* ---------- Obtener y aplicar Traducciones ---------- */

function obtenerNodosDeTexto() {
    const recorrido = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT, {
        acceptNode(nodo) {
            const padre = nodo.parentElement;
            if (!padre || padre.tagName === "SCRIPT" || padre.tagName === "STYLE") {
                return NodeFilter.FILTER_REJECT;
            }
            return nodo.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
        }
    });

    const nodos = [];
    while (recorrido.nextNode()) nodos.push(recorrido.currentNode);
    return nodos;
}

function traducirTextos(idioma) {
    obtenerNodosDeTexto().forEach((nodo) => {
        if (!originalesTexto.has(nodo)) originalesTexto.set(nodo, nodo.nodeValue);
        const original = originalesTexto.get(nodo);

        const traduccion = idioma === "en" ? diccionario.get(normalizar(original)) : null;
        if (traduccion) {
            // Mantenemos los espacios de los extremos (importante junto a <strong>, <a>...)
            const inicio = original.match(/^\s*/)[0];
            const fin = original.match(/\s*$/)[0];
            nodo.nodeValue = inicio + traduccion + fin;
        } else {
            nodo.nodeValue = original;
        }
    });
}

function traducirAtributos(idioma) {
    document.querySelectorAll("[placeholder], [alt], [aria-label]").forEach((elemento) => {
        // Evitamos sobreescribir el aria-label dinámico del nuevo botón
        if (elemento.id === "lang-toggle") return;

        ATRIBUTOS_TRADUCIBLES.forEach((atributo) => {
            if (!elemento.hasAttribute(atributo)) return;

            const guardado = "data-es-" + atributo;
            if (!elemento.hasAttribute(guardado)) {
                elemento.setAttribute(guardado, elemento.getAttribute(atributo));
            }

            const original = elemento.getAttribute(guardado);
            const traduccion = idioma === "en" ? diccionario.get(normalizar(original)) : null;
            elemento.setAttribute(atributo, traduccion || original);
        });
    });
}

function aplicarIdioma(idioma) {
    idiomaActual = idioma;
    traducirTextos(idioma);
    traducirAtributos(idioma);
    document.documentElement.lang = idioma; // Actualiza el lang del HTML para accesibilidad y SEO
}

/* ---------- Idioma con el que se abre la página ----------
   1. El de la dirección (servicios.html?lang=en), para compartir enlaces en inglés.
   2. El que eligió la persona con el botón.
   3. El de su navegador: español si lo tiene entre sus idiomas; si no, inglés. */

function idiomaInicial() {
    const enDireccion = new URLSearchParams(window.location.search).get("lang");
    if (enDireccion === "es" || enDireccion === "en") {
        try { localStorage.setItem(CLAVE_IDIOMA, enDireccion); } catch (e) {}
        return enDireccion;
    }

    try {
        const guardado = localStorage.getItem(CLAVE_IDIOMA);
        if (guardado === "es" || guardado === "en") return guardado;
    } catch (e) {}

    const idiomas = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "es"];
    return idiomas.some((i) => /^(es|ca|gl|eu)\b/i.test(i)) ? "es" : "en";
}

/* ---------- Inicialización y Lógica del Botón Animado ---------- */

document.addEventListener('DOMContentLoaded', () => {
    const langToggle = document.getElementById('lang-toggle');
    
    // Si no existe el botón en la página (por algún motivo), solo traducimos
    if (!langToggle) {
        aplicarIdioma(idiomaInicial());
        return;
    }

    const labelEs = document.querySelector('.lang-label.es');
    const labelEn = document.querySelector('.lang-label.en');
    
    // 1. Idioma con el que se abre la página
    const guardado = idiomaInicial();

    // 2. Ajusta la animación al cargar la página para que coincida con el idioma guardado
    if (guardado === 'en') {
        langToggle.classList.add('is-en');
        labelEs.classList.remove('active');
        labelEn.classList.add('active');
        langToggle.setAttribute("aria-label", "Cambiar a español");
    } else {
        langToggle.setAttribute("aria-label", "Switch to English");
    }

    // 3. Traduce la página por primera vez
    aplicarIdioma(guardado);

    // 4. Configura el evento click
    langToggle.addEventListener('click', () => {
        langToggle.classList.toggle('is-en');
        
        let nuevoIdioma;
        if (langToggle.classList.contains('is-en')) {
            labelEs.classList.remove('active');
            labelEn.classList.add('active');
            langToggle.setAttribute("aria-label", "Cambiar a español");
            nuevoIdioma = 'en';
        } else {
            labelEn.classList.remove('active');
            labelEs.classList.add('active');
            langToggle.setAttribute("aria-label", "Switch to English");
            nuevoIdioma = 'es';
        }

        // Ejecuta la función de traducción
        aplicarIdioma(nuevoIdioma);
        
        // Guarda la preferencia
        try {
            localStorage.setItem(CLAVE_IDIOMA, nuevoIdioma);
        } catch (error) {
            console.warn("No se pudo guardar el idioma en localStorage");
        }
    });
});