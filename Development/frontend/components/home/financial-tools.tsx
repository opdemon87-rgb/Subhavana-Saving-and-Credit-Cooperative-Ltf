import { EmiCalculator } from './emi-calculator'
import { SavingsReturnCalculator } from './savings-return-calculator'

export function FinancialTools() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:py-24" aria-labelledby="financial-tools-title">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Planning tools
        </p>
        <h2 id="financial-tools-title" className="mt-2 text-3xl font-bold tracking-tight">
          Explore your options
        </h2>
        <p className="mt-4 text-muted-foreground">
          These calculators provide estimates only. Confirm current terms with
          the cooperative before making a financial decision.
        </p>
      </div>
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
        <EmiCalculator />
        <SavingsReturnCalculator />
      </div>
    </section>
  )
}
