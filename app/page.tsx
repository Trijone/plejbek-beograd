import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0c0708] text-stone-100">
      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(185,28,28,0.55),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(251,146,60,0.22),transparent_28%),linear-gradient(135deg,#14090b_0%,#070506_65%,#000_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.6))]" />

        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-7">
          <header className="flex items-center justify-between border-b border-white/10 pb-5">
            <div>
              <p className="text-lg font-bold tracking-wide">
                Плејбек театар Београд
              </p>
              <p className="text-xs uppercase tracking-[0.28em] text-red-300/80">
                Playback Theatre Belgrade
              </p>
            </div>

            <nav className="hidden gap-7 text-sm text-stone-300 md:flex">
              <a href="#sta-je" className="hover:text-white">
                Шта је плејбек
              </a>
              <a href="#o-nama" className="hover:text-white">
                О нама
              </a>
              <a href="#predstava" className="hover:text-white">
                Представа
              </a>
              <a href="#programi" className="hover:text-white">
                Програми
              </a>
              <a href="#kontakt" className="hover:text-white">
                Контакт
              </a>
            </nav>
          </header>

          <div className="grid flex-1 items-center gap-12 py-20 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="mb-6 inline-flex rounded-full border border-red-200/25 bg-white/10 px-4 py-2 text-sm text-red-100 backdrop-blur">
                Интерактивно позориште истинитих прича
              </p>

              <h1 className="mb-7 max-w-3xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
                Ваше приче оживљавају на сцени.
              </h1>

              <p className="mb-9 max-w-2xl text-lg leading-8 text-stone-300 md:text-xl">
                Публика дели приче из свог живота, а ансамбл их одмах претвара
                у сценске слике — кроз импровизацију, покрет, глас и музику.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#predstava"
                  className="rounded-full bg-red-700 px-8 py-4 text-center font-bold text-white shadow-2xl shadow-red-950/50 transition hover:bg-red-600"
                >
                  Следећа представа
                </a>

                <a
                  href="#kontakt"
                  className="rounded-full border border-white/25 bg-white/5 px-8 py-4 text-center font-bold text-white backdrop-blur transition hover:bg-white/10"
                >
                  Закажите наступ
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-5 rounded-[3rem] bg-red-800/20 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-black/35 p-4 shadow-2xl backdrop-blur">
                <div className="relative min-h-[430px] overflow-hidden rounded-[2rem]">
                  <Image
                    src="/images/hero-playback.png"
                    alt="Плејбек театар Београд - представа са публиком"
                    fill
                    className="object-cover"
                    priority
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  <div className="absolute bottom-0 left-0 p-7">
                    <p className="mb-3 text-sm uppercase tracking-[0.3em] text-red-100/80">
                      на сцени
                    </p>
                    <p className="max-w-sm text-3xl font-bold leading-tight">
                      Нема унапред написаног текста. Свака прича настаје овде и
                      сада.
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/8 p-6">
                    <p className="text-4xl font-black text-red-300">2015</p>
                    <p className="mt-2 text-sm leading-6 text-stone-300">
                      година оснивања трупе
                    </p>
                  </div>

                  <div className="rounded-[1.5rem] border border-white/10 bg-white/8 p-6">
                    <p className="text-4xl font-black text-red-300">∞</p>
                    <p className="mt-2 text-sm leading-6 text-stone-300">
                      приче, сусрети и сценски одговори
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLEDECA PREDSTAVA */}
      <section id="predstava" className="bg-[#080606] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-[2.5rem] border border-red-200/15 bg-gradient-to-br from-red-950/45 to-white/[0.04]">
            <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative min-h-[320px]">
                <Image
                  src="/images/predstava.png"
                  alt="Плејбек представа"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              </div>

              <div className="p-8 md:p-12">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-red-300">
                  Следећа представа
                </p>

                <h2 className="mb-5 text-3xl font-black tracking-tight md:text-5xl">
                  Плејбек представа — истините приче публике
                </h2>

                <p className="mb-8 text-lg leading-8 text-stone-300">
                  Позивамо вас на вече у коме лична искуства, сећања и тренуци
                  из живота постају заједничко сценско искуство. Публика дели
                  приче, а ансамбл их одмах оживљава кроз импровизацију,
                  покрет, глас и музику.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                    <p className="mb-1 text-sm text-stone-400">
                      Датум и време
                    </p>
                    <p className="text-xl font-bold text-white">
                      Четвртак, 18. јун 2026. у 20:30
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                    <p className="mb-1 text-sm text-stone-400">Место</p>
                    <p className="text-xl font-bold text-white">
                      Теразије 5, Београд
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="#kontakt"
                    className="inline-flex rounded-full bg-red-700 px-7 py-3 font-bold text-white transition hover:bg-red-600"
                  >
                    Резервације и информације
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STA JE */}
      <section id="sta-je" className="bg-[#120b0d] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-3xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-red-400">
              Шта је плејбек театар
            </p>

            <h2 className="text-4xl font-black tracking-tight md:text-5xl">
              Позориште у коме публика није само посматрач.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <article className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7">
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-red-300">
                01 / прича
              </p>
              <h3 className="mb-3 text-2xl font-bold">
                Неко подели доживљај
              </h3>
              <p className="leading-7 text-stone-300">
                То може бити успомена, тренутак, питање, радост, губитак,
                дилема или мала свакодневна сцена.
              </p>
            </article>

            <article className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7">
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-red-300">
                02 / слушање
              </p>
              <h3 className="mb-3 text-2xl font-bold">
                Водитељ и ансамбл слушају
              </h3>
              <p className="leading-7 text-stone-300">
                Причи се приступа пажљиво, без процењивања и без објашњавања.
                Тражи се њена унутрашња слика.
              </p>
            </article>

            <article className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7">
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-red-300">
                03 / игра
              </p>
              <h3 className="mb-3 text-2xl font-bold">
                Прича се враћа на сцену
              </h3>
              <p className="leading-7 text-stone-300">
                Глумци и музичар је обликују кроз импровизацију, покрет,
                метафору, ритам и сценску композицију.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* O NAMA */}
      <section id="o-nama" className="bg-[#080606] px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-red-400">
              О нама
            </p>

            <h2 className="mb-8 text-4xl font-black tracking-tight md:text-5xl">
              Плејбек Београд
            </h2>

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
              <Image
                src="/images/predstava.png"
                alt="Плејбек представа"
                width={900}
                height={650}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 text-lg leading-8 text-stone-300">
            <p>
              Плејбек Београд је трупа основана 2015. године под окриљем
              Српске психодрамске асоцијације „СПА Морено“, уз подршку чланова
              лондонске трупе Playback South.
            </p>

            <p>
              Иницијативу је покренуо др Душан Поткоњак, један од утемељивача
              психодраме на овим просторима. Током година трупа је учествовала
              на националним конгресима психотерапије, фестивалима извођачких
              уметности и бројним јавним догађајима.
            </p>

            <p className="rounded-3xl border border-red-200/15 bg-red-950/20 p-6 text-red-50">
              Плејбек театар није психотерапија, али подстиче емпатију,
              повезивање и дубље разумевање личног искуства.
            </p>
          </div>
        </div>
      </section>

      {/* PROGRAMI */}
      <section id="programi" className="bg-[#120b0d] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-3xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-red-400">
              Програми
            </p>

            <h2 className="text-4xl font-black tracking-tight md:text-5xl">
              Представе, радионице, курсеви и тематски програми.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-8">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-red-300">
                За публику
              </p>

              <h3 className="mb-4 text-2xl font-bold">Јавне представе</h3>

              <p className="mb-7 leading-7 text-stone-300">
                Вечери у којима публика доноси теме, приче и доживљаје, а
                ансамбл их одмах претвара у живо позориште — кроз
                импровизацију, покрет, глас и музику.
              </p>

              <a
                href="#kontakt"
                className="font-bold text-red-300 hover:text-red-200"
              >
                Питај за следећи датум →
              </a>
            </article>

            <article className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06]">
              <div className="relative h-56">
                <Image
                  src="/images/radionica.png"
                  alt="Плејбек радионица"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>

              <div className="p-8">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-red-300">
                  За групе
                </p>

                <h3 className="mb-4 text-2xl font-bold">Радионице</h3>

                <p className="mb-7 leading-7 text-stone-300">
                  Рад са групама кроз импровизацију, слушање, телесну
                  присутност, сценски одговор и заједничку рефлексију.
                  Радионице могу бити уводне, едукативне, искуствене или
                  прилагођене конкретној групи.
                </p>

                <a
                  href="#kontakt"
                  className="font-bold text-red-300 hover:text-red-200"
                >
                  Закажи радионицу →
                </a>
              </div>
            </article>

            <article className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-8">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-red-300">
                За полазнике
              </p>

              <h3 className="mb-4 text-2xl font-bold">Курс плејбек театра</h3>

              <p className="mb-7 leading-7 text-stone-300">
                Курс је намењен онима који желе да се упознају са основама
                плејбек театра: слушањем личне приче, сценском импровизацијом,
                радом у ансамблу, покретом, гласом и одговором на причу
                публике.
              </p>

              <a
                href="#kontakt"
                className="font-bold text-red-300 hover:text-red-200"
              >
                Пријави се за курс →
              </a>
            </article>

            <article className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-8">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-red-300">
                За организације
              </p>

              <h3 className="mb-4 text-2xl font-bold">
                Тим билдинг и тематски програми
              </h3>

              <p className="mb-7 leading-7 text-stone-300">
                Плејбек програм може бити припремљен за различите теме:
                комуникацију у тиму, поверење, промене, конфликте, сарадњу,
                лидерство, припадност, професионалне изазове или културу
                организације.
              </p>

              <a
                href="#kontakt"
                className="font-bold text-red-300 hover:text-red-200"
              >
                Предложи тему →
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* KONTAKT */}
      <section id="kontakt" className="bg-[#080606] px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-red-950/35 to-white/[0.04] p-8 text-center md:p-14">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-red-400">
            Контакт
          </p>

          <h2 className="mb-6 text-4xl font-black tracking-tight md:text-5xl">
            Позовите нас у свој простор.
          </h2>

          <p className="mx-auto mb-10 max-w-2xl text-lg leading-8 text-stone-300">
            За представе, радионице, гостовања, конференције, школе,
            организације и културне програме.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:kontakt@plejbekbeograd.rs"
              className="rounded-full bg-red-700 px-8 py-4 font-bold text-white transition hover:bg-red-600"
            >
              kontakt@plejbekbeograd.rs
            </a>

            <a
              href="#"
              className="rounded-full border border-white/25 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Instagram / Facebook
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black px-6 py-8 text-center text-sm text-stone-500">
        © 2026 Плејбек театар Београд
      </footer>
    </main>
  );
}