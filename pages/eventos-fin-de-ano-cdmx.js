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

            <section className="max-w-2xl mx-auto pt-12 px-6 text-center text-[#F4F1EE]">
              <h2 className="text-3xl md:text-4xl font-bold mb-2 text-[#3eeb91]">
                🎄 ¿Cómo funciona?
              </h2>
              <ul className="text-lg text-left inline-block my-6 space-y-2">
                <li>1. Reserva en diciembre para <strong>10 personas o más</strong>.</li>
                <li>2. Elige: <strong>mariachi o son cubano</strong>.</li>
                <li>3. Te invitamos un <strong>set completo en vivo</strong> para tu grupo.</li>
              </ul>
              <p className="mb-4 text-lg">
                Ideal para posadas, cenas de empresa, reuniones con amigos y
                despedidas de año.{' '}
                <Link href="/paquetes" className="text-[#3eeb91]" style={{ textDecoration: 'underline' }}>
                  Ver paquetes y eventos
                </Link>{' '}
                ·{' '}
                <Link
                  href="/eventos-empresariales"
                  className="text-[#3eeb91]" style={{ textDecoration: 'underline' }}
                >
                  Eventos empresariales
                </Link>
              </p>

              <p className="text-xl font-semibold mb-4 text-[#3eeb91]">
                🎟 Fechas de diciembre limitadas. Solo por reservación.
              </p>

              <a
                href={whatsappEs}
                target="_blank"
                rel="noopener noreferrer"
                className={btn}
              >
                Reserva tu grupo por WhatsApp
              </a>
            </section>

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

            <div className="max-w-[800px] mx-auto text-center px-4 mt-8">
              <p className="text-xl font-semibold mb-4 text-[#3eeb91]">
                🎟 Limited December dates. Reservation only.
              </p>
              <a
                href={whatsappEn}
                target="_blank"
                rel="noopener noreferrer"
                className={btn}
              >
                Book your group on WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </>
  );
}
