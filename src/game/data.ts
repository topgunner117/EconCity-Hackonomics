import type { Budget, DepartmentKey, District, Scenario } from './types.js'

export const departments: { id: DepartmentKey; label: string; icon: string; description: string; color: string }[] = [
  { id: 'education', label: 'Education', icon: '▦', description: 'Schools, libraries, youth programs', color: 'var(--amber)' },
  { id: 'health', label: 'Health & Community', icon: '✚', description: 'Clinics, food access, community care', color: 'var(--brick)' },
  { id: 'safety', label: 'Public Safety', icon: '◈', description: 'Emergency response and prevention', color: 'var(--cobalt)' },
  { id: 'transport', label: 'Transportation', icon: '↔', description: 'Buses, streets, bike routes', color: 'var(--river)' },
  { id: 'housing', label: 'Housing', icon: '⌂', description: 'Affordability and neighborhood stability', color: 'var(--rose)' },
  { id: 'environment', label: 'Environment', icon: '♧', description: 'Parks, utilities, resilience', color: 'var(--park)' },
]

export const defaultBudget: Budget = {
  education: 4.5,
  health: 3.5,
  safety: 3.5,
  transport: 4.2,
  housing: 3.8,
  environment: 3.5,
}

export const districts: District[] = [
  {
    id: 'downtown', name: 'Downtown', subtitle: 'Civic core and transit hub', color: 'var(--cobalt)', population: '28,000', concern: 'Small businesses need reliable foot traffic.',
    facts: ['Retail vacancies rose 6% after last year’s roadwork.', 'The main bus station handles 31% of all daily trips.', 'Commercial property provides 38% of city revenue.'],
    residents: [{ name: 'Maya Ortiz', role: 'Café owner', district: 'downtown', quote: 'Construction is hard on us, but so is a street nobody can reach without a car.' }],
  },
  {
    id: 'riverside', name: 'Riverside', subtitle: 'Working waterfront', color: 'var(--river)', population: '34,500', concern: 'Long commutes and flood risk shape daily life.',
    facts: ['Average commute time is 54 minutes.', 'One in four homes sits in a flood-prone block.', 'Median rent increased faster here than wages last year.'],
    residents: [{ name: 'Devon Price', role: 'Warehouse technician', district: 'riverside', quote: 'A better bus line would save me time, but I worry rent will rise before my paycheck does.' }],
  },
  {
    id: 'midtown', name: 'Midtown', subtitle: 'Mixed neighborhood', color: 'var(--park)', population: '42,000', concern: 'Families want stronger schools and safer crossings.',
    facts: ['The elementary school is at 112% capacity.', 'Pedestrian injuries cluster around two intersections.', 'Local parks are the most-used public spaces in the city.'],
    residents: [{ name: 'Amina Shah', role: 'Parent and nurse', district: 'midtown', quote: 'I do not need a perfect plan. I need a plan my kids can feel by next year.' }],
  },
  {
    id: 'northview', name: 'Northview', subtitle: 'Homes, parks, and a strong tax base', color: 'var(--amber)', population: '20,800', concern: 'Residents ask where their taxes go.',
    facts: ['Northview contributes 22% of property-tax revenue.', 'Park access is above the city average.', 'Home values rose 9% while the city average rose 4%.'],
    residents: [{ name: 'Leo Bennett', role: 'Retired teacher', district: 'northview', quote: 'I support the city, but I need to see that every dollar is being used responsibly.' }],
  },
  {
    id: 'college', name: 'College Hill', subtitle: 'Campus, renters, and start-ups', color: 'var(--rose)', population: '26,400', concern: 'Growth brings jobs and pressure on rents.',
    facts: ['Student housing demand grew 14% this year.', 'New firms created 460 jobs near campus.', 'Renters make up 71% of households.'],
    residents: [{ name: 'Jules Kim', role: 'Student employee', district: 'college', quote: 'Every new café is great, unless it means my roommates and I have to move farther away.' }],
  },
  {
    id: 'industrial', name: 'Industrial Ward', subtitle: 'Factories and aging infrastructure', color: 'var(--brick)', population: '17,600', concern: 'Jobs depend on infrastructure that needs attention.',
    facts: ['The freight bridge is 48 years old.', 'Factory work supports 13% of local jobs.', 'Air-quality readings are highest on hot summer days.'],
    residents: [{ name: 'Samir Okafor', role: 'Machinist', district: 'industrial', quote: 'People talk about the factory like it is only smoke. It is also the reason my neighbors can pay rent.' }],
  },
]

export const scenarios: Scenario[] = [
  {
    id: 'inherited-gap', year: 1, title: 'A budget with a gap', location: 'downtown',
    briefing: 'EconCity begins your term with a smaller-than-expected revenue forecast. Essential services are funded, but there is no room for new projects without a difficult choice.',
    question: 'How will you close the gap?', concepts: ['Scarcity', 'Opportunity cost', 'Public debt'],
    choices: [
      { id: 'gap-trim', title: 'Trim every department a little', shortTitle: 'Across-the-board trim', summary: 'Reduce each department equally and protect the city from new debt.', cost: -1.5, funding: 'Recurring service reductions', uncertainty: 'Lower', affected: 'Every district', evidence: ['Equal cuts are easy to explain.', 'Some services can absorb a small reduction more easily than others.'], effects: { treasury: 7, trust: -3, opportunity: -2, wellbeing: -2 }, districtEffects: { midtown: 'Youth center hours are reduced.', riverside: 'Weekend clinic appointments become harder to find.' }, concepts: ['Scarcity', 'Equality versus equity'], why: 'Equal reductions treat departments the same, but communities do not start with the same needs.' },
      { id: 'gap-bond', title: 'Issue a short municipal bond', shortTitle: 'Borrow for stability', summary: 'Protect current services now and repay the cost with interest over future budgets.', cost: 1.2, funding: 'Municipal bond', uncertainty: 'Moderate', affected: 'Future city budgets', evidence: ['Borrowing can protect essential services during a temporary gap.', 'Debt creates an obligation that later budgets must carry.'], effects: { treasury: 3, trust: 2, wellbeing: 2, sustainability: 1 }, districtEffects: { downtown: 'City services continue without immediate layoffs.' }, delayed: { afterYears: 2, title: 'Bond payments arrive', effects: { treasury: -5 }, message: 'Annual debt payments now reduce the money available for new projects.' }, concepts: ['Public debt', 'Intertemporal choice'], why: 'Borrowing moves some of today’s cost into the future. It can be useful, but it is never free.' },
      { id: 'gap-tax', title: 'Raise property taxes', shortTitle: 'Raise revenue', summary: 'Increase recurring revenue to preserve services and create a small cushion.', cost: 0, funding: 'Property-tax increase', uncertainty: 'Moderate', affected: 'Homeowners and renters', evidence: ['Property taxes create recurring revenue.', 'Landlords may pass some cost through to renters when housing is scarce.'], effects: { treasury: 6, trust: -4, wellbeing: 1, opportunity: 1 }, districtEffects: { northview: 'Residents organize a tax forum.', college: 'Some landlords discuss rent increases.' }, concepts: ['Tax incidence', 'Public goods'], why: 'The person who sends a tax payment is not always the only person who bears its cost.' },
    ],
  },
  {
    id: 'transit', year: 2, title: 'The long way home', location: 'riverside',
    briefing: 'Riverside commuters are losing hours each week to slow, indirect trips. Downtown businesses also say they need more reliable customer access.',
    question: 'What should the city fund?', concepts: ['Externalities', 'Access to opportunity', 'Time lags'],
    choices: [
      { id: 'transit-bus', title: 'Fund a Riverside rapid bus route', shortTitle: 'Rapid bus route', summary: 'Create frequent service linking Riverside, Midtown, and Downtown.', cost: 2.1, funding: 'Transportation budget and bond reserve', uncertainty: 'Moderate', affected: 'Riverside, Midtown, Downtown', evidence: ['Riverside commute times are the longest in the city.', 'Existing roads have limited space for added lanes.'], effects: { treasury: -3, opportunity: 5, wellbeing: 3, sustainability: 4, trust: 3 }, districtEffects: { riverside: 'More residents can reach jobs without a car.', downtown: 'Foot traffic rises near the transit hub.' }, delayed: { afterYears: 2, title: 'Transit reshapes demand', effects: { opportunity: 4, sustainability: 3, wellbeing: -1 }, message: 'Reliable access attracts new businesses, but demand near stations begins raising rents.' }, concepts: ['Externalities', 'Access to opportunity'], why: 'Transit can create benefits for riders, employers, and the environment at the same time. Those spillover benefits are externalities.' },
      { id: 'transit-road', title: 'Add lanes to the Riverside Parkway', shortTitle: 'Add road lanes', summary: 'Move vehicles faster by expanding the main commuter road.', cost: 1.7, funding: 'Capital improvement reserve', uncertainty: 'Higher', affected: 'Drivers and nearby blocks', evidence: ['Most current commuters use the parkway.', 'The project would require removing part of a riverside greenway.'], effects: { treasury: -2, trust: 1, opportunity: 2, sustainability: -4 }, districtEffects: { riverside: 'Construction disrupts the greenway and nearby homes.', downtown: 'Morning deliveries become faster.' }, delayed: { afterYears: 2, title: 'More lanes fill up', effects: { trust: -2, sustainability: -3 }, message: 'As driving becomes easier, more trips shift to the parkway and congestion slowly returns.' }, concepts: ['Induced demand', 'Externalities'], why: 'New road capacity can encourage more driving. The initial travel-time gain may not last as behavior changes.' },
    ],
  },
  {
    id: 'housing', year: 3, title: 'Homes under pressure', location: 'college',
    briefing: 'Rents near College Hill rose again. Students, service workers, and longtime residents are competing for a limited number of homes.',
    question: 'How will EconCity respond?', concepts: ['Supply and demand', 'Housing affordability', 'Time lags'],
    choices: [
      { id: 'housing-build', title: 'Allow more homes near transit', shortTitle: 'Build near transit', summary: 'Change zoning to allow apartments and mixed-use buildings near major stops.', cost: 0.6, funding: 'Planning and infrastructure upgrades', uncertainty: 'Higher', affected: 'College Hill and Riverside', evidence: ['Vacancy rates are below 3%.', 'New construction takes time but can add supply.'], effects: { treasury: -1, opportunity: 3, trust: -1, sustainability: 2 }, districtEffects: { college: 'Residents debate taller buildings and changing streets.', riverside: 'Developers begin studying station-area sites.' }, delayed: { afterYears: 2, title: 'New homes come online', effects: { wellbeing: 4, opportunity: 3, trust: 2 }, message: 'Additional homes reduce pressure on the rental market, though the change arrives slowly.' }, concepts: ['Supply and demand', 'Time lags'], why: 'Housing supply cannot appear overnight. Policies that add supply often help later, not immediately.' },
      { id: 'housing-cap', title: 'Cap annual rent increases', shortTitle: 'Limit rent increases', summary: 'Limit how much rent can rise for existing tenants this year.', cost: 0.4, funding: 'Tenant support and enforcement', uncertainty: 'Moderate', affected: 'Current renters and landlords', evidence: ['Many renters face large renewal increases.', 'The policy protects current tenants but does not build new homes.'], effects: { treasury: -1, wellbeing: 4, trust: 3, opportunity: -1 }, districtEffects: { college: 'Some tenants stay in place this year.', downtown: 'Property owners ask for a meeting about repairs and investment.' }, delayed: { afterYears: 2, title: 'Supply response slows', effects: { wellbeing: -2, opportunity: -2 }, message: 'Some planned apartment projects are delayed while developers reassess expected returns.' }, concepts: ['Incentives', 'Supply and demand'], why: 'Rules can protect people now and still change the incentives that shape future supply.' },
    ],
  },
  {
    id: 'factory', year: 4, title: 'Jobs, smoke, and the river', location: 'industrial',
    briefing: 'A manufacturer offers to expand its Industrial Ward facility. The project promises new jobs, but nearby residents point to summer air-quality warnings.',
    question: 'What terms will the city set?', concepts: ['Externalities', 'Incentives', 'Environmental economics'],
    choices: [
      { id: 'factory-clean', title: 'Approve expansion with clean-up requirements', shortTitle: 'Clean expansion', summary: 'Offer the permit with emissions controls, monitoring, and local hiring requirements.', cost: 1.3, funding: 'Performance-based city incentive', uncertainty: 'Moderate', affected: 'Industrial Ward and Riverside', evidence: ['The expansion would add 390 jobs.', 'Modern equipment can reduce emissions but raises upfront cost.'], effects: { treasury: -2, opportunity: 5, sustainability: 3, wellbeing: 1, trust: 2 }, districtEffects: { industrial: 'New shifts open with local hiring targets.', riverside: 'Air-quality monitors are installed near schools.' }, delayed: { afterYears: 2, title: 'Clean production pays back', effects: { treasury: 3, opportunity: 2, sustainability: 2 }, message: 'The facility reaches production targets while lower energy use reduces operating costs.' }, concepts: ['Externalities', 'Incentives'], why: 'Requirements can make the private cost of pollution more visible to the business creating it.' },
      { id: 'factory-fast', title: 'Approve expansion quickly', shortTitle: 'Fast approval', summary: 'Approve the permit now with minimal conditions to secure the project.', cost: 0.4, funding: 'Expedited permit and tax incentive', uncertainty: 'Higher', affected: 'Industrial Ward and Riverside', evidence: ['The company says another city is competing for the project.', 'Residents report more odors on hot days.'], effects: { treasury: 1, opportunity: 5, sustainability: -5, wellbeing: -2, trust: -2 }, districtEffects: { industrial: 'Jobs arrive quickly at the factory.', riverside: 'Parents request an air-quality meeting.' }, delayed: { afterYears: 2, title: 'The cleanup bill', effects: { treasury: -4, wellbeing: -2, sustainability: -3 }, message: 'A river cleanup and health response are needed after repeated environmental violations.' }, concepts: ['Externalities', 'Regulation'], why: 'A project can create jobs while shifting environmental costs onto people who did not choose the project.' },
    ],
  },
  {
    id: 'school', year: 5, title: 'Room to learn', location: 'midtown',
    briefing: 'Midtown’s elementary school is over capacity. Families want relief, but a new building competes with other city needs.',
    question: 'What is the next move?', concepts: ['Human capital', 'Public goods', 'Debt'],
    choices: [
      { id: 'school-build', title: 'Build a new neighborhood school', shortTitle: 'Build a school', summary: 'Issue a bond to build a school with library and after-school space.', cost: 2.4, funding: 'School construction bond', uncertainty: 'Moderate', affected: 'Midtown and College Hill', evidence: ['Current classes use temporary rooms.', 'School facilities last for decades when maintained.'], effects: { treasury: -3, wellbeing: 3, opportunity: 4, trust: 3 }, districtEffects: { midtown: 'Families see a construction site planned near the park.', college: 'Education interns are recruited for after-school programs.' }, delayed: { afterYears: 2, title: 'A new learning hub', effects: { opportunity: 5, wellbeing: 2, treasury: -2 }, message: 'The new school improves capacity and learning access, while debt payments remain part of the budget.' }, concepts: ['Human capital', 'Public debt'], why: 'Education can build human capital over time. The benefit takes years, while the financing decision happens now.' },
      { id: 'school-rezone', title: 'Redraw school boundaries', shortTitle: 'Redraw boundaries', summary: 'Shift attendance zones to use open seats in other parts of the city.', cost: 0.3, funding: 'Transportation and planning', uncertainty: 'Lower', affected: 'Midtown and Northview', evidence: ['Northview schools have available seats.', 'Longer bus routes would be necessary for some families.'], effects: { treasury: -1, wellbeing: 1, opportunity: 1, trust: -3 }, districtEffects: { midtown: 'Some students take longer bus rides.', northview: 'Families debate changing school enrollment.' }, concepts: ['Public goods', 'Distributional effects'], why: 'Using existing capacity costs less money, but the burden is not shared equally across families.' },
    ],
  },
  {
    id: 'flood', year: 6, title: 'Water over the crossing', location: 'riverside',
    briefing: 'A severe storm damages the Riverside bridge. Deliveries, commutes, and emergency access are disrupted.',
    question: 'How will the city restore the connection?', concepts: ['Risk', 'Resilience', 'Public investment'],
    choices: [
      { id: 'flood-repair', title: 'Repair the bridge quickly', shortTitle: 'Repair quickly', summary: 'Restore the bridge to its previous condition as fast as possible.', cost: 1.8, funding: 'Emergency reserve', uncertainty: 'Lower', affected: 'Riverside, Industrial Ward, Downtown', evidence: ['Businesses are losing delivery access each day.', 'The old design was built before current flood projections.'], effects: { treasury: -3, trust: 3, opportunity: 2, wellbeing: 1 }, districtEffects: { riverside: 'Commutes normalize before the end of the year.' }, delayed: { afterYears: 2, title: 'Another high-water year', effects: { treasury: -3, sustainability: -2, trust: -2 }, message: 'The repaired bridge needs emergency work again after another severe storm.' }, concepts: ['Risk', 'Short-term versus long-term'], why: 'The cheaper immediate option can preserve the same risk that caused the crisis.' },
      { id: 'flood-resilient', title: 'Rebuild for future floods', shortTitle: 'Rebuild stronger', summary: 'Raise and reinforce the crossing, add drainage, and create a temporary transit detour.', cost: 3.2, funding: 'Resilience bond and reserve', uncertainty: 'Moderate', affected: 'Riverside, Industrial Ward, Downtown', evidence: ['Flood projections show more intense storms are likely.', 'The rebuild would take longer than a basic repair.'], effects: { treasury: -5, sustainability: 5, trust: 1, opportunity: -1 }, districtEffects: { riverside: 'The detour is frustrating, but a protected bike and bus route is added.' }, delayed: { afterYears: 2, title: 'The resilient crossing holds', effects: { treasury: 3, sustainability: 3, opportunity: 2, trust: 2 }, message: 'When storms return, the rebuilt crossing stays open and recovery costs are avoided.' }, concepts: ['Resilience', 'Cost avoidance'], why: 'Resilience spending can look expensive until it prevents a much larger loss later.' },
    ],
  },
  {
    id: 'inflation', year: 7, title: 'When prices move faster', location: 'downtown',
    briefing: 'Fuel, food, and construction prices are rising. The city’s own contracts cost more, while many residents have less room in their household budgets.',
    question: 'Where should temporary relief go?', concepts: ['Inflation', 'Purchasing power', 'Targeting'],
    choices: [
      { id: 'inflation-broad', title: 'Freeze selected city fees for everyone', shortTitle: 'Broad fee freeze', summary: 'Hold transit, permit, and recreation fees steady for one year.', cost: 1.6, funding: 'Temporary use of reserve', uncertainty: 'Lower', affected: 'All residents', evidence: ['Households face rising everyday costs.', 'Universal relief is simple to administer.'], effects: { treasury: -3, trust: 3, wellbeing: 1 }, districtEffects: { downtown: 'Small businesses welcome stable permit fees.', northview: 'Higher-income households receive the same fee relief.' }, concepts: ['Inflation', 'Universal versus targeted policy'], why: 'Broad relief is simple, but it spends public money on people with very different levels of need.' },
      { id: 'inflation-target', title: 'Fund targeted transit and food relief', shortTitle: 'Targeted relief', summary: 'Direct temporary support toward residents with the highest exposure to rising basics.', cost: 1.5, funding: 'Emergency support fund', uncertainty: 'Moderate', affected: 'Riverside, Midtown, College Hill', evidence: ['Lower-income households spend a larger share of income on essentials.', 'Targeting requires more administration and outreach.'], effects: { treasury: -3, wellbeing: 4, opportunity: 2, trust: 1 }, districtEffects: { riverside: 'Families receive transit and grocery support.', college: 'Student workers can apply for a temporary fare credit.' }, concepts: ['Purchasing power', 'Targeting'], why: 'Inflation affects everyone, but it reduces purchasing power most sharply for people spending most of their income on essentials.' },
    ],
  },
  {
    id: 'legacy-choice', year: 8, title: 'The city you leave behind', location: 'downtown',
    briefing: 'Your final budget has to balance immediate needs with projects that will continue after your term ends.',
    question: 'What will anchor EconCity’s next chapter?', concepts: ['Trade-offs', 'Legacy effects', 'Public priorities'],
    choices: [
      { id: 'legacy-civic', title: 'Fund neighborhood civic hubs', shortTitle: 'Civic hubs', summary: 'Invest in libraries, clinics, and workforce support in underserved areas.', cost: 2.0, funding: 'Capital reserve', uncertainty: 'Moderate', affected: 'Riverside, Midtown, Industrial Ward', evidence: ['Public spaces can connect health, learning, and job support.', 'The gains are shared across several departments.'], effects: { treasury: -3, wellbeing: 4, opportunity: 4, trust: 4 }, districtEffects: { riverside: 'A former warehouse becomes a clinic and learning center.', midtown: 'The library adds evening career programs.' }, concepts: ['Public goods', 'Economic mobility'], why: 'Some public investments create value through several connected benefits rather than one immediate return.' },
      { id: 'legacy-reserve', title: 'Rebuild the city’s emergency reserve', shortTitle: 'Emergency reserve', summary: 'Set aside funds so the next crisis does not force abrupt service cuts.', cost: 0, funding: 'Unallocated annual revenue', uncertainty: 'Lower', affected: 'All districts', evidence: ['Recent shocks exposed how quickly reserves can disappear.', 'A reserve is less visible than a new building.'], effects: { treasury: 6, trust: 1, sustainability: 1 }, districtEffects: { downtown: 'The next council inherits a stronger fiscal cushion.' }, concepts: ['Risk management', 'Opportunity cost'], why: 'Saving money means giving up something today in exchange for the ability to respond later.' },
    ],
  },
]
