import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import LChamaHeader from '@/components/LChamaHeader';
import LChamaFooter from '@/components/LChamaFooter';
import { Button } from '@/components/ui/button';
import { HeroReveal, HeroRevealItem } from '@/components/motion/HeroReveal';
import { CountUp } from '@/components/motion/CountUp';
import { LandingFAQ } from '@/components/LandingFAQ';
import { getVisitorState } from '@/lib/landing-auth';
import { PRODUCTS, LOAN_INTEREST, PROCESSING_FEE, WITHDRAWAL_FEE } from '@/lib/landing-content';
import { RATES_EFFECTIVE } from '@/lib/legal';
import { LUDEVA_LOGIN_URL } from '@/lib/ludeva-links';

const FEATURES = [
  {
    image: '/images/feature-ledger.svg',
    title: 'A ledger everyone can read',
    body: 'Contributions, reconciliation and remittance reminders are recorded automatically. Every member sees the same audit trail on one dashboard, so nobody keeps the books in a notebook.',
  },
  {
    image: '/images/feature-guarantee.svg',
    title: 'Loans your people vouch for',
    body: 'Loan approvals rest on guarantors from inside the chama and sign-off from your officials, not on a credit score.',
  },
  {
    image: '/images/feature-treasury.svg',
    title: 'One treasury for the whole group',
    body: 'Investment chamas, merry-go-rounds, welfare groups, diaspora chamas and bodaboda associations can pool deposits, manage liquidity and lend internally from one place.',
  },
];

const STEPS = [
  { title: 'Start your chama', body: 'Create an account, name the group and pick a monthly contribution level. There is no signup fee.' },
  { title: 'Invite your members', body: 'Send each member an invite link. They join with their phone number and see only your chama.' },
  { title: 'Save, guarantee, borrow', body: 'Members contribute each month. A loan needs two guarantors, then your officials approve it and funds are disbursed by M-Pesa.' },
];

// Headline figures for the "at a glance" strip. Product rates come straight
// from landing-content, so they match /products exactly.
const GLANCE = [
  ...PRODUCTS.filter((p) => p.rate).map((p) => ({
    label: p.name,
    figure: p.rate as string,
    note: 'per year',
  })),
  { label: 'Loan interest', figure: LOAN_INTEREST, note: 'per month, up to 6 months' },
  { label: 'Loan processing fee', figure: PROCESSING_FEE, note: 'once, on the loan amount' },
  { label: 'Withdrawal fee', figure: WITHDRAWAL_FEE, note: 'external chamas; no other hidden charges' },
];

const EXPLORE = [
  { title: 'Products and rates', body: 'Savings, shares, junior accounts and last expense cover, with the rate and its effective date.', href: '/products' },
  { title: 'Loans', body: 'Terms, fees and how guarantors work, stated plainly before you sign up.', href: '/loans' },
  { title: 'Fundraising', body: 'Start or support a community campaign for welfare, medical costs or education.', href: '/fundraising' },
  { title: 'Diaspora chamas', body: 'Contribute, guarantee and vote from another country or time zone.', href: '/diaspora' },
];

export default async function LandingPage() {
  const { hasAccount, ctaHref, alreadyOnboarded } = await getVisitorState();

  const [poolTotal, activeChamaCount] = await Promise.all([
    prisma.loanAccount.aggregate({ _sum: { balance: true } }),
    prisma.team.count({ where: { approvalStatus: 'APPROVED' } }),
  ]);
  const totalPooled = poolTotal._sum.balance ?? 0;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <LChamaHeader />
      <main className="flex-1">
        {/* HERO — full-bleed banner under the transparent header; copy on the
            left, the group photo on the right, small cards floating over it */}
        <section
          data-hero
          className="relative -mt-[4.5rem] flex min-h-[100svh] flex-col overflow-hidden bg-[#030c1c] text-white"
        >
          {/* Banner. Its left edge is the same navy as the section, so it
              dissolves into the page; on phones it sits at the bottom. */}
          <Image
            src="/images/lchama-hero-banner.webp"
            alt="Members of a chama laughing together over a phone"
            fill
            priority
            sizes="100vw"
            className="hero-banner scale-[1.03] object-contain object-bottom md:object-right"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#030c1c_0%,rgba(3,12,28,0.82)_34%,rgba(3,12,28,0.12)_70%,transparent_100%)] max-md:bg-[linear-gradient(180deg,rgba(3,12,28,0.55)_0%,rgba(3,12,28,0.92)_38%,rgba(3,12,28,0.2)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,12,28,0.6)_0%,transparent_22%,transparent_70%,rgba(3,12,28,0.7)_100%)]" />
          <div aria-hidden="true" className="hero-atmosphere pointer-events-none absolute inset-0" />

          {/* Floating note — sample ledger, top right */}
          <div className="absolute right-6 top-32 z-10 hidden w-64 items-start gap-3 rounded-2xl bg-white/95 p-4 text-[hsl(222_47%_11%)] shadow-xl backdrop-blur lg:flex xl:right-12">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime-brand">
              <ShieldCheck className="h-[18px] w-[18px]" />
            </span>
            <div>
              <p className="text-[11px] font-medium text-slate-500">Sunrise Chama · 12 members</p>
              <p className="font-figures text-lg font-bold leading-tight">KES 85,000</p>
              <p className="text-[11px] text-slate-500">Saved this cycle · sample data</p>
            </div>
          </div>

          <div className="container relative z-10 mx-auto flex flex-1 flex-col justify-center px-4 pb-72 pt-32 md:pb-28 lg:px-6">
            <HeroReveal>
              <div className="max-w-3xl">
                <HeroRevealItem>
                  <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime-brand shadow-[0_0_10px_hsl(var(--lime))]" />
                    L-Chama by Ludeva · Group savings &amp; loans
                  </span>
                </HeroRevealItem>

                <HeroRevealItem>
                  <h1 className="hero-heading mt-6 text-[2.15rem] sm:text-[2.85rem] lg:text-[4rem]">
                    Your chama&apos;s
                    <br />
                    money, on the{' '}
                    <span className="text-lime-gradient">record.</span>
                  </h1>
                </HeroRevealItem>

                <HeroRevealItem>
                  <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-base">
                    Collect monthly contributions, guarantee each other&apos;s loans and see every shilling in one shared ledger.
                  </p>
                </HeroRevealItem>

                <HeroRevealItem className="mt-9">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    {hasAccount ? (
                      <Button asChild size="lg" className="h-12 rounded-full bg-lime-brand px-7 font-semibold text-[hsl(var(--lime-foreground))] hover:brightness-105">
                        <Link href={ctaHref}>
                          {alreadyOnboarded ? 'Go to my chama' : 'Continue setup'} <ArrowUpRight />
                        </Link>
                      </Button>
                    ) : (
                      <>
                        <Button asChild size="lg" className="h-12 rounded-full bg-lime-brand px-7 font-semibold text-[hsl(var(--lime-foreground))] hover:brightness-105">
                          <Link href="/start">
                            Start a chama <ArrowUpRight />
                          </Link>
                        </Button>
                        <Button
                          asChild
                          size="lg"
                          variant="outline"
                          className="h-12 rounded-full border-white/30 bg-white/10 px-7 text-white backdrop-blur hover:border-white hover:bg-white hover:text-[hsl(222_80%_10%)]"
                        >
                          <Link href="/join">
                            Join my chama <ArrowUpRight />
                          </Link>
                        </Button>
                      </>
                    )}
                  </div>
                  <Link
                    href="/products"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    Explore products, loans and rates <ArrowRight className="h-4 w-4" />
                  </Link>
                </HeroRevealItem>

                <HeroRevealItem className="mt-6">
                  <p className="text-sm text-white/65">
                    Already have a Ludeva account?{' '}
                    <a
                      href={LUDEVA_LOGIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-white underline underline-offset-4"
                    >
                      Log in to your Ludeva account
                    </a>
                  </p>
                  {totalPooled > 0 && (
                    <p className="mt-2 text-sm text-white/65">
                      <span className="font-figures font-semibold text-white">KES <CountUp value={totalPooled} /></span>{' '}
                      pooled across {activeChamaCount} chama{activeChamaCount === 1 ? '' : 's'}
                    </p>
                  )}
                </HeroRevealItem>
              </div>
            </HeroReveal>

            {/* Cards — floated bottom-right on desktop only */}
            <div className="absolute bottom-24 right-6 hidden w-[34rem] grid-cols-2 gap-3 lg:grid xl:right-12">
              <HeroCard href="/products" index="01 / Save together" title="Every shilling on the record." body="Contributions and reconciliation in one shared ledger." />
              <HeroCard href="/loans" index="02 / Borrow together" title="Loans your people vouch for." body="Guarantors and official sign-off, not a credit score." />
            </div>
          </div>

          <div className="container relative z-10 mx-auto flex items-center justify-between px-4 pb-7 text-[11px] font-medium uppercase tracking-[0.18em] text-white/70 lg:px-6">
            <span>L-Chama / By Ludeva</span>
            <a href="#trust" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              Scroll to explore <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* Plain-fact trust strip — no borrowed logos */}
        <section id="trust" aria-label="Who is behind L-Chama" className="border-y bg-card scroll-mt-0">
          <div className="container mx-auto px-4 py-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-2 text-sm text-muted-foreground">
            <span>Built and run by <strong className="text-foreground">Ludeva Plc</strong></span>
            <span>Deposits and loans paid by <strong className="text-foreground">M-Pesa</strong></span>
            <span>Each chama&apos;s data is <strong className="text-foreground">kept separate</strong></span>
            <span>Members in Kenya and <strong className="text-foreground">abroad</strong></span>
          </div>
        </section>

        {/* WHAT IT DOES */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-3xl md:text-4xl font-bold max-w-2xl leading-tight">
              Everything a chama does by hand, done in the open.
            </h2>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {FEATURES.map((f) => (
                <div key={f.title}>
                  <Image
                    src={f.image}
                    alt=""
                    width={640}
                    height={420}
                    className="w-full h-auto rounded-3xl border"
                  />
                  <h3 className="mt-6 font-headline text-xl font-semibold">{f.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS — a true sequence, so numbered */}
        <section id="how-it-works" className="bg-brand-dark py-16 md:py-24 scroll-mt-16">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-3xl md:text-4xl font-bold max-w-xl leading-tight">
              From first signup to first loan.
            </h2>
            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {STEPS.map((st, i) => (
                <li key={st.title} className="rounded-2xl border border-white/15 bg-white/[0.04] p-6">
                  <span className="font-figures text-4xl font-bold text-gold">{i + 1}</span>
                  <h3 className="mt-4 font-headline text-xl font-semibold">{st.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{st.body}</p>
                </li>
              ))}
            </ol>
            <Button asChild size="lg" className="mt-10 bg-white text-[hsl(224_71%_4%)] hover:bg-white/90">
              <Link href={hasAccount ? ctaHref : '/sign-up'}>
                {alreadyOnboarded ? 'Go to my chama' : 'Start a chama'} <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>

        {/* RATES AND FEES — the headline figures, up front */}
        <section aria-labelledby="rates-heading" className="border-y bg-card py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 id="rates-heading" className="font-headline text-3xl md:text-4xl font-bold max-w-2xl leading-tight">
              Rates and fees, up front.
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Rates effective {RATES_EFFECTIVE}. They are annual, indicative and not guaranteed, and can change.
            </p>
            <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {GLANCE.map((g) => (
                <div key={g.label} className="rounded-2xl border bg-background p-6">
                  <dt className="text-sm text-muted-foreground">{g.label}</dt>
                  <dd className="mt-2 font-figures font-headline text-3xl font-bold">{g.figure}</dd>
                  <dd className="mt-1 text-sm text-muted-foreground">{g.note}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
              <Link href="/products" className="inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4">
                All products and rates <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/loans" className="inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4">
                Loan terms and fees <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        {/* EXPLORE — detail lives on dedicated pages */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-3xl md:text-4xl font-bold max-w-xl leading-tight">
              More to explore.
            </h2>
            <ul className="mt-10 divide-y rounded-2xl border bg-card">
              {EXPLORE.map((x) => (
                <li key={x.href}>
                  <Link href={x.href} className="group flex items-center justify-between gap-6 px-6 py-5 transition-colors hover:bg-primary/[0.04]">
                    <span>
                      <span className="block font-headline text-xl font-semibold group-hover:text-primary transition-colors">{x.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground max-w-xl">{x.body}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div id="faq" className="scroll-mt-16">
          <LandingFAQ />
        </div>

        {/* CLOSING CTA */}
        <section className="bg-brand-dark py-16 md:py-24">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="font-headline text-3xl md:text-4xl font-bold leading-tight">Ready to put your chama on the record?</h2>
            <p className="mt-4 text-white/75">
              {alreadyOnboarded
                ? 'Head back to your chama dashboard.'
                : hasAccount
                  ? 'Finish setting up: pick a level and name your group.'
                  : 'Sign up in minutes. You own the chama and can invite everyone else right after.'}
            </p>
            <Button asChild size="lg" className="mt-8 bg-white text-[hsl(224_71%_4%)] hover:bg-white/90">
              <Link href={hasAccount ? ctaHref : '/sign-up'}>
                {alreadyOnboarded ? 'Go to my chama' : hasAccount ? 'Continue setup' : 'Start a chama'} <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <LChamaFooter />
    </div>
  );
}

// Hero artwork: an original illustration of a chama (a group of members, a
// shield for the guaranteed loans, coins for the pooled savings) with a small
// floating ledger card on top. The card is static, clearly labelled sample
// data, so the hero never depends on live (possibly zero) numbers.
function HeroCard({ href, index, title, body }: { href: string; index: string; title: string; body: string }) {
  return (
    <Link href={href} className="hero-card group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1">
      <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-500">{index}</p>
      <p className="mt-3 flex items-start justify-between gap-2 font-headline text-base font-semibold leading-snug">
        {title}
        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--chama-green))] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </p>
      <p className="mt-1.5 text-[12.5px] leading-snug text-slate-600">{body}</p>
    </Link>
  );
}
