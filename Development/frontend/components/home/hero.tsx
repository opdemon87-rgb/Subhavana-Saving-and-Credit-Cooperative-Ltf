import { Building2, Calculator, HandCoins, PiggyBank, ShieldCheck } from 'lucide-react'

const quickActions = [
  { title: 'Savings options', desc: 'Explore account types', icon: PiggyBank, href: '#rates' },
  { title: 'Apply for Loan', desc: 'Submit a request for review', icon: HandCoins, href: '/apply-loan' },
  { title: 'Calculate EMI', desc: 'Plan repayments', icon: Calculator, href: '#emi' },
]

export function Hero() {
  return (
    <section id="about" className="relative bg-secondary">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-20 pt-12 md:pb-28 md:pt-16 lg:grid-cols-2 lg:pb-36">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3 py-1 text-xs font-semibold text-primary">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Subhavana Saving and Credit Cooperative
          </span>
          <h1 className="mt-5 text-pretty text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            सुभावना बचत तथा ऋण सहकारी संस्था लि.{' '}
            <span className="text-primary">सदस्यको सहकारी</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Explore savings options, loan applications, and member services.
            Contact the cooperative to confirm current availability, terms, and
            eligibility.
          </p>

          <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            <div>
              <dt className="text-xs text-muted-foreground">Member services</dt>
              <dd className="text-2xl font-bold text-foreground">Savings</dd>
            </div>
            <div className="border-l pl-8">
              <dt className="text-xs text-muted-foreground">Member services</dt>
              <dd className="text-2xl font-bold text-foreground">Loans</dd>
            </div>
            <div className="sm:border-l sm:pl-8">
              <dt className="text-xs text-muted-foreground">Established</dt>
              <dd className="text-2xl font-bold text-foreground">2065 B.S.</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-100 via-emerald-50 to-amber-100 shadow-xl">
            <div className="text-center">
              <span className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-white/80 text-primary shadow-sm">
                <Building2 className="size-10" aria-hidden="true" />
              </span>
              <p className="mt-4 font-semibold text-foreground">Community photo pending</p>
              <p className="mt-1 text-sm text-muted-foreground">
                An approved cooperative image can be added here.
              </p>
            </div>
          </div>
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border bg-background p-4 shadow-lg sm:left-6">
            <span className="flex size-10 items-center justify-center rounded-full bg-gold/15 text-amber-700">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">Need product details?</p>
              <p className="text-xs text-muted-foreground">
                Confirm current terms with the cooperative.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-8 px-4 pb-10 md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:translate-y-1/2 md:pb-0">
        <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {quickActions.map(({ title, desc, icon: Icon, href }) => (
            <li key={title}>
              <a
                href={href}
                className="group flex h-full flex-col gap-3 rounded-2xl border bg-background p-4 shadow-lg transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl md:p-5"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground md:text-base">
                    {title}
                  </span>
                  <span className="block text-xs text-muted-foreground">{desc}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}