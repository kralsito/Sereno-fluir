import Image from "next/image";
import type { ReactNode } from "react";
import { Alas, Amanecer, Cartas, Chakras, Noche, Ondas } from "./components/ilustraciones";

const INSTAGRAM = "https://www.instagram.com/serenofluir";

const nav = [
  ["Quién soy", "#quien-soy"],
  ["Filosofía", "#filosofia"],
  ["Servicios", "#servicios"],
  ["Contacto", "#contacto"],
];

const servicios = [
  {
    href: "#limpieza",
    nombre: "Limpieza y armonización energética",
    modalidad: "A distancia, sin necesidad de conectarte",
  },
  {
    href: "#angelical",
    nombre: "Acompañamiento angelical",
    modalidad: "Meditación grabada o sesión por videollamada",
  },
  {
    href: "#oraculo",
    nombre: "Mensajes del oráculo",
    modalidad: "Fotos de las cartas, audio o mensaje escrito",
  },
];

const ancho = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const h2 = "text-[2.1rem] sm:text-5xl";
const h3 = "text-2xl";

function BotonInstagram({ children, claro = false }: { children: ReactNode; claro?: boolean }) {
  return (
    <a
      href={INSTAGRAM}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center rounded-full px-7 py-3 font-bold transition-colors ${
        claro ? "bg-dorado text-tinta hover:bg-white" : "bg-laguna text-white hover:bg-noche"
      }`}
    >
      {children}
    </a>
  );
}

function Servicio({
  id,
  titulo,
  fondo,
  dibujo,
  invertido = false,
  intro,
  children,
}: {
  id: string;
  titulo: string;
  fondo: string;
  dibujo: ReactNode;
  invertido?: boolean;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`${fondo} py-16 sm:py-24`}>
      <div className={ancho}>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className={invertido ? "md:order-2" : ""}>{dibujo}</div>
          <div className="space-y-5">
            <h2 id={`${id}-titulo`} className={h2}>
              {titulo}
            </h2>
            {intro}
          </div>
        </div>
        <div className="mt-12 sm:mt-16">{children}</div>
        <div className="mt-12">
          <BotonInstagram>Consultar por Instagram</BotonInstagram>
        </div>
      </div>
    </section>
  );
}

function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="max-w-prose space-y-4 border-t-2 border-tinta/25 pt-6">
      <h3 className={h3}>{titulo}</h3>
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="flex min-h-svh flex-col bg-linear-to-b from-alba to-[#fde6c8] to-75%">
        <header className={`${ancho} flex flex-wrap items-center justify-between gap-x-8 pt-4`}>
          <a href="#inicio" className="py-2 font-display text-xl font-bold">
            Sereno Fluir
          </a>
          <nav aria-label="Principal" className="-mx-2 flex text-[0.95rem] font-semibold">
            {nav.map(([texto, href]) => (
              <a key={href} href={href} className="px-2 py-2.5 underline-offset-4 hover:underline sm:px-3">
                {texto}
              </a>
            ))}
          </nav>
        </header>

        <section id="inicio" className="flex flex-1 flex-col">
          <div className={`${ancho} py-10 text-center sm:py-12`}>
            <h1 className="text-[clamp(3.25rem,11vw,6.5rem)] leading-none">Sereno Fluir</h1>
            <p className="mt-5 text-xl font-semibold sm:text-2xl">Bienestar, armonía y conexión interior.</p>
            <p className="mt-2 text-balance">Un viaje hacia adentro, en conexión con lo que nos rodea.</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <BotonInstagram>Consultar por Instagram</BotonInstagram>
              <a href="#servicios" className="py-3 font-bold underline underline-offset-4">
                Ver servicios
              </a>
            </div>
          </div>
          <div className="relative min-h-80 flex-1">
            <Amanecer className="absolute inset-x-0 top-0 h-[calc(100%+1px)] w-full" />
          </div>
        </section>
      </div>

      <main>
        <section id="quien-soy" className="bg-laguna py-16 text-bruma sm:py-24">
          <div className={`${ancho} grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16`}>
            <h2 className={h2}>Quién soy</h2>
            <div className="max-w-prose space-y-6">
              <p className="font-display text-2xl leading-snug sm:text-3xl">
                María José por acá, la persona detrás de Sereno Fluir, un espacio dedicado al bienestar, la armonía
                energética y la conexión interior.
              </p>
              <p>
                A través de diferentes herramientas y prácticas holísticas, acompaño procesos personales desde una
                mirada integral, respetando los tiempos, las necesidades y la singularidad de cada persona.
              </p>
              <p>
                Mi intención es ofrecer un espacio de escucha, acompañamiento y armonización, donde cada experiencia
                invite a recuperar el equilibrio y conectar con el bienestar.
              </p>
            </div>
          </div>
        </section>

        <section id="filosofia" className="py-16 sm:py-24">
          <div className={`${ancho} grid items-center gap-12 md:grid-cols-[3fr_2fr] md:gap-16`}>
            <div className="max-w-prose space-y-5">
              <h2 className={h2}>Un viaje hacia adentro, en conexión con lo que nos rodea</h2>
              <p>
                Creo que el bienestar comienza cuando encontramos espacios para escucharnos, reconectar con nuestra
                esencia y observar la vida desde nuevas perspectivas.
              </p>
              <p>
                Mi intención es acompañarte en un camino de autoconocimiento y conexión, invitándote a encontrar mayor
                equilibrio, profundizar en tu mundo interior y descubrir nuevas formas de relacionarte con aquello y
                quienes te rodean.
              </p>
              <p>
                Porque el viaje interior también sucede en el encuentro con el mundo exterior. Es un proceso de
                descubrimiento, transformación y crecimiento que nos permite vivir con mayor conciencia y autenticidad.
              </p>
            </div>
            <Ondas className="mx-auto w-full max-w-sm" />
          </div>
        </section>

        <section id="servicios" className="bg-laguna py-14 text-bruma sm:py-20">
          <div className={ancho}>
            <h2 className={h2}>Servicios</h2>
            <ul className="mt-8 grid gap-x-10 md:grid-cols-3">
              {servicios.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="group block h-full border-t-2 border-dorado py-5">
                    <span className="block font-display text-2xl leading-tight font-bold underline-offset-4 group-hover:underline">
                      {s.nombre}
                    </span>
                    <span className="mt-2 block">{s.modalidad}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Servicio
          id="limpieza"
          titulo="Limpieza y armonización energética"
          fondo="bg-white"
          dibujo={<Chakras className="mx-auto w-full max-w-md" />}
          intro={
            <>
              <p className="text-xl">
                Un trabajo integral orientado a la limpieza, renovación y armonización del campo energético.
              </p>
              <p>La sesión se desarrolla en dos etapas complementarias:</p>
              <ol className="space-y-5">
                <li>
                  <h3 className={h3}>Limpieza</h3>
                  <p className="mt-1">
                    Se trabaja sobre el aura y los chakras, con la intención de liberar cargas energéticas y favorecer
                    la renovación.
                  </p>
                </li>
                <li>
                  <h3 className={h3}>Armonización</h3>
                  <p className="mt-1">
                    Posteriormente, se realiza un sellado en luz dorada, solicitando la armonización de cada chakra.
                  </p>
                </li>
              </ol>
              <p>
                Este abordaje busca que la limpieza no sea solamente un proceso de liberación, sino que también esté
                acompañada de una intención de equilibrio, bienestar y armonía.
              </p>
            </>
          }
        >
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <Bloque titulo="Modalidad de atención">
              <p>
                <strong>Se realizan exclusivamente a distancia.</strong> No es necesario que la persona esté conectada
                durante el procedimiento.
              </p>
              <p>
                El trabajo se lleva adelante de manera individual, respetando la intención y las particularidades de
                cada consulta.
              </p>
              <p>
                Una vez finalizado, se comparte la devolución correspondiente y se brinda información sobre el trabajo
                realizado.
              </p>
            </Bloque>
            <Bloque titulo="Devolución y acompañamiento">
              <p>Incluye una devolución personalizada sobre el trabajo realizado.</p>
              <p>
                Comparto las observaciones correspondientes y consejos orientados a acompañar la integración de la
                experiencia.
              </p>
            </Bloque>
          </div>
        </Servicio>

        <Servicio
          id="angelical"
          titulo="Acompañamiento angelical"
          fondo="bg-alba"
          invertido
          dibujo={<Alas className="mx-auto w-full max-w-lg" />}
          intro={
            <>
              <p className="text-xl">
                Un acompañamiento espiritual pensado para quienes necesitan encontrar un momento de calma, contención,
                comprensión y conexión con lo angelical.
              </p>
              <p>
                A través de la meditación guiada y la conexión intuitiva con los ángeles y arcángeles, trabajamos sobre
                distintas situaciones personales, invitando a abrir un espacio de escucha interior, amor y bienestar.
              </p>
              <p>
                Cada encuentro parte de la historia y las necesidades de la persona. La conversación inicial permite
                orientar el trabajo e identificar, desde la intuición, con qué arcángel o arcángeles realizar el
                acompañamiento.
              </p>
            </>
          }
        >
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <Bloque titulo="Meditación personalizada grabada">
              <p>
                Se prepara una meditación guiada de acuerdo con la situación o intención de la persona y se envía por
                WhatsApp para que pueda realizarla en su propio tiempo y espacio.
              </p>
            </Bloque>
            <Bloque titulo="Sesión individual por videollamada">
              <p>
                Un encuentro en simultáneo que comienza con una conversación sobre aquello que la persona está
                atravesando.
              </p>
              <p>
                Luego realizamos una meditación guiada para entrar en un estado de calma y conexión, dando lugar a la
                invocación angelical y al trabajo espiritual.
              </p>
              <p>
                Al finalizar, compartimos un breve espacio de conversación para que la persona pueda expresar
                libremente cómo vivió la experiencia.
              </p>
            </Bloque>
          </div>
          <p className="mt-12 max-w-3xl font-display text-2xl leading-snug">
            Cada vivencia es única y personal. No se busca interpretar lo que la persona debe sentir, sino brindarle un
            espacio para conectar con su propia experiencia.
          </p>
        </Servicio>

        <Servicio
          id="oraculo"
          titulo="Mensajes del oráculo"
          fondo="bg-dorado"
          dibujo={<Cartas className="mx-auto w-full max-w-lg" />}
          intro={
            <>
              <p className="text-xl">
                A través de las cartas del oráculo, exploramos mensajes y orientaciones vinculados a situaciones
                personales, inquietudes o momentos particulares de la vida.
              </p>
              <p>
                Las lecturas pueden abordar preguntas específicas o brindar un mensaje general sobre el momento
                presente.
              </p>
              <p>
                Cada consulta es diferente, por eso la cantidad de preguntas y la modalidad de entrega se adaptan a las
                necesidades de cada persona.
              </p>
            </>
          }
        >
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <p className="font-display text-2xl leading-snug">
              El objetivo es ofrecer una herramienta de introspección y acompañamiento que invite a observar las
              situaciones desde nuevas perspectivas y conectar con la propia sabiduría interior.
            </p>
            <Bloque titulo="Modalidades de entrega">
              <ul className="list-disc space-y-2 pl-5">
                <li>Fotografías de las cartas acompañadas de su interpretación.</li>
                <li>Audios explicativos por WhatsApp o mensaje escrito.</li>
              </ul>
            </Bloque>
          </div>
        </Servicio>

        <section id="contacto" className="bg-noche pt-16 text-center text-bruma sm:pt-24">
          <div className={ancho}>
            <h2 className={`${h2} mx-auto max-w-3xl`}>
              Un espacio para reconectar con tu esencia y acompañar tu bienestar
            </h2>
            <p className="mx-auto mt-6 max-w-xl">
              Para consultas sobre los servicios y modalidades de atención, podés comunicarte a través de nuestro
              perfil de Instagram.
            </p>
            <div className="mt-8">
              <BotonInstagram claro>Escribir a @serenofluir</BotonInstagram>
            </div>
          </div>
          <Noche className="-mb-px mt-10 block h-72 w-full sm:h-80" />
        </section>
      </main>

      <footer className="bg-noche pt-6 pb-8 text-center text-bruma">
        <div className={ancho}>
          <p className="mx-auto max-w-2xl font-display text-2xl leading-snug text-balance">
            El camino hacia el bienestar comienza cuando nos damos el espacio para escucharnos.
          </p>
          <p className="mt-10 font-display text-xl font-bold">Sereno Fluir</p>
          <p className="mt-1">Bienestar · Armonía · Conexión interior</p>
          <a
            href="https://tecnokral.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-12 items-center gap-3 rounded-full border border-bruma/30 bg-white/5 px-6 py-2 text-[0.95rem] transition-colors hover:border-bruma/60 hover:bg-white/10"
          >
            Sitio desarrollado por Tecnokral
            <Image src="/images/LogoTecnokral.png" alt="" width={32} height={32} />
          </a>
        </div>
      </footer>
    </>
  );
}
