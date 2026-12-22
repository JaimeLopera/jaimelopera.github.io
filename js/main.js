// Lógica de la web personal de Jaime Lopera

document.addEventListener("DOMContentLoaded", () => {

    // 1. Menú hamburguesa en móvil
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const abierto = navLinks.classList.toggle("active");
            menuToggle.classList.toggle("open", abierto);
            menuToggle.setAttribute("aria-expanded", abierto);
        });

        // Esc cierra el menú y devuelve el foco al botón
        document.addEventListener("keydown", (e) => {
            if (e.key !== "Escape" || !navLinks.classList.contains("active")) return;
            navLinks.classList.remove("active");
            menuToggle.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.focus();
        });
    }

    // 2. Formulario de contacto (contacto.html): se envía con Formspree
    const contactForm = document.getElementById("contactForm");
    const formSuccess = document.getElementById("formSuccess");
    const formError = document.getElementById("formError");

if (contactForm) {
    const submitBtn = contactForm.querySelector("button[type='submit']");
    const textoOriginal = submitBtn.textContent;

    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        submitBtn.textContent = "Enviando...";
        submitBtn.disabled = true;
        formError.hidden = true;

        try {
            const respuesta = await fetch("https://formspree.io/f/xgaaddbl", {
                method: "POST",
                headers: { "Accept": "application/json" },
                body: new FormData(contactForm)
            });

            if (!respuesta.ok) {
                throw new Error("Error en el envío");
            }

            contactForm.style.display = "none";
            formSuccess.style.display = "block";
        } catch (error) {
            formError.hidden = false;
            submitBtn.textContent = textoOriginal;
            submitBtn.disabled = false;
        }
    });
}

    // 3. Botón para copiar el correo
    const btnCopiar = document.getElementById("copiarCorreo");

    if (btnCopiar) {
        btnCopiar.addEventListener("click", () => {
            const correo = "loperavelazquezjaime@gmail.com";

            navigator.clipboard.writeText(correo)
                .then(() => {
                    btnCopiar.innerText = "¡Copiado!";
                    setTimeout(() => {
                        btnCopiar.innerText = "Copiar correo";
                    }, 2000);
                })
                .catch(() => {
                    btnCopiar.innerText = "No se pudo copiar";
                });
        });
    }

    // 4. Navbar con borde al hacer scroll
    const navbar = document.querySelector(".navbar");

    const alHacerScroll = () => {
        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 10);
        }
    };

    window.addEventListener("scroll", alHacerScroll, { passive: true });
    alHacerScroll();

    const raiz = document.documentElement;
    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 5. Movimiento ligado al scroll, sin librerías.
    //    Todo sale de la posición de cada pieza: si subes, se deshace igual.
    const escenas = new Map();
    const esMovil = window.matchMedia("(max-width: 868px)");

    // De 0 a 1 entre dos puntos, con arranque y frenada suaves
    const tramo = (valor, desde, hasta) => {
        const x = Math.min(1, Math.max(0, (valor - desde) / (hasta - desde)));
        return x * x * (3 - 2 * x);
    };

    if (!reducirMovimiento && "IntersectionObserver" in window) {
        // a) Portada: el dashboard se presenta en una escena fija
        const cine = document.getElementById("cine");
        if (cine) {
            const escena = cine.querySelector(".cine-escena");
            const pantalla = cine.querySelector(".cine-pantalla");
            const telefono = cine.querySelector(".cine-telefono");
            const [hoy, semana] = pantalla.children;
            const pantallasMovil = [...telefono.children];
            const textos = [...cine.querySelectorAll(".cine-texto")];

            // Las pantallas cambian como en el iPhone: la nueva entra por la derecha
            escenas.set(cine, () => {
                const caja = cine.getBoundingClientRect();
                const alto = escena.offsetHeight;
                const avance = -caja.top / (caja.height - alto);
                const abrir = tramo(-caja.top, -alto * 0.85, alto * 0.12);
                const bot = tramo(avance, 0.26, 0.4);
                const plan = tramo(avance, 0.64, 0.78);

                if (esMovil.matches) {
                    telefono.style.opacity = "";
                    telefono.style.transform = `translateY(${(1 - abrir) * 60}px) scale(${0.82 + abrir * 0.18})`;
                    pantallasMovil[0].style.transform = `translateX(${bot * -30}%)`;
                    pantallasMovil[1].style.transform = `translateX(${(1 - bot) * 100 - plan * 30}%)`;
                    pantallasMovil[2].style.transform = `translateX(${(1 - plan) * 100}%)`;
                } else {
                    const fuera = bot - plan;
                    pantallasMovil[1].style.transform = "";
                    pantalla.style.transform = `translateX(${fuera * -7}%) rotateX(${(1 - abrir) * 26}deg) scale(${0.8 + abrir * 0.2 - fuera * 0.05})`;
                    hoy.style.transform = `translateX(${plan * -30}%)`;
                    semana.style.transform = `translateX(${(1 - plan) * 100}%)`;
                    telefono.style.opacity = tramo(fuera, 0, 0.5);
                    telefono.style.transform = `translateY(${(1 - fuera) * 45}%)`;
                }

                const visibles = [
                    tramo(abrir, 0.6, 1) * (1 - tramo(avance, 0.24, 0.31)),
                    tramo(avance, 0.35, 0.42) * (1 - tramo(avance, 0.62, 0.69)),
                    tramo(avance, 0.73, 0.8)
                ];
                textos.forEach((texto, i) => {
                    texto.style.opacity = visibles[i];
                    texto.style.transform = `translateY(${(1 - visibles[i]) * 14}px)`;
                });
            });
            cine.classList.add("viva");
        }

        // b) Piezas que llegan a su sitio según entran en pantalla.
        //    Las que ya se ven al cargar entran una vez y no dependen del scroll.
        //    Se mide su sitio en la página, que no cambia aunque la pieza se mueva.
        const alturaEnPagina = (pieza) => {
            let y = 0;
            for (let nodo = pieza; nodo; nodo = nodo.offsetParent) y += nodo.offsetTop;
            return y;
        };

        const alLlegar = (selector, mover, { retraso = () => 0, fin = 0.62, yaVisible = 0.9 } = {}) => {
            document.querySelectorAll(selector).forEach((pieza, i) => {
                if (alturaEnPagina(pieza) < window.innerHeight * yaVisible) {
                    pieza.classList.add("entra");
                    return;
                }

                escenas.set(pieza, () => {
                    const alto = window.innerHeight;
                    const arriba = alturaEnPagina(pieza) - window.scrollY;
                    const queda = document.documentElement.scrollHeight - alto - window.scrollY;
                    const espera = esMovil.matches ? 0 : retraso(i) * alto;
                    // Al final de la página todo queda puesto, aunque no suba más
                    const llegada = Math.max(tramo(arriba, alto - espera, alto * fin - espera), 1 - tramo(queda, 0, 160));
                    pieza.classList.toggle("en-marcha", llegada < 1);
                    mover(pieza, llegada);
                });
            });
        };

        // Las capturas se enderezan, como la pantalla de la portada
        alLlegar(".proyecto-visual, .destacado-imagen", (pieza, p) => {
            pieza.style.transform = p < 1 ? `perspective(1200px) rotateX(${(1 - p) * 24}deg) scale(${0.84 + p * 0.16})` : "";
            pieza.style.setProperty("--llena", p);
        }, { fin: 0.38, yaVisible: 0.42 });

        // Las tarjetas suben una detrás de otra
        alLlegar(".tesela", (pieza, p) => {
            pieza.style.opacity = p < 1 ? 0.15 + p * 0.85 : "";
            pieza.style.transform = p < 1 ? `translateY(${(1 - p) * 70}px) scale(${0.94 + p * 0.06})` : "";
        }, { retraso: i => (i % 2) * 0.07 });

        // Títulos, filas y pasos se encienden al llegar
        alLlegar(".section-title, .timeline-title, .fila, .timeline-item, .faq-item, .banda-encargo", (pieza, p) => {
            pieza.style.opacity = p < 1 ? p : "";
            pieza.style.transform = p < 1 ? `translateY(${(1 - p) * 36}px)` : "";
        });
        alLlegar(".proceso-paso", (pieza, p) => {
            pieza.style.opacity = p < 1 ? p : "";
            pieza.style.transform = p < 1 ? `translate${esMovil.matches ? "Y" : "X"}(${(1 - p) * 36}px)` : "";
        }, { retraso: i => i * 0.06 });

        // c) Sobre mí: la frase grande se va encendiendo línea a línea
        document.querySelectorAll(".frase").forEach(frase => {
            frase.classList.add("encendiendo");
            const alto = window.innerHeight;
            const salida = Math.min(alturaEnPagina(frase), alto * 0.75);
            escenas.set(frase, () => {
                const arriba = alturaEnPagina(frase) - window.scrollY;
                const leida = Math.min(1, Math.max(0, (salida - arriba) / (salida - alto * 0.14)));
                frase.style.setProperty("--luz", `${8 + leida * 92}%`);
            });
        });

        // Solo se calcula lo que está cerca de la pantalla
        const cercanas = new Set();
        let pendiente = false;

        const pintar = () => {
            pendiente = false;
            cercanas.forEach(elemento => escenas.get(elemento)());
        };
        const pedirPintado = () => {
            if (pendiente) return;
            pendiente = true;
            requestAnimationFrame(pintar);
        };

        const vigia = new IntersectionObserver((entradas) => {
            entradas.forEach(({ target, isIntersecting }) => {
                target.classList.toggle("cerca", isIntersecting);
                if (isIntersecting) {
                    cercanas.add(target);
                } else {
                    // Una última vez, para que no se quede a medias tras un salto
                    escenas.get(target)();
                    cercanas.delete(target);
                }
            });
            pedirPintado();
        }, { rootMargin: "30% 0px" });

        escenas.forEach((pintarEscena, elemento) => {
            pintarEscena();
            vigia.observe(elemento);
        });
        window.addEventListener("scroll", pedirPintado, { passive: true });
        window.addEventListener("resize", pedirPintado);
    }

    // 6. Caso de estudio: la miniatura se convierte en la portada (App Store)
    document.querySelectorAll(".abrir-caso").forEach(boton => {
        const dialogo = document.getElementById(boton.dataset.dialogo);
        if (!dialogo) return;

        const miniatura = boton.closest(".project-card").querySelector(".caso-miniatura");
        const portada = dialogo.querySelector(".caso-portada img");
        const conTransicion = () => Boolean(document.startViewTransition) && !reducirMovimiento && miniatura && portada;

        const mostrar = () => {
            dialogo.showModal();
            raiz.classList.add("caso-abierto");
        };

        const ocultar = () => {
            dialogo.close();
            raiz.classList.remove("caso-abierto");
        };

        const abrir = () => {
            if (!conTransicion()) {
                mostrar();
                return;
            }

            raiz.classList.add("caso-vt");
            dialogo.style.transition = "none";
            miniatura.style.viewTransitionName = "caso-imagen";

            const transicion = document.startViewTransition(() => {
                miniatura.style.viewTransitionName = "";
                portada.style.viewTransitionName = "caso-imagen";
                mostrar();
            });

            transicion.finished.finally(() => {
                portada.style.viewTransitionName = "";
                dialogo.style.transition = "";
                raiz.classList.remove("caso-vt");
            });
        };

        const cerrar = () => {
            if (!conTransicion()) {
                ocultar();
                boton.focus();
                return;
            }

            raiz.classList.add("caso-vt");
            portada.style.viewTransitionName = "caso-imagen";

            const transicion = document.startViewTransition(() => {
                portada.style.viewTransitionName = "";
                miniatura.style.viewTransitionName = "caso-imagen";
                ocultar();
            });

            transicion.finished.finally(() => {
                miniatura.style.viewTransitionName = "";
                raiz.classList.remove("caso-vt");
                boton.focus();
            });
        };

        boton.addEventListener("click", abrir);

        const visual = boton.closest(".project-card").querySelector("[data-abre]");
        if (visual) visual.addEventListener("click", abrir);
        dialogo.querySelector(".caso-cerrar").addEventListener("click", cerrar);

        // Esc y clic fuera de la ficha cierran con la misma animación
        dialogo.addEventListener("cancel", (e) => {
            e.preventDefault();
            cerrar();
        });

        dialogo.addEventListener("click", (e) => {
            if (e.target === dialogo) cerrar();
        });

        // Si se llega con proyectos.html#caso-dashboard, se abre directamente
        const tarjeta = boton.closest(".project-card");
        if (tarjeta && tarjeta.id && window.location.hash === "#" + tarjeta.id) {
            setTimeout(mostrar, 450);
        }
    });

    // 7. Indicador deslizante del menú (solo escritorio)
    const enlacesMenu = navLinks ? navLinks.querySelectorAll("a:not(.btn-primary-sm)") : [];

    if (enlacesMenu.length > 0) {
        const indicador = document.createElement("span");
        indicador.className = "nav-indicador";
        navLinks.appendChild(indicador);

        const activo = navLinks.querySelector("a.active:not(.btn-primary-sm)");

        const moverA = (enlace) => {
            if (!enlace) {
                indicador.style.opacity = "0";
                return;
            }

            indicador.style.top = (enlace.offsetTop + enlace.offsetHeight + 2) + "px";
            indicador.style.width = enlace.offsetWidth + "px";
            indicador.style.transform = "translateX(" + enlace.offsetLeft + "px)";
            indicador.style.opacity = "1";
        };

        indicador.style.transition = "none";
        moverA(activo);
        indicador.offsetWidth;
        indicador.style.transition = "";

        enlacesMenu.forEach(enlace => {
            enlace.addEventListener("mouseenter", () => moverA(enlace));
            enlace.addEventListener("focus", () => moverA(enlace));
        });

        navLinks.addEventListener("mouseleave", () => moverA(activo));
        window.addEventListener("resize", () => moverA(activo));
        window.addEventListener("load", () => moverA(activo));
    }
    // 8. Ampliar las capturas de la galería del caso de estudio:
    //     al hacer clic se abren en grande y el resto de la web queda difuminado.
    const visor = document.createElement("dialog");
    visor.className = "visor";
    visor.setAttribute("aria-label", "Captura ampliada");
    visor.innerHTML = `
        <button type="button" class="visor-boton visor-cerrar" aria-label="Cerrar">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
        <button type="button" class="visor-boton visor-anterior" aria-label="Anterior">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
        </button>
        <figure class="visor-figura">
            <img alt="">
            <figcaption></figcaption>
        </figure>
        <button type="button" class="visor-boton visor-siguiente" aria-label="Siguiente">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
        </button>`;
    document.body.append(visor);

    const visorImg = visor.querySelector("img");
    const visorPie = visor.querySelector("figcaption");
    let grupo = [];
    let posicion = 0;

    const pintarVisor = () => {
        const figura = grupo[posicion];
        const img = figura.querySelector("img");
        visorImg.src = img.currentSrc || img.src;
        visorImg.alt = img.alt;
        visorImg.classList.toggle("visor-movil", img.naturalHeight > img.naturalWidth);
        const pie = figura.querySelector("figcaption");
        visorPie.textContent = pie ? pie.textContent : "";
        const varias = grupo.length > 1;
        visor.querySelector(".visor-anterior").hidden = !varias;
        visor.querySelector(".visor-siguiente").hidden = !varias;
    };

    const moverVisor = (paso) => {
        posicion = (posicion + paso + grupo.length) % grupo.length;
        pintarVisor();
    };

    document.querySelectorAll(".caso-galeria").forEach(galeria => {
        const figuras = [...galeria.querySelectorAll("figure")];
        figuras.forEach((figura, i) => {
            figura.classList.add("ampliable");
            figura.tabIndex = 0;
            figura.setAttribute("role", "button");
            const abrir = () => {
                grupo = figuras;
                posicion = i;
                pintarVisor();
                visor.showModal();
            };
            figura.addEventListener("click", abrir);
            figura.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    abrir();
                }
            });
        });
    });

    // Se cierra con la X, con Esc o haciendo clic fuera de la imagen
    visor.addEventListener("click", (e) => {
        if (e.target.closest(".visor-anterior")) return moverVisor(-1);
        if (e.target.closest(".visor-siguiente")) return moverVisor(1);
        if (!e.target.closest(".visor-figura img")) visor.close();
    });

    visor.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") moverVisor(-1);
        if (e.key === "ArrowRight") moverVisor(1);
    });

    visor.addEventListener("close", () => {
        if (grupo[posicion]) grupo[posicion].focus({ preventScroll: true });
    });
});
