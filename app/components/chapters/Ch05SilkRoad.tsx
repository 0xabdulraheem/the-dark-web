"use client";

import { Section, Card, InfoBox } from "../ui";

export default function Ch05SilkRoad() {
  return (
    <Section id="silk-road" number={6} title="The Silk Road Story">
      <p>
        The Silk Road is the reason most people have heard of the dark web. More importantly,{" "}
        <strong>the Silk Road is the reason most people downloaded Tor in the first place.</strong> Before
        Silk Road, Tor was used by maybe a few hundred thousand people — mostly privacy researchers,
        journalists, and military/intelligence. After Silk Road launched in 2011 and got media attention,
        Tor usage exploded. Silk Road gave Tor its &quot;killer app&quot; — a reason for millions of ordinary
        people to download it. The dark web as we know it today exists because of Silk Road.
      </p>

      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold mb-3">The Beginning</h3>
          <p>
            In <strong>February 2011</strong>, a 26-year-old physics graduate from Austin, Texas named{" "}
            <strong>Ross William Ulbricht</strong> launched a website called Silk Road. He operated under
            the pseudonym <strong>&quot;Dread Pirate Roberts&quot;</strong> (DPR) — a reference to the character
            from The Princess Bride who passes his identity down to successors.
          </p>
          <p className="mt-3">
            Silk Road was a Tor hidden service — a .onion website accessible only through the Tor Browser.
            It used <strong>Bitcoin</strong> as its only payment method, which at the time was a relatively
            new and obscure cryptocurrency. The combination of Tor&apos;s anonymity and Bitcoin&apos;s pseudonymous
            payments created what seemed like an untraceable marketplace.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">How It Worked</h3>
          <Card>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <span className="text-primary shrink-0 font-bold">1.</span>
                <span>Buyers and sellers registered with just a username and password — no real identity required</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary shrink-0 font-bold">2.</span>
                <span>Sellers listed products — primarily drugs, but also books, art, and digital goods</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary shrink-0 font-bold">3.</span>
                <span>Silk Road held payments in <strong>escrow</strong> — the buyer pays, the site holds the Bitcoin, and only releases it to the seller when the buyer confirms delivery</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary shrink-0 font-bold">4.</span>
                <span>A review system (like eBay or Amazon) let buyers rate sellers, building trust</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary shrink-0 font-bold">5.</span>
                <span>Silk Road took a <strong>commission</strong> on every sale (around 8-15%) — this is how DPR made money</span>
              </li>
            </ul>
          </Card>
          <p className="mt-3">
            This escrow + review system became the template that every dark web marketplace after Silk Road
            would copy. It solved the fundamental trust problem: how do two anonymous criminals trust each
            other enough to do business?
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">The Scale</h3>
          <div className="grid gap-3 md:grid-cols-3">
            <Card className="text-center">
              <p className="text-3xl font-bold text-primary">13,000+</p>
              <p className="text-sm text-muted-foreground">product listings at peak</p>
            </Card>
            <Card className="text-center">
              <p className="text-3xl font-bold text-primary">$1.2B+</p>
              <p className="text-sm text-muted-foreground">total transactions</p>
            </Card>
            <Card className="text-center">
              <p className="text-3xl font-bold text-primary">~1M</p>
              <p className="text-sm text-muted-foreground">registered accounts</p>
            </Card>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">The Investigation</h3>
          <p>
            Multiple US agencies were investigating Silk Road simultaneously — the FBI, DEA, IRS, and
            Homeland Security. The breakthrough came from an unlikely source:
          </p>
          <Card className="mt-3 border-yellow-500/20">
            <p className="text-sm">
              <strong>IRS Criminal Investigation Special Agent Gary Alford</strong> did something simple
              but brilliant — he searched Google for the earliest mentions of Silk Road online. He found a
              post on a Bitcoin forum from January 2011 by a user called &quot;altoid&quot; promoting the
              new marketplace. He then found another post by &quot;altoid&quot; on a programming forum,
              this time looking to hire a developer — and that post included a contact email:{" "}
              <strong className="text-yellow-400">rossulbricht@gmail.com</strong>.
            </p>
            <p className="text-sm mt-2">
              That was it. One careless post under a pseudonym that was also linked to his real email.
              The trail from there led to Ross Ulbricht.
            </p>
          </Card>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">The Arrest</h3>
          <p>
            On <strong>October 1, 2013</strong>, FBI agents arrested Ross Ulbricht at the Glen Park branch
            of the San Francisco Public Library. This location was chosen deliberately — they needed to
            grab his laptop while it was <strong>open and unlocked</strong>. If he had closed it, the
            full-disk encryption would have locked them out of all evidence.
          </p>
          <p className="mt-3">
            Two agents staged a fake argument nearby to distract Ulbricht. When he looked up, a female agent
            grabbed the laptop from his hands before he could close it. On the screen: he was logged into the
            Silk Road admin panel as &quot;Dread Pirate Roberts.&quot;
          </p>
          <p className="mt-3">
            The FBI seized approximately <strong>144,000 Bitcoin</strong> (worth about $28.5 million at the
            time — worth billions today).
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">The Trial and Aftermath</h3>
          <p>
            In <strong>February 2015</strong>, Ulbricht was convicted on seven charges including money
            laundering, computer hacking, and conspiracy to traffic narcotics. He was sentenced to{" "}
            <strong>double life imprisonment plus 40 years</strong> without the possibility of parole.
          </p>
          <p className="mt-3">
            In a dramatic twist, on <strong>January 21, 2025</strong>, President Donald Trump pardoned
            Ross Ulbricht on his first day in office, calling his sentence &quot;excessive.&quot; Ulbricht
            was released after serving over 11 years in federal prison.
          </p>
        </div>

        <InfoBox title="Why the Silk Road matters for this guide">
          <p>
            Silk Road proved three things that shaped the entire dark web ecosystem:
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            <li>1. Anonymous online marketplaces can work — the escrow/review model solved the trust problem</li>
            <li>2. Tor + cryptocurrency = viable anonymous commerce (spawning hundreds of successor markets)</li>
            <li>3. OPSEC failures are the #1 way people get caught — not technology failures. Ulbricht was caught because of a forum post with his real email, not because Tor was broken.</li>
          </ul>
        </InfoBox>

        <div>
          <h3 className="text-xl font-semibold mb-3">The Seized Website Banner</h3>
          <Card className="border-red-500/30 text-center py-8">
            <div className="text-red-400 text-4xl font-black mb-3">⚠</div>
            <p className="text-red-400 font-bold text-lg">THIS HIDDEN SITE HAS BEEN SEIZED</p>
            <p className="text-sm text-muted-foreground mt-2 max-w-lg mx-auto">
              When law enforcement seizes a dark web site, they replace the homepage with a banner showing
              the agencies involved. These banners have become iconic — you will see them throughout this guide.
              FBI, Europol, and other agencies now routinely display these as warnings to other criminals.
            </p>
          </Card>
        </div>
      </div>
    </Section>
  );
}
