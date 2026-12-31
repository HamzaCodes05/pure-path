import type { Flight } from "@/lib/flights";

import { FlightCard } from "./FlightCard";
import { HotelCarousel } from "./HotelCarosal";

export function FlightsSection({ flights }: { flights: Flight[] }) {
  return (
    <section className="bg-[#f8fbfb] px-5 py-14 sm:px-8 sm:py-10 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <h2 className="mt-3 max-w-2xl font-serif text-4x1 leading-tight text-[#202020] sm:text-5xl">
          Flights for Your Journey
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[#40505a]">
          Browse active flight options with schedules, seats, fares, and direct
          booking links.
        </p>

        {flights.length > 0 ? (
          <div className="mt-10">
            <HotelCarousel>
              {flights.map((flight) => (
                <FlightCard key={flight.id} flight={flight} />
              ))}
            </HotelCarousel>
          </div>
        ) : (

          
          <p className="mt-8 text-base leading-7 text-[#40505a]">
            For Booking of different Fligths visit their Official Websites.
          </p>
        )}
        <a
            href="https://www.piac.com.pk/"
            className="anchor mt-8 inline-flex min-h-14 items-center justify-center rounded-full bg-[#075f42] px-8 text-lg font-semibold text-white shadow-sm transition hover:bg-[black] hover:text-[white] focus:outline-none focus:ring-4 focus:ring-[#075f42]/25"
          >
            PIA
          </a>
          <a
            href="https://www.airblue.com/"
            className="anchor mt-8 inline-flex min-h-14 items-center justify-center rounded-full bg-[#100675] px-8 text-lg font-semibold text-white shadow-sm transition hover:bg-[black] hover:text-[white] focus:outline-none focus:ring-4 focus:ring-[#075f42]/25"
          >
            AirBlue 
          </a>
          <a
            href="https://www.flyjinnah.com/"
            className="anchor mt-8 inline-flex min-h-14 items-center justify-center rounded-full bg-[#ff0041] px-8 text-lg font-semibold text-white shadow-sm transition hover:bg-[black] hover:text-[white] focus:outline-none focus:ring-4 focus:ring-[#075f42]/25"
          >
            FlyJinnah 
          </a>
          <a
            href="https://www.saudia.com"
            className="anchor mt-8 inline-flex min-h-14 items-center justify-center rounded-full bg-[#010403d0] px-8 text-lg font-semibold text-white shadow-sm transition hover:bg-[black] hover:text-[white] focus:outline-none focus:ring-4 focus:ring-[#075f42]/25"
          >
            Saudi Arabian
          </a>
          <a
            href="https://www.airsial.com"
            className="anchor mt-8 inline-flex min-h-14 items-center justify-center rounded-full bg-[#006831] px-8 text-lg font-semibold text-white shadow-sm transition hover:bg-[black] hover:text-[white] focus:outline-none focus:ring-4 focus:ring-[#075f42]/25"
          >
            AirSial 
          </a>
      </div>
  
    </section>
  );
}
