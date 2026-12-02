export interface FaqItem {
  q: string
  a: string
}

// Accordion built on <details>, so it works without JavaScript.
export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-ink/15">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-ink/15">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-[15px] font-medium md:text-[16px]">
            {item.q}
            <span className="relative h-3 w-3 shrink-0" aria-hidden>
              <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
              <span className="absolute left-1/2 top-0 h-full w-px bg-current transition-transform group-open:rotate-90" />
            </span>
          </summary>
          <p className="pb-6 pr-8 text-[15px] leading-relaxed text-ink-soft">{item.a}</p>
        </details>
      ))}
    </div>
  )
}

export const FAQS: FaqItem[] = [
  {
    q: 'What are your opening hours?',
    a: 'The Vicar is open 10am to midnight Monday to Saturday and 10am to 10pm on Sunday. The Bistro serves lunch and dinner seven days from 11:30am to 9pm. Hours can change on public holidays, so check here or give us a call.',
  },
  {
    q: 'Do you take reservations?',
    a: 'Yes, for small and large groups. Book online any time or call us on (02) 9651 1811.',
  },
  {
    q: 'Can I just walk in?',
    a: 'Walk-ins are always welcome, subject to availability. We recommend booking on weekends and for larger groups.',
  },
  {
    q: 'What kind of food do you serve?',
    a: "The Bistro serves hearty, generous dishes built on locally sourced produce, from rotisserie chicken and steaks to wood-fired pizza and share plates. Rosa's is our Italian eatery, with handmade pasta and plates made for sharing.",
  },
  {
    q: 'Do you cater for dietary requirements?',
    a: 'Yes. There are vegetarian options across our menus and we can accommodate vegan, gluten-free and allergy requests. Let us know when you book or tell your server on arrival.',
  },
  {
    q: 'Do you have a kids menu?',
    a: 'Yes, there is a kids menu with plenty of options for younger guests.',
  },
  {
    q: 'Is there a group dining menu?',
    a: 'Groups of 8 or more can choose our set menu at $72 per head, featuring a selection of our signature dishes.',
  },
  {
    q: 'Is there a dress code?',
    a: 'Smart casual. Come comfortable, just keep it neat.',
  },
  {
    q: 'Is there parking?',
    a: 'Yes, there is ample free parking on site.',
  },
  {
    q: 'Is the venue wheelchair accessible?',
    a: 'Yes. Let us know if you need any assistance and our team will look after you.',
  },
  {
    q: 'Can I host a private function?',
    a: 'Absolutely. We have spaces for 10 to 250 guests, from birthdays and engagements to product launches and corporate events. Send an enquiry and our events team will be in touch.',
  },
  {
    q: 'Do you have live music or entertainment?',
    a: "Yes. Live music every Thursday night, courtyard DJs on Fridays and Saturdays, trivia on Tuesdays and line dancing every other Wednesday. See What's On for this week.",
  },
  {
    q: 'What payment methods do you accept?',
    a: 'Cash, EFTPOS and major credit cards including Visa, Mastercard and American Express.',
  },
]
