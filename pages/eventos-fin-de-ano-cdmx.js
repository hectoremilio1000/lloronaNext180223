// pages/eventos-fin-de-ano-cdmx.js
// Landing de temporada: posadas y cenas de fin de año (diciembre).
// Promo: grupos de 10+ personas que reservan reciben un set completo de
// mariachi o son cubano (lo elige el cliente). Estructura de /chiles-en-nogada-cdmx.

import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useAppContext } from '../components/context/Context';
import Head from 'next/head';
import NavBar from '../components/NavBarEs/NavBarEs';
import Calendario from '../components/Calendario';
import useCalendlyTracking from '../lib/useCalendlyTracking';
import RevistasPopup from '../components/RevistasPopup';
import dynamic from 'next/dynamic';
import { FaWhatsapp } from 'react-icons/fa';

const PopupTestimonios = dynamic(
  () => import('../components/PopupTestimonios/index'),
  { ssr: false }
);

const CAMPAIGN = 'fin_de_ano';
const URL = 'https://lalloronacantina.com/eventos-fin-de-ano-cdmx/';
const HERO_IMG = '/img/mariachi/mariachi-en-vivo-mesas.webp';
const SON_IMG = '/img/salsa/cantante-son-cubano.webp';

const whatsappEs = `https://wa.me/525549242477?text=${encodeURIComponent(
  'Hola, quiero reservar para mi evento de fin de año en Cantina La Llorona (grupo de 10+ personas) con mariachi o son cubano invitado. ¿Qué disponibilidad tienen?'
)}`;
const whatsappEn = `https://wa.me/525549242477?text=${encodeURIComponent(
  "Hi, I'd like to book a year-end party at Cantina La Llorona (group of 10+) with the complimentary mariachi or son cubano. What availability do you have?"
)}`;

const GOLD = '#f2a93b';
const GAGALIN = { fontFamily: "'Gagalin-Regular', sans-serif" };

const TXT = {
  es: {
    title: 'Tu invitación de fin de año',
    sub: 'Así funciona, en tres pasos.',
    steps: [
      { h: 'Reserva para 10 o más', d: 'Cualquier día de diciembre: posada, cena de empresa o reunión con amigos.' },
      { h: 'Elige tu música', d: 'Mariachi o son cubano, lo que más vaya con tu grupo.' },
      { h: 'La música va por la casa', d: 'Te invitamos un set completo en vivo para tu mesa.' },
    ],
    stubTop: 'Invita la casa',
    stubBig: 'Set completo',
    stubSub: 'de mariachi o son cubano en vivo',
    cta: 'Reserva por WhatsApp',
    occasions: ['Posadas', 'Cenas de empresa', 'Reuniones con amigos', 'Despedidas de año'],
    links: [
      { href: '/paquetes', label: 'Ver paquetes y eventos' },
      { href: '/eventos-empresariales', label: 'Eventos empresariales' },
    ],
    note: 'Las fechas de diciembre se llenan rápido. Solo por reservación.',
  },
  en: {
    title: 'Your year-end invitation',
    sub: 'Here is how it works, in three steps.',
    steps: [
      { h: 'Book for 10 or more', d: 'Any day in December: posada, company dinner or a night out with friends.' },
      { h: 'Pick your music', d: 'Mariachi or son cubano, whatever suits your group.' },
      { h: 'The music is on us', d: 'We invite a full live set for your table.' },
    ],
    stubTop: 'On the house',
    stubBig: 'Full set',
    stubSub: 'of live mariachi or son cubano',
    cta: 'Book on WhatsApp',
    occasions: ['Posadas', 'Company dinners', 'Friends nights', 'Year-end farewells'],
    links: [
      { href: '/paquetes', label: 'See packages and events' },
      { href: '/eventos-empresariales', label: 'Corporate events' },
    ],
    note: 'December dates fill up fast. Reservation only.',
  },
};

// Sección "cómo funciona" con forma de boleto de invitación: pasos a la
// izquierda, talón dorado perforado a la derecha (abajo en celular).
function Invitacion({ t, whatsapp }) {
  return (
    <section className="max-w-[980px] mx-auto mt-20 px-4">
      <h2
        className="text-center text-4xl md:text-5xl text-[#F4F1EE] mb-3"
        style={GAGALIN}
      >
        {t.title}
      </h2>
      <div className="text-center text-lg text-[#b9c4bd] mb-10">{t.sub}</div>

      <div
        className="flex flex-col md:flex-row rounded-[28px] overflow-hidden"
        style={{
          background: '#0c1d14',
          boxShadow: `0 0 0 1px ${GOLD}59, 0 30px 80px -30px ${GOLD}66`,
        }}
      >
        <ol className="flex-1 p-7 md:p-12 space-y-8 text-left">
          {t.steps.map((s, i) => (
            <li key={s.h} className="flex items-start gap-5">
              <span
                aria-hidden="true"
                className="shrink-0 w-14 h-14 rounded-full grid place-items-center text-2xl text-[#020a06]"
                style={{ ...GAGALIN, background: i === 2 ? GOLD : '#3eeb91' }}
              >
                {i + 1}
              </span>
              <div>
                <div className="text-xl md:text-2xl font-bold text-[#F4F1EE]">
                  {s.h}
                </div>
                <div className="text-base md:text-lg text-[#b9c4bd] mt-1">
                  {s.d}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div
          className="relative md:w-[360px] p-8 md:p-10 flex flex-col justify-center items-center text-center text-[#020a06] border-t-[3px] md:border-t-0 md:border-l-[3px] border-dashed border-[#020a06]/50"
          style={{ background: `linear-gradient(160deg, ${GOLD}, #e07b24)` }}
        >
          {/* muescas del boleto, del color del fondo de la página */}
          <span aria-hidden="true" className="absolute w-8 h-8 rounded-full bg-[#020a06] -top-4 -left-4" />
          <span aria-hidden="true" className="absolute w-8 h-8 rounded-full bg-[#020a06] -top-4 -right-4 md:right-auto md:top-auto md:-left-4 md:-bottom-4" />

          <div className="text-lg font-semibold">{t.stubTop}</div>
          <div className="text-5xl leading-none my-3" style={GAGALIN}>
            {t.stubBig}
          </div>
          <div className="text-lg font-medium mb-7">{t.stubSub}</div>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap bg-[#020a06] text-[#F4F1EE] font-semibold py-3 px-6 rounded-full hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#020a06] transition"
          >
            <FaWhatsapp className="text-[#3eeb91] text-xl" aria-hidden="true" />
            {t.cta}
          </a>
        </div>
      </div>

      <ul className="flex flex-wrap justify-center gap-3 mt-10">
        {t.occasions.map((o) => (
          <li
            key={o}
            className="rounded-full border border-[#3eeb91]/40 px-4 py-2 text-[#F4F1EE]"
          >
            {o}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-6">
        {t.links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="text-[#3eeb91] hover:text-[#F4F1EE] font-semibold"
            style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}
          >
            {l.label}
          </Link>
        ))}
      </div>

      <div className="text-center text-[#b9c4bd] mt-6">{t.note}</div>
    </section>
  );
}

const btn =
  'inline-block bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition';

export default function EventosFinDeAno() {
  useCalendlyTracking('organic', CAMPAIGN);
  const { espa, onIdiomaIngles, onIdiomaEspa } = useAppContext();
  const [hasInitialized, setHasInitialized] = useState(false);

  useEffect(() => {
    if (!hasInitialized) {
      onIdiomaEspa();
      setHasInitialized(true);
    }
  }, [hasInitialized, onIdiomaEspa]);

  // Schema.org: restaurante + evento de temporada (diciembre)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'Cantina La Llorona',
    servesCuisine: 'Mexicana',
    url: URL,
    image: `https://lalloronacantina.com${HERO_IMG}`,
    telephone: '+525549242477',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ciudad de México',
      addressCountry: 'MX',
    },
    acceptsReservations: 'True',
    event: {
      '@type': 'Event',
      name: 'Eventos de fin de año con mariachi o son cubano en vivo',
      description:
        'Posadas, cenas de empresa y fiestas de fin de año en Cantina La Llorona. Reserva para tu grupo de 10 personas o más y te invitamos un set completo de mariachi o son cubano en vivo.',
      startDate: '2026-12-01',
      endDate: '2026-12-31',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      image: `https://lalloronacantina.com${HERO_IMG}`,
      location: {
        '@type': 'Place',
        name: 'Cantina La Llorona',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Ciudad de México',
          addressCountry: 'MX',
        },
      },
      organizer: { '@type': 'Organization', name: 'Cantina La Llorona', url: 'https://lalloronacantina.com/' },
    },
  };

  return (
    <>
      <Head>
        <title>
          Eventos de Fin de Año en CDMX con Mariachi o Son Cubano | Cantina La
          Llorona
        </title>
        <meta
          name="description"
          content="Posadas y cenas de fin de año en Cantina La Llorona, CDMX. Reserva en diciembre para tu grupo de 10+ personas y te invitamos un set completo de mariachi o son cubano en vivo."
        />
        <link rel="canonical" href={URL} />
        <meta
          property="og:title"
          content="Eventos de Fin de Año: reserva y te invitamos el mariachi o son cubano | Cantina La Llorona"
        />
        <meta
          property="og:description"
          content="Todo diciembre: grupos de 10+ personas reciben un set completo de mariachi o son cubano en vivo. Tú eliges. Reserva tu posada o cena de fin de año."
        />
        <meta
          property="og:image"
          content={`https://lalloronacantina.com${HERO_IMG}`}
        />
        <meta property="og:url" content={URL} />
        <meta property="og:type" content="website" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <NavBar
        onLanguageChange={(lang) =>
          lang === 'espa' ? onIdiomaEspa() : onIdiomaIngles()
        }
      />

      <div className="w-full bg-black h-[300px]"></div>
      <div className="w-full bg-[#020a06] -mt-[150px] pb-16">
        {espa ? (
          <>
            <div className="max-w-[800px] mx-auto text-center px-4">
              <p className="inline-block bg-[#3eeb91] text-black font-bold text-sm tracking-widest uppercase px-4 py-2 rounded-full mb-4">
                Todo diciembre · Grupos de 10+
              </p>
              <h1 className="font-bold text-5xl text-white mb-4">
                Eventos de Fin de Año en CDMX
              </h1>
              <h2 className="text-2xl text-[#3eeb91] mb-6">
                Reserva con nosotros y te invitamos el mariachi o son cubano
              </h2>
              <p className="text-white mb-8">
                Celebra tu <strong>posada, cena de empresa o fiesta de fin de
                año</strong> en Cantina La Llorona. Si tu grupo es de{' '}
                <strong>10 personas o más</strong>, te invitamos un{' '}
                <strong>set completo de mariachi o son cubano en vivo</strong>.
                Tú eliges.
              </p>
              <div className="mb-8">
                <img
                  className="rounded-lg w-full h-[500px] md:h-[700px] object-cover"
                  src={HERO_IMG}
                  alt="Mariachi en vivo tocando entre las mesas en un evento de fin de año en Cantina La Llorona"
                />
              </div>
              <a href="#reserva" className={btn}>
                Reservar mi evento
              </a>
            </div>

            <div className="mt-16">
              <Calendario campaignType={CAMPAIGN} />
            </div>

            <section className="max-w-[900px] mx-auto mt-16 px-6 text-center text-[#F4F1EE]">
              <h2 className="text-3xl md:text-4xl font-bold mb-2 text-[#3eeb91]">
                🎺 Tú eliges la música
              </h2>
              <h3 className="text-xl font-medium mb-8">
                Un set completo en vivo para tu grupo, invitado por la casa
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <Link href="/jueves_mariachi">
                  <div className="bg-black/40 rounded-2xl p-6 h-full hover:bg-black/60 transition cursor-pointer">
                    <img
                      className="rounded-xl w-full h-[220px] object-cover mb-4"
                      src={HERO_IMG}
                      alt="Mariachi en vivo en Cantina La Llorona"
                      loading="lazy"
                    />
                    <h4 className="text-2xl font-bold text-[#3eeb91] mb-2">
                      Mariachi en vivo
                    </h4>
                    <p className="text-[#F4F1EE]">
                      El mariachi llega a tu mesa y toca para tu grupo. Pide
                      sus canciones favoritas para cerrar el año.
                    </p>
                  </div>
                </Link>
                <Link href="/salsa">
                  <div className="bg-black/40 rounded-2xl p-6 h-full hover:bg-black/60 transition cursor-pointer">
                    <img
                      className="rounded-xl w-full h-[220px] object-cover mb-4"
                      src={SON_IMG}
                      alt="Cantante de son cubano en vivo en Cantina La Llorona"
                      loading="lazy"
                    />
                    <h4 className="text-2xl font-bold text-[#3eeb91] mb-2">
                      Son cubano en vivo
                    </h4>
                    <p className="text-[#F4F1EE]">
                      Sones, boleros y salsa en vivo para que tu equipo
                      termine el año bailando.
                    </p>
                  </div>
                </Link>
              </div>

              <a href="#reserva" className={btn}>
                Reservar con música invitada
              </a>
            </section>

            <Invitacion t={TXT.es} whatsapp={whatsappEs} />

            {/* Testimonios, Revistas */}
            <div className="overflow-hidden bg-black mt-16 py-8">
              <div className="flex items-center gap-4 whitespace-nowrap animate-marqueeleft">
                <div className="text-white text-[80px] font-bold">
                  TESTIMONIOS
                </div>
                <div className="text-[#3eeb91] text-[80px] font-bold">
                  TESTIMONIOS
                </div>
              </div>
              <PopupTestimonios idioma={espa} />
            </div>

            <div className="bg-white py-8">
              <div className="overflow-hidden mb-4">
                <div className="flex items-center gap-4 whitespace-nowrap animate-marqueeleft">
                  <div className="text-black text-[80px] font-bold">REVISTAS</div>
                  <div className="text-[#3eeb91] text-[80px] font-bold">
                    RECOMENDADOS
                  </div>
                </div>
              </div>
              <RevistasPopup idioma={espa} />
            </div>
          </>
        ) : (
          // English version
          <>
            <div className="max-w-[800px] mx-auto text-center px-4">
              <p className="inline-block bg-[#3eeb91] text-black font-bold text-sm tracking-widest uppercase px-4 py-2 rounded-full mb-4">
                All December · Groups of 10+
              </p>
              <h1 className="font-bold text-5xl text-white mb-4">
                Year-End Parties in Mexico City
              </h1>
              <h2 className="text-2xl text-[#3eeb91] mb-6">
                Book with us and the mariachi or son cubano is on the house
              </h2>
              <p className="text-white mb-8">
                Celebrate your <strong>posada, company dinner or year-end
                party</strong> at Cantina La Llorona. Groups of{' '}
                <strong>10 or more</strong> get a{' '}
                <strong>full live set of mariachi or son cubano</strong> on
                us. You choose.
              </p>
              <div className="mb-8">
                <img
                  className="rounded-lg w-full h-[500px] md:h-[700px] object-cover"
                  src={HERO_IMG}
                  alt="Live mariachi playing between the tables at Cantina La Llorona"
                />
              </div>
              <a href="#reserva" className={btn}>
                Book my party
              </a>
            </div>

            <div className="mt-16">
              <Calendario campaignType={CAMPAIGN} />
            </div>

            <section className="max-w-[900px] mx-auto mt-16 px-6 text-center text-[#F4F1EE]">
              <h2 className="text-3xl md:text-4xl font-bold mb-2 text-[#3eeb91]">
                🎺 You pick the music
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <Link href="/jueves_mariachi">
                  <div className="bg-black/40 rounded-2xl p-6 h-full hover:bg-black/60 transition cursor-pointer">
                    <img
                      className="rounded-xl w-full h-[220px] object-cover mb-4"
                      src={HERO_IMG}
                      alt="Live mariachi at Cantina La Llorona"
                      loading="lazy"
                    />
                    <h4 className="text-2xl font-bold text-[#3eeb91] mb-2">
                      Live mariachi
                    </h4>
                    <p className="text-[#F4F1EE]">
                      The mariachi comes to your table and plays for your
                      group. Request your favorite songs.
                    </p>
                  </div>
                </Link>
                <Link href="/salsa">
                  <div className="bg-black/40 rounded-2xl p-6 h-full hover:bg-black/60 transition cursor-pointer">
                    <img
                      className="rounded-xl w-full h-[220px] object-cover mb-4"
                      src={SON_IMG}
                      alt="Live son cubano singer at Cantina La Llorona"
                      loading="lazy"
                    />
                    <h4 className="text-2xl font-bold text-[#3eeb91] mb-2">
                      Live son cubano
                    </h4>
                    <p className="text-[#F4F1EE]">
                      Sones, boleros and salsa so your crew ends the year
                      dancing.
                    </p>
                  </div>
                </Link>
              </div>
            </section>

            <Invitacion t={TXT.en} whatsapp={whatsappEn} />
          </>
        )}
      </div>
    </>
  );
}
