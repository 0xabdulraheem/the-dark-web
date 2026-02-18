"use client";

import { Section, Card, InfoBox } from "../ui";

const timeline = [
  { year: "1969", event: "ARPANET launches", desc: "The US military creates the first computer network. It connects 4 universities. This is the ancestor of the modern internet. Everything on it is visible to everyone — there is no concept of 'hidden' content yet." },
  { year: "1995", event: "US Naval Research Lab creates Onion Routing", desc: "Three mathematicians at the US Naval Research Laboratory — Paul Syverson, Michael Reed, and David Goldschlag — invent 'onion routing.' The goal: protect US intelligence communications online. The idea is to wrap messages in layers of encryption (like an onion) and bounce them through multiple servers so no single server knows both the sender and the destination. This is the birth of what will become Tor — which stands for 'The Onion Router.'" },
  { year: "2000", event: "Freenet launches", desc: "Ian Clarke, a computer science student at the University of Edinburgh, releases Freenet as his university thesis project. His motivation: create a system where information cannot be censored or deleted by any government or corporation. Freenet stores encrypted fragments of files across many users' computers. Even the people storing the data don't know what they're storing. It becomes the first true 'dark web' — a network designed from the ground up to be hidden and uncensorable." },
  { year: "2002", event: "Tor released as open source", desc: "The US Navy realizes that an anonymity network only used by military and intelligence is useless — if only spies use it, then anyone using it is obviously a spy. So they release the code as open source. The more ordinary people who use Tor, the better the anonymity for everyone (including the spies). Roger Dingledine and Nick Mathewson, two MIT graduates, take the lead on development." },
  { year: "2003", event: "I2P (Invisible Internet Project) launches", desc: "A developer known as 'jrandom' releases I2P, designed as an alternative to Tor with a different philosophy. While Tor is built to let you access the regular internet anonymously, I2P is designed as a self-contained dark internet — a network within a network. It uses 'garlic routing' (bundling multiple encrypted messages together) instead of Tor's onion routing." },
  { year: "2004", event: "Tor becomes The Tor Project (nonprofit)", desc: "The Electronic Frontier Foundation (EFF) funds Tor's development. It becomes an independent nonprofit organization. The US government continues to fund a significant portion of Tor's development through grants — a fact that surprises many people. The reasoning: the US government needs Tor to work for its own operatives, so it funds its development, even though criminals also use it." },
  { year: "2006", event: "The Tor Project officially incorporates", desc: "Tor becomes a 501(c)(3) nonprofit. Development accelerates. The first version of Tor Browser (a modified Firefox) is released, making Tor accessible to non-technical users for the first time. Before this, using Tor required manual proxy configuration." },
  { year: "2011", event: "Silk Road launches — Tor goes mainstream", desc: "Ross Ulbricht launches the Silk Road marketplace on Tor. For the first time, Tor has a 'killer app' — a reason for millions of ordinary people to download it. Media coverage explodes. Tor usage skyrockets. The dark web enters the public consciousness. Before Silk Road, Tor was used mostly by privacy activists, journalists, and the military. After Silk Road, 'dark web' becomes a household term." },
  { year: "2013", event: "Edward Snowden leaks NSA documents", desc: "Snowden reveals the massive scale of government surveillance — the NSA is collecting phone records, emails, and internet activity of millions of people. Tor usage doubles almost overnight. Privacy is no longer a niche concern — it becomes a mainstream issue. Journalists, activists, and ordinary citizens flock to Tor." },
  { year: "2014", event: "ZeroNet launches", desc: "A Hungarian developer releases ZeroNet, combining BitTorrent's peer-to-peer technology with Bitcoin's cryptography. Websites are hosted collectively by all visitors — there is no central server to take down. It represents a new approach: instead of hiding servers (like Tor), make them impossible to seize by distributing them across thousands of computers." },
  { year: "2017–now", event: "The dark web professionalizes", desc: "Ransomware-as-a-Service emerges. Criminal marketplaces adopt professional UX. Telegram becomes a parallel dark web. Law enforcement gets sophisticated with operations like Cronos (LockBit) and Cookie Monster (Genesis Market). The cat-and-mouse game between criminals and law enforcement intensifies." },
];

export default function Ch00Origins() {
  return (
    <Section id="origins" number={1} title="Why the Dark Web Exists">
      <p>
        Before we dive into layers, networks, and tools — you need to understand <em>why</em> any of this
        exists in the first place. The dark web was not created by criminals. It was created by the United
        States Navy. And the story of how a military project became the world&apos;s largest anonymous
        network is one of the most fascinating in internet history.
      </p>

      <div>
        <h3 className="text-xl font-semibold mb-3">The Core Problem</h3>
        <Card className="border-primary/20">
          <p className="text-sm text-foreground/80">
            Imagine you are a US intelligence officer stationed in a foreign country. You need to send
            classified reports back to Washington. You could use encrypted email — but even if the content
            is encrypted, your internet provider (and the foreign government monitoring it) can see that
            you are sending data to a US military server. The <em>fact</em> that you are communicating is
            itself intelligence. What you need is a way to send messages where nobody — not your ISP, not
            the foreign government, not even the servers relaying your message — can tell who is talking to
            whom. That is the problem onion routing was built to solve.
          </p>
        </Card>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">The Paradox That Created Tor</h3>
        <InfoBox title="Why the US government made Tor public">
          <p>
            Here is the key insight that most people miss: <strong>an anonymity tool that only the military
            uses is useless.</strong> If only US spies use Tor, then anyone using Tor is obviously a spy.
            The anonymity comes from blending in with the crowd. So the US Naval Research Lab made the
            deliberate decision to release Tor as open-source software and encourage as many people as
            possible to use it — activists, journalists, privacy-conscious citizens, and yes, criminals
            too. The more diverse the user base, the harder it is to identify any individual user. The
            criminals are, in a sense, providing cover for the spies. And the spies are providing cover
            for the criminals. Everyone benefits from everyone else being there.
          </p>
          <p className="mt-2 text-primary/80 text-sm">
            To this day, The Tor Project receives significant funding from US government agencies. This is
            not a secret — it is listed publicly in their financial reports.
          </p>
        </InfoBox>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">But It Is Not Just About Spies</h3>
        <p className="mb-3">
          The dark web exists because there are legitimate, urgent needs for anonymous communication:
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          <Card>
            <h4 className="font-semibold text-yellow-400 mb-2">Journalists & Sources</h4>
            <p className="text-sm text-foreground/80">
              A journalist in London receives classified documents from a whistleblower inside a government.
              If the government can see that the whistleblower communicated with the journalist, the source
              is dead. Tor and SecureDrop (used by the New York Times, Washington Post, and 70+ newsrooms)
              protect this communication. Edward Snowden used Tor to contact journalists.
            </p>
          </Card>
          <Card>
            <h4 className="font-semibold text-blue-400 mb-2">Citizens Under Authoritarian Regimes</h4>
            <p className="text-sm text-foreground/80">
              In countries like China, Iran, Russia, and North Korea, accessing blocked websites
              (BBC, Wikipedia, social media) can lead to imprisonment. Tor lets citizens bypass government
              censorship and access the open internet. During the Arab Spring (2011), Tor usage in Egypt
              and Tunisia spiked as protesters organized online.
            </p>
          </Card>
          <Card>
            <h4 className="font-semibold text-green-400 mb-2">Domestic Violence Survivors</h4>
            <p className="text-sm text-foreground/80">
              People fleeing abusive partners often need to research shelters, legal help, and escape plans
              without the abuser seeing their browser history. Tor provides this — especially important
              when the abuser monitors the shared computer or network.
            </p>
          </Card>
          <Card>
            <h4 className="font-semibold text-purple-400 mb-2">Corporate Whistleblowers</h4>
            <p className="text-sm text-foreground/80">
              Employees who discover fraud, safety violations, or corruption inside companies need a way
              to report it without being identified and fired (or worse). Anonymous communication tools
              make this possible. The SEC and other regulators now accept anonymous tips through
              Tor-accessible channels.
            </p>
          </Card>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">What This Means in Oman</h3>
        <p className="mb-3">
          To understand why Tor matters, you need to understand who is watching your internet traffic
          right now — in Oman specifically. Every country has agencies that monitor internet activity.
          Here are Oman&apos;s:
        </p>
        <div className="space-y-3">
          <Card className="border-red-500/20">
            <h4 className="font-semibold text-red-400 mb-1">TRA — Telecommunications Regulatory Authority</h4>
            <p className="text-xs text-primary font-mono mb-2">tra.gov.om · est. 2002 (Royal Decree 30/2002)</p>
            <p className="text-sm text-foreground/80">
              The TRA regulates all telecom in Oman — Omantel, Ooredoo, and every ISP. They can see
              <strong> all traffic metadata</strong>: which IP addresses connect to which servers, when,
              and how much data flows. They enforce website blocking (VoIP apps, gambling, etc.) and can
              order ISPs to block or monitor specific connections. When you connect to the internet in Oman,
              TRA&apos;s infrastructure is between you and the world.
            </p>
          </Card>
          <Card className="border-yellow-500/20">
            <h4 className="font-semibold text-yellow-400 mb-1">MTCIT — Ministry of Transport, Communications and Information Technology</h4>
            <p className="text-xs text-primary font-mono mb-2">mtcit.gov.om · absorbed ITA (Information Technology Authority) in 2020</p>
            <p className="text-sm text-foreground/80">
              The MTCIT sets national IT policy and cybersecurity strategy. The former ITA (Information
              Technology Authority) — which you may have heard of — was merged into MTCIT. They oversee
              Oman&apos;s Cyber Crime Law (Royal Decree 12/2011), which criminalizes unauthorized access,
              data theft, and electronic fraud. They also accredit cybersecurity companies operating in Oman.
            </p>
          </Card>
          <Card className="border-blue-500/20">
            <h4 className="font-semibold text-blue-400 mb-1">Oman National CERT (ocert.om)</h4>
            <p className="text-xs text-primary font-mono mb-2">ocert.om · Computer Emergency Response Team</p>
            <p className="text-sm text-foreground/80">
              Oman&apos;s national CERT monitors cybersecurity incidents across the country. They report
              analyzing millions of connection attempts and identifying thousands of real attacks targeting
              Omani cyberspace annually. They share threat intelligence with government entities and
              coordinate incident response.
            </p>
          </Card>
          <Card className="border-green-500/20">
            <h4 className="font-semibold text-green-400 mb-1">CDC — Cyber Defense Centre</h4>
            <p className="text-xs text-primary font-mono mb-2">cdc.gov.om</p>
            <p className="text-sm text-foreground/80">
              The CDC works to &quot;secure Oman&apos;s cyberspace&quot; as part of Oman Vision 2040. They
              partner with stakeholders across government and critical infrastructure to monitor threats,
              defend government networks, and develop national cyber defense capabilities. They can see
              traffic patterns across government-connected networks.
            </p>
          </Card>
          <Card className="border-purple-500/20">
            <h4 className="font-semibold text-purple-400 mb-1">ROP Cybercrime Division — Royal Oman Police</h4>
            <p className="text-xs text-primary font-mono mb-2">rop.gov.om · law enforcement</p>
            <p className="text-sm text-foreground/80">
              The Royal Oman Police has a dedicated cybercrime unit that investigates electronic crimes —
              fraud, hacking, online threats, extortion. They work with Interpol (Oman joined in 1972)
              and regional law enforcement. If a cybercrime is committed in Oman or targets Omani citizens,
              the ROP cybercrime division handles the investigation. They can request ISP logs from TRA.
            </p>
          </Card>
        </div>

        <InfoBox title="So what does this mean for Tor?">
          <p>
            When you use the internet in Oman normally, <strong>all your traffic passes through ISP infrastructure
            that TRA regulates.</strong> They can see: you visited google.com at 10:42 PM, you connected to
            a VPN at 10:45 PM, you downloaded 500MB from a server in Germany at 11:00 PM.
          </p>
          <p className="mt-2">
            When you use Tor, they can see: <strong>you connected to a Tor entry node.</strong> That is it.
            They cannot see what you are doing on Tor, which .onion sites you visit, or what data you send
            or receive. The traffic is encrypted in multiple layers before it leaves your computer.
          </p>
          <p className="mt-2">
            <strong>But here is the critical point:</strong> if you are the only person in Oman using Tor,
            then TRA knows &quot;the person using Tor is you.&quot; They do not know what you are doing,
            but they know you are using Tor. If <em>10,000 people</em> in Oman use Tor, then you are one
            anonymous face in a crowd of 10,000. You could be a journalist protecting a source, a student
            researching privacy, or someone reading blocked news. <strong>Anonymity comes from the crowd.</strong>{" "}
            This is the same principle the US Navy understood in 2002 when they made Tor public — the more
            people use it, the better it works for everyone.
          </p>
        </InfoBox>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Timeline: How We Got Here</h3>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-6">
            {timeline.map((t) => (
              <div key={t.year} className="relative pl-12">
                <div className="absolute left-2 top-1.5 w-5 h-5 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                </div>
                <div>
                  <p className="text-primary font-mono font-bold text-sm">{t.year}</p>
                  <p className="font-semibold mt-0.5">{t.event}</p>
                  <p className="text-sm text-foreground/70 mt-1">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <InfoBox title="The takeaway">
        <p>
          The dark web is a tool — like a knife. A surgeon uses it to save lives. A criminal uses it to
          harm people. The technology itself is neutral. It was created for national security, adopted by
          activists and journalists, and exploited by criminals. Understanding this context is essential
          before we go deeper. When you hear &quot;dark web,&quot; do not just think &quot;criminals.&quot; Think of the
          journalist in Syria, the dissident in China, the whistleblower at a corrupt corporation — they
          all depend on the same technology.
        </p>
      </InfoBox>
    </Section>
  );
}
