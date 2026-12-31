import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { LandingHeader } from "@/components/landing/LandingHeader";

type RitualPlace = {
  name: string;
  location: string;
  description: string;
  guidance: string;
};

type Ritualguidence = {
  name: string;
  description: string;
  guidance: string;
};

const makkahPlaces: RitualPlace[] = [
  {
    name: "Masjid al-Haram and the Kaaba",
    location: "Makkah",
    description:
      "The central sanctuary where pilgrims begin tawaf and gather around the Kaaba.",
    guidance:
      "We brief pilgrims on tawaf flow, group meeting points, and calm movement through crowded areas.",
  },
  {
    name: "Safa and Marwah",
    location: "Masjid al-Haram",
    description:
      "The two hills connected by the mas'a where pilgrims complete sa'i during Umrah and Hajj.",
    guidance:
      "Our guides explain each round, accessible routes, and how families can stay together.",
  },
  {
    name: "Mina",
    location: "Near Makkah",
    description:
      "The tent valley used during Hajj for overnight stays and movement toward the Jamarat.",
    guidance:
      "We prepare groups for tent locations, daily timing, and safe movement between camps.",
  },
  {
    name: "Arafat",
    location: "Plain of Arafat",
    description:
      "The key Hajj site where pilgrims spend the Day of Arafah in worship and supplication.",
    guidance:
      "Pilgrims receive schedule support, hydration reminders, and clear group coordination.",
  },
  {
    name: "Muzdalifah",
    location: "Between Arafat and Mina",
    description:
      "The open area where Hajj pilgrims spend the night after Arafat before returning to Mina.",
    guidance:
      "We guide pilgrims on rest, movement timing, and collecting pebbles for the Jamarat.",
  },
  {
    name: "Jamarat",
    location: "Mina",
    description:
      "The site where Hajj pilgrims perform the stoning ritual in the days of Eid and Tashreeq.",
    guidance:
      "Our team helps groups follow assigned times and avoid unsafe crowd pressure.",
  },
];

const madinahPlaces: RitualPlace[] = [
  {
    name: "Al-Masjid an-Nabawi",
    location: "Madinah",
    description:
      "The Prophet's Mosque, a deeply important place for prayer and reflection in Madinah.",
    guidance:
      "We help pilgrims understand prayer areas, entrances, and respectful visit etiquette.",
  },
  {
    name: "Rawdah",
    location: "Al-Masjid an-Nabawi",
    description:
      "A blessed area inside the Prophet's Mosque visited by many pilgrims during their stay.",
    guidance:
      "Our support includes timing guidance and reminders for calm, patient movement.",
  },
  {
    name: "Jannat al-Baqi",
    location: "Beside Al-Masjid an-Nabawi",
    description:
      "The historic cemetery near the Prophet's Mosque, visited with quiet respect.",
    guidance:
      "Pilgrims are briefed on visiting manners and the best route from the mosque area.",
  },
  {
    name: "Quba Mosque",
    location: "Madinah",
    description:
      "The first mosque established by the Prophet Muhammad, peace be upon him.",
    guidance:
      "We include visit planning, group timing, and practical transport coordination.",
  },
  {
    name: "Masjid al-Qiblatain",
    location: "Madinah",
    description:
      "A historic mosque associated with the change in prayer direction toward Makkah.",
    guidance:
      "Guides explain the site's significance and keep the visit simple and organized.",
  },
  {
    name: "Mount Uhud",
    location: "North of Madinah",
    description:
      "The historic area connected with the Battle of Uhud and the martyrs of Uhud.",
    guidance:
      "Pilgrims receive context before arrival and clear time windows for the group visit.",
  },
];

const Ehram: Ritualguidence[] = [
  {
    name: "Dua while performing ghusl before Ihram",
    description:
      "بِسْمِ اللّٰهِ وَ بِاللّٰهِاَللّٰهُمَّ اجْعَلْهُ لِيْ نُوْرًا وَ طَهُوْرًا وَ حِرْزًا وَ اَمْنًامِنْ كُلِّ خَوْفٍ وَ شِفَآءً مِنْ كُلِّ دَآءٍ وَ سُقْمٍاَللّٰهُمَّ طَهِّرْنِيْ وَ طَهِّرْ لِيْ قَلْبِيْ وَ اشْرَحْ لِيْ صَدْرِيْوَ اَجْرِ عَلٰى لِسَانِيْ مَحَبَّتَكَ وَ مِدْحَتَكَوَ الثَّنَآء عَلَيْكَ فَاِنَّهٗ لاَ قُوَّةً لِيْ اِلاَّ بِكَوَ قَدْ عَلِمْتُ أَنَّ قِوَامَ دِيْنِيْ التَّسْلِيْمُ لِاَمْرِكَوَ الْاِتِّبَاعُ لِسُنَّةِ نَبِيِّكَ صَلَوَاتُكَ عَلَيْهِ وَ آلِهٖ",
    guidance:
      "I commence by the name of Allah and seek help from Him.O Allah render this ghusl an illumination for me and that it may purify me, protect me from all fears and be a cure for all ills. O Allah! Purify me and my heart, broaden my chest and that my tongue may utter words of love, adoration and praise for You as there is no strength for me but You and I know that my religion is submission to You",
  },
  {
    name: "Dua before Ihram",
    description:
      "اَللّٰهُمَّ اِنِّي اَسْأَلُكَ اَنْ تَجْعَلَنِي مِمَّنْ اسْتَجَابَ لَكَ وَ آمَنَ بِوَعْدِكَ وَاتَّبَعَ اَمْرَكَ فَاِنِّيْ عَبْدُكَ وَ فِي قَبْضَتِكَ لاَ اُوْقىٰ اِلاَّ مَا وَقَيْتَ وَ لاَ آخُذُ اِلاَّ مَا اَعْطَيْتَ وَ قَدْ ذَكَرْتَ الحَجَّ فَاَسْئَلُكَ اَنْ تَعْزِمَ لِيْ عَلَيْهِ عَلىٰ كِتَابِكَ وَ سُنَّةِ نَبِيِّكَ صَلَوَاتُكَ عَلَهْهِ وَ آلِهٖ وَ تُقَوِّيَنِيْ عَلىٰ مَا ضَعُفْتُ عَنْهُ وَ تُسَلِّمَ مِنِّيْ مَنَاسِكِي فِيْ يُسْرٍ مِنْكَ وَ عَافِيَةٍ وَاجْعَلْنِي مِنْ وَفْدِكَ الَّذِيْ رَضِيْتَ وَارْتَضَيْتَ وَ سَمَّيْتَ وَ كَتَبْتَ",
    guidance:
      "O Allah! Include me among those who have responded to Your call, have faith in Your promise and follow Your command, for I am Your slave. I am in Your confinement. I cannot be saved except by You, and cannot take except what You grant. You have reminded us of Hajj. I beseech You to make me firm upon Your Book and the practices of Your Prophet (S.A.W.). Grant me strength where I am weak, and enable me to perform my rituals with ease, health and well-being. Include me among those whose arrival pleases You, whom You are pleased with, whom You call by name and whose names You have recorded.",
  },
  {
    name: "Ihram declaration",
    description:
      "اُحْرِمُ لَكَ شَعْرِي وَ بَشَرِيْ وَ لَحْمِيْ وَ دَمِيْ وَ عِظَامِيْ وَ مُخِّيْ وَ عَصَبِيْ مِنَ النِسَآءِ وَ الْثِّيَابِ وَ الطِّيْبِ اَبْتَغِيْ بِذَلٰكَ وَجْهَكَ وَ الدَّارَ الآخِرَةِ",
    guidance:
      "For Your sake, I place my hair, body, flesh, blood, bones, brain and nerves under the restrictions of Ihram. I abstain from relations with women, ordinary clothes and perfume, seeking Your pleasure and the Hereafter.",
  },
  {
    name: "Dua while wearing Ihram",
    description:
      "وَ اُؤَدِّيْ فِيْهِ فَرْضِيْ وَ اَعْبُدُ فِيْهِ رَبِّيْوَ اَنْتَهِيْ فِيْهِ اِلٰى مَا اَمَرَنِيْاَلْحَمْدُ لِلهِ الَّذِيْ قَصَدْتُهٗ فَبَلَّغَنِيْوَ اَرِدْتُهٗ فَاَعَانَنِيْ وَ قَبِلَنِيْ وَ لَمْ يَقْطَعْ بِيْوَ كَهْفِيْ وَ حِرْزِيْ وَ ظَهْرِيْ وَ مَلاَذِيْ وَ رَجَآئِيْوَ مَنْجَايَ وَ ذُخْرِيْ وَ عُدَّتِيْ فِيْ شِدَّتِيْ وَ رَخَآئِيْ",
    guidance:
      "All praise to Allah who has graced me with clothes to cover my body,and reach where He has commanded me. All praise be to Allah who, when I directed my course towards Him, reached me. When I directed my intentions towards Him, assisted me, drew me closer and did not shatter me; when I sought His pleasure, granted me peace. He is my fort, refuge, protector, support, hope, salvation, saviour and my provider in times of hardship and comfort.",
  },
  
  // {
  //   name: "Dua for completing Hajj and Umrah",
  //   description:
  //     "اَللّٰهُمَّ اِنِّيْ خَرَجْتُ مِنْ شُقَّةٍ بَعِيْدَةٍ وَ اَنْفَقْتُ مَالِيْ اِبْتِغَآءَ مَرْضَاتِكَ اَللّٰهُمَّ فَتَمِّمْ لِيْ حَجَّتِيْ وَ عُمْرَتِيْ",
  //   guidance:
  //     "O Allah! I have travelled from far and have spent my wealth to attain Your pleasure. O Allah! Complete my Hajj and Umrah for me.",
  // },
  {
    name: "Talbiyah",
    description:
      "لَبَّيْكَ اللَّهُمَّ لَبَّيْك، لَبَّيْكَ لاَ شَرِيْكَ لَكَ لَبَّيْك، إِنَّ الْحَمْدَ وَ النِّعْمَةَ لَكَ وَ الْمُلْكُ لاَ شَرِيْكَ لَكَ لَبَّيْكَ",
    guidance:
      "Here I am, O Allah, here I am. Here I am; You have no partner, here I am. Indeed, all praise and blessings belong to You, and sovereignty is Yours. You have no partner. Here I am.",
  },
   {
    name: "Intention for Umrat-ut-Tamattu'",
    description:
      "اَللّٰهُمَّ اِنِّيْ اُرِيْدُ التَّمَتُّعَ بِالْعُمْرَةِ اِلٰى الحَجِّ عَلٰى كِتَابِكَ وَ سُنَّةِ نَبِيِّكَ صَلَوَاتُكَ عَلَيْهِ وَ آلِهٖ فَاِنْ عَرَضَ لِي عَارِضٌ يَحْبِسُنِيْ فَحَلَّنِيْ حَيْثُ حَبَسْتَنِيْ بِقَدَرِكَ الَّذِيْ قَدَّرْتَ عَلَيَّ اَللّٰهُمَّ اِنْ لَمْ تَكُنْ حَجَّةً فَعُمْرَةً",
    guidance:
      "O Allah! I intend to perform Umrat-ut-Tamattu' for Hajj, in accordance with Your Book and the practice of Your Prophet (S.A.W.). If any impediment comes in my way, then release me from Ihram wherever You prevent me from continuing, according to Your decree. O Allah! If I cannot complete Hajj, then let it at least be Umrah.",
  },
  
  // {
  //   name: "Additional Talbiyah (70 times)",
  //   description: 
  //   "لَبَّيْكَ ذَ الْمَعَارِجِ لَبَّيْكَ، لَبَّيْكَ دَاعِيًا اِلٰى دَارِ السَّلاَمِ لَبَّيْكَ، لَبَّيْكَ غَفَّارَ الذُّنُوْبِ لَبَّيْكَ، لَبَّيْكَ اَهْلَ التَّلْبِيَةِ لَبَّيْكَ، لَبَّيْكَ ذَا الْجَلاَلِ وَ الْاِكْرَامِ لَبَّيْكَ، لَبَّيْكَ تُبْدِءُ وَ الْمُعَادُ اِلَيْكَ لَبَّيْكَ، لَبَّيْكَ تَسْتَغْنِيْ وَ يُفْتَقَرُ اِلَيْكَ لَبَّيْكَ، لَبَّيْكَ مَرْهُوْبًا وَ مَرْغُوْبًا اِلَيْكَ لَبَّيْكَ، لَبَّيْكَ اِلٰهَ الْحَقِّ لَبَّيْكَ، لَبَّيْكَ ذَا النَّعْمَآءِ وَ الْفَضْلِ الْحَسَنِ الْجَمِيْلِ لَبَّيْكَ، لَبَّيْكَ كَشَّافَ الْكُرَبِ الْعِظَامِ لَبَّيْكَ، لَبَّيْكَ عَبْدُكَ وَ ابْنُ عَبْدَيْكَ لَبَّيْكَ، لَبَّيْكَ يَا كَرِيْمُ لَبَّيْكَ",
  //   guidance:
  //   "I am present, O Most High, I am present. I am present, O You who call towards the Abode of Peace, I am present. I am present, O Forgiver of sins, I am present. I am present, O One worthy of receiving the Talbiyah, I am present. I am present, O Possessor of Majesty and Honour, I am present. I am present, O You who originate creation and to whom all shall return, I am present. I am present, O You who are Self-Sufficient and to whom all turn in need, I am present. I am present, O You who are feared and desired, I am present. I am present, O True God, I am present. I am present, O Possessor of blessings, grace, goodness and beauty, I am present. I am present, O Remover of great calamities, I am present. I am present, Your servant and the son of Your two servants, I am present. I am present, O Most Generous, I am present."
  // }
];




export const metadata: Metadata = {
  title: "Ritual Guidance | Pure Path",
  description:
    "Explore Pure Path ritual guidance for important Makkah and Madinah pilgrimage places.",
};

export default function RitualGuidancePage() {
  return (
    <main className="min-h-screen bg-[#fbfbfa] text-[#17211f]">
      <RitualHero />
      {/* <OverviewSection /> */}
      <PlacesSection
        eyebrow="Makkah"
        title="Ritual places in Makkah"
        description="These are the key places where pilgrims complete the core rites of Umrah and Hajj, with practical group guidance at each step."
        places={makkahPlaces}
      />
      <PlacesSection
        eyebrow="Madinah"
        title="Ritual places in Madinah"
        description="Madinah visits are arranged with reverence, clear timing, and calm movement so pilgrims can focus on prayer and reflection."
        places={madinahPlaces}
        alternate
      />

      <PlacesSection
        eyebrow="Ehram"
        title="Dua's during Ehram Preperations"
        description="These are Dua's which a pilgrim recite during Ehram's preperations."
        places={Ehram}
      />
    </main>
  );
}

function RitualHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-[#dfcfb5] bg-white pt-20">
      <Image
        src="/about-kaaba.png"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-center opacity-30"
      />
      <div className="absolute inset-0 bg-white/72" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#fbfbfa] to-transparent" />

      <LandingHeader />

      <div className="relative z-10 mx-auto flex min-h-[330px] max-w-5xl flex-col items-center justify-center px-5 py-14 text-center sm:px-8 sm:py-18">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#075f42]">
          Ritual Guidance
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-tight text-[#202020] sm:text-6xl">
          Ritual Places and Dua's <br></br>
          to make your Journey <br></br>
          easy and Peaceful<br></br>
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[#40505a] sm:text-lg">
          A clear guide to the sacred places pilgrims visit, with practical
          support for movement, timing, worship preparation, and group care.
        </p>
      </div>
    </section>
  );
}

// function OverviewSection() {
//   return (
//     <section className="bg-[#fbfbfa] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
//       <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
//         <div className="overflow-hidden rounded-lg border-2 border-[#d89c34] bg-[#075f42] shadow-[0_22px_60px_rgba(7,95,66,0.16)]">
//           <div className="relative aspect-[1.05] min-h-[320px]">
//             <Image
//               src="/pure-path-hero.png"
//               alt="Pilgrims gathered near the Kaaba in Makkah"
//               fill
//               sizes="(max-width: 1024px) 90vw, 38vw"
//               className="object-cover object-center"
//             />
//             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#075f42]/10 to-[#075f42]/75" />
//           </div>
//         </div>

//         <div>
//           <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#075f42]">
//             Guided Journey
//           </p>
//           <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-[#202020] sm:text-5xl">
//             Know where you are going before each sacred step
//           </h2>
//           <p className="mt-6 max-w-3xl text-base leading-7 text-[#40505a] sm:text-lg">
//             Pure Path prepares pilgrims with simple briefings, route awareness,
//             and group coordination for the major places connected with Hajj,
//             Umrah, and Madinah visits.
//           </p>

//           <div className="mt-8 grid gap-4 sm:grid-cols-3">
//             {["Route clarity", "Ritual timing", "Group support"].map((item) => (
//               <div
//                 key={item}
//                 className="rounded-lg border border-[#d9e3df] bg-white p-4 text-sm font-bold text-[#075f42] shadow-sm"
//               >
//                 {item}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

function PlacesSection({
  eyebrow,
  title,
  description,
  places,
  alternate = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  places: RitualPlace[];
  alternate?: boolean;
}) {
  return (
    <section
      className={`px-5 py-16 sm:px-8 sm:py-20 lg:px-12 ${
        alternate ? "bg-white" : "pure-path-pattern bg-[#075f42] text-white"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p
              className={`text-sm font-bold uppercase tracking-[0.18em] ${
                alternate ? "text-[#075f42]" : "text-[#f0b34b]"
              }`}
            >
              {eyebrow}
            </p>
            <h2
              className={`mt-3 font-serif text-4xl leading-tight sm:text-5xl ${
                alternate ? "text-[#202020]" : "text-white"
              }`}
            >
              {title}
            </h2>
          </div>
          <p
            className={`max-w-3xl text-base leading-7 sm:text-lg ${
              alternate ? "text-[#40505a]" : "text-white/85"
            }`}
          >
            {description}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {places.map((place) => (
            <PlaceCard key={place.name} place={place} />
          ))}
        </div>

        {alternate ? (
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/services"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#075f42] px-7 text-base font-semibold text-white transition hover:bg-[#d89c34] hover:text-[#17211f] focus:outline-none focus:ring-4 focus:ring-[#075f42]/25"
            >
              Back to Services
            </Link>
            <Link
              href="/packages"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#d89c34] bg-white px-7 text-base font-semibold text-[#075f42] transition hover:bg-[#d89c34] hover:text-[#17211f] focus:outline-none focus:ring-4 focus:ring-[#d89c34]/25"
            >
              View Packages
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function PlaceCard({ place }: { place: RitualPlace }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-[#d9e3df] bg-white p-5 text-[#17211f] shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#b7791f]">
            {place.location}
          </p>
          <h3 className="mt-2 font-serif text-2xl leading-tight text-[#075f42]">
            {place.name}
          </h3>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#075f42] text-[#f0b34b]">
          <PlaceIcon />
        </span>
      </div>

      <p className="mt-4 text-sm leading-6 text-[#40505a]">
        {place.description}
      </p>
      <p className="mt-5 border-t border-[#d9e3df] pt-4 text-sm font-semibold leading-6 text-[#17211f]">
        {place.guidance}
      </p>
    </article>
  );
}

function PlaceIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M12 21s7-5.1 7-12a7 7 0 0 0-14 0c0 6.9 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}
