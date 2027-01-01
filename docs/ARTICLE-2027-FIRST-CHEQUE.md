# Article draft plan — "Your first 2027 pay cheque, province by province"

Publish: 2027-01-01 with the 2027 engine (branch `tax-2027`). Every figure comes from the engine. The script is
`~/Code/llmbench-key/firstcheque.ts`, kept local and outside this public repo; it runs the 2026 and 2027 engines side by side.

## The two stories, in this order

1. **The year as a whole: nearly everyone keeps a little more in 2027.**
   - Why: the CPP base rate is cut from 4.95% to 4.75%, the first cut since the enhancement began. Brackets are indexed 2.6%.
   - At $65,000, bi-weekly, the gain is $9.68–$21.10 a cheque, or $252–$549 a year.
   - Newfoundland and Labrador gains most, because its BPA goes from $13,094 to $15,495.
   - BC gains least among the large provinces, because it froze its brackets and credits for 2027–2030.
   - EI goes the other way: up from 1.63% to 1.64%.
2. **And yet the first January cheque is smaller than the last December one, for anyone above roughly $76,700.**
   - In December, CPP and EI had already hit their annual maximums and stopped. In January they restart from zero.
   - Rough size, Ontario:
     - at $85k, about $100 less (CPP and EI restart; CPP2 stops for now);
     - at $120k, about $330 less.
   - **Compute exactly before publishing.** This needs a per-cheque (cumulative) calculation, not the annual average.
     T4127 Chapter 6 gives the cumulative method; check it against PDOC for 3 cases.

## Table

All 12 jurisdictions outside Quebec, at four salaries ($45k / $65k / $85k / $120k). Columns: 2026 take-home,
2027 take-home, change per year, change per cheque. Add Quebec when Revenu Québec publishes TP-1015.F-V 2027-01.

## Not in the article

Anything about AI models. That belongs to the leaderboard page; the two pages link each other.
