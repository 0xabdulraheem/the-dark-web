"use client";

import { Section, Card, Step, Warning, InfoBox, OnionLink } from "../ui";

export default function Ch03Tor() {
  return (
    <Section id="tor" number={4} title="Tor: How It Actually Works (Step by Step)">
      <p>
        <strong>Tor</strong> stands for <strong>&quot;The Onion Router&quot;</strong> — named because it wraps
        your data in multiple layers of encryption, like the layers of an onion. It was invented by the US Naval
        Research Laboratory in 1995 and released as open-source software in 2002. This is the most important
        chapter in this guide. We are going to walk through absolutely everything — from downloading Tor to
        browsing your first .onion site. Every single click, every single detail.
      </p>

      <Warning>
        Tor Browser is legal to download and use in most countries, including Oman. What you do with it
        is your responsibility. This guide is for educational purposes.
      </Warning>

      <div className="space-y-8">
        <div>
          <h3 className="text-2xl font-bold mb-6 text-primary">Part 1: Getting Tor</h3>
          <div className="space-y-6">
            <Step number={1} title="Go to the official Tor website">
              <p>
                Open your regular browser (Chrome, Firefox, whatever) and go to:{" "}
                <a href="https://www.torproject.org/download/" className="text-primary hover:underline font-mono text-sm">
                  https://www.torproject.org/download/
                </a>
              </p>
              <p className="mt-2">
                <strong>Important:</strong> Only download Tor from this official URL. There are many fake Tor
                downloads that contain malware. If you are paranoid, you can verify the download signature
                using PGP — but the official site is safe.
              </p>
            </Step>

            <Step number={2} title="Download the installer">
              <p>
                Click the big purple &quot;Download for Windows&quot; button (or whatever your OS is). The file
                is about 100MB. It will download a file like <code className="text-primary">torbrowser-install-win64-XX.X_ALL.exe</code>.
              </p>
            </Step>

            <Step number={3} title="Install it">
              <p>
                Run the installer. It is a simple wizard — click &quot;Install&quot;, wait about 30 seconds,
                then click &quot;Finish&quot;. Tor Browser is portable — it installs to a folder, not deeply
                into your system. You can even install it on a USB drive and carry it around.
              </p>
              <p className="mt-2">
                By default it installs to your Desktop in a folder called &quot;Tor Browser&quot;.
              </p>
            </Step>

            <Step number={4} title="Open Tor Browser">
              <p>
                Double-click the &quot;Tor Browser&quot; shortcut. A window that looks a lot like Firefox will
                open. This is because Tor Browser IS a modified version of Firefox — specifically hardened for
                privacy and configured to route all traffic through the Tor network.
              </p>
              <p className="mt-2">
                You will see a screen that says &quot;Connect to Tor&quot; with a big &quot;Connect&quot; button.
              </p>
            </Step>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-6 text-primary">Part 2: Clicking &quot;Connect&quot; — What Happens</h3>
          <p className="mb-4">
            This is the part most guides skip. When you click that &quot;Connect&quot; button, here is exactly
            what happens behind the scenes, step by step:
          </p>

          <div className="space-y-6">
            <Step number={5} title='Click "Connect"'>
              <p>
                Click the big &quot;Connect&quot; button. You will see a loading bar that says
                &quot;Establishing a connection...&quot; or &quot;Connecting to the Tor network...&quot;.
                This takes anywhere from 5 to 30 seconds depending on your internet speed.
              </p>
              <p className="mt-2 font-semibold text-primary">What is happening during that loading bar:</p>
            </Step>

            <Card className="ml-12 border-primary/30">
              <h4 className="font-semibold mb-3">Behind the scenes: building a circuit</h4>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-medium text-primary">Step A: Downloading the consensus</p>
                  <p className="text-foreground/80 mt-1">
                    Your Tor client contacts a set of &quot;directory authorities&quot; — trusted servers that
                    maintain a list of all available Tor relays (there are about 6,500 of them worldwide).
                    It downloads a file called the &quot;consensus&quot; which is basically a phone book of
                    every relay on the network, including their IP addresses, bandwidth, and capabilities.
                  </p>
                </div>

                <div>
                  <p className="font-medium text-primary">Step B: Choosing 3 relays</p>
                  <p className="text-foreground/80 mt-1">
                    From this list, your Tor client randomly selects 3 relays to form a &quot;circuit&quot;:
                  </p>
                  <div className="mt-2 space-y-2">
                    <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
                      <span className="text-green-400 font-bold shrink-0">1.</span>
                      <div>
                        <p className="font-medium text-green-400">Guard Node (Entry Node)</p>
                        <p className="text-foreground/70">
                          This is the first relay your traffic hits. It knows your real IP address (because
                          you are connecting to it directly) but it does NOT know what website you are visiting
                          or what data you are sending. It can only see encrypted gibberish going to the next
                          relay. Your guard node stays the same for 2-3 months for security reasons.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
                      <span className="text-yellow-400 font-bold shrink-0">2.</span>
                      <div>
                        <p className="font-medium text-yellow-400">Middle Node (Relay Node)</p>
                        <p className="text-foreground/70">
                          This relay sits in the middle. It knows NEITHER your IP address NOR your destination.
                          It only knows the guard node sent it something and it needs to pass it to the exit
                          node. It sees only encrypted data. This is the anonymous middle man.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3 items-start p-2 rounded bg-secondary/50">
                      <span className="text-red-400 font-bold shrink-0">3.</span>
                      <div>
                        <p className="font-medium text-red-400">Exit Node</p>
                        <p className="text-foreground/70">
                          The last relay. It decrypts the final layer and sends your request to the actual
                          website. It knows the destination website but does NOT know who you are (your IP).
                          When you visit a regular (non-.onion) website through Tor, the exit node is where
                          your traffic leaves the Tor network and enters the regular internet. The website
                          sees the exit node&apos;s IP, not yours.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="font-medium text-primary">Step C: The &quot;onion&quot; encryption</p>
                  <p className="text-foreground/80 mt-1">
                    Before sending your data, Tor encrypts it in 3 layers — one for each relay. Imagine
                    putting a letter in an envelope, then putting that envelope inside another envelope, then
                    that one inside a third. Each relay can only open its own envelope, revealing the address
                    of the next relay (but not the final message). The guard node peels off layer 1, the
                    middle node peels off layer 2, the exit node peels off layer 3 — revealing the actual
                    request. This is why it is called &quot;onion&quot; routing — layers, like an onion.
                  </p>
                </div>

                <div>
                  <p className="font-medium text-primary">Step D: Circuit complete</p>
                  <p className="text-foreground/80 mt-1">
                    Once all three relays have established encrypted connections with each other, your circuit
                    is ready. The loading bar completes. This circuit will be used for about 10 minutes, then
                    Tor automatically builds a new one with different relays (except the guard node, which
                    stays the same for months).
                  </p>
                </div>
              </div>
            </Card>

            <InfoBox title="Why 3 nodes? Why not 5 or 10?">
              <p>
                Three is the sweet spot. With only 2, the entry node would know both you AND your destination.
                With 3, no single node knows both. Adding more nodes would slow things down without meaningfully
                improving anonymity — 3 is enough to ensure no single relay can connect your identity to your
                activity.
              </p>
            </InfoBox>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-6 text-primary">Part 3: You Are Connected — Now What?</h3>
          <p className="mb-4">
            The loading bar finishes. The browser opens fully. You see a page that looks like a welcome screen.
            Here is exactly what you are looking at and what to do.
          </p>

          <Warning>
            This is the part that confuses everyone, so read carefully. The Tor Browser homepage shows
            DuckDuckGo. But DuckDuckGo does NOT search the dark web — it searches the regular internet.
            So how do you actually find dark web sites? Read on.
          </Warning>

          <div className="space-y-6">
            <Step number={6} title="The browser is open — what you see">
              <p>
                You see a browser window that looks like Firefox. In the middle is DuckDuckGo with a search
                box. The address bar at the top works exactly like Chrome — you can type URLs in it.
              </p>
              <p className="mt-2">
                <strong>Two ways to use the address bar:</strong>
              </p>
              <ul className="mt-1 space-y-1">
                <li>→ Type a normal website (<code>google.com</code>) — it will work, but your traffic goes through Tor, making you anonymous</li>
                <li>→ Type a <code>.onion</code> address — this takes you to a dark web site that only exists inside the Tor network</li>
              </ul>
            </Step>

            <Step number={7} title="Wait — DuckDuckGo doesn't search the dark web?">
              <div className="space-y-3">
                <p>
                  Correct. <strong>DuckDuckGo only searches the regular internet</strong> — privately (no tracking),
                  but it returns the same kind of results as Google. If you search &quot;dark web forums&quot;
                  on DuckDuckGo, you will get <em>news articles about</em> dark web forums, not the actual
                  forums themselves. The .onion websites are invisible to DuckDuckGo, Google, and every
                  regular search engine.
                </p>
                <p>
                  So what is the point of DuckDuckGo on Tor? <strong>Privacy for regular browsing.</strong>{" "}
                  If you want to read Wikipedia, check email, or search for recipes without anyone (your ISP,
                  your government, Google) knowing what you are doing — DuckDuckGo on Tor is perfect for that.
                  It is not for finding dark web content.
                </p>
              </div>
            </Step>

            <Step number={8} title="OK so how do people actually find .onion sites?">
              <div className="space-y-4">
                <p>
                  This is the question everyone asks and most guides dodge. Here is the honest answer:
                  <strong> there is no Google for the dark web.</strong> Finding .onion sites is fundamentally
                  different from finding regular websites. There are 5 ways people do it, and most people
                  use a combination of all of them:
                </p>

                <Card className="border-green-500/20">
                  <p className="font-semibold text-green-400 mb-2">Method 1: Dark web search engines (partial index)</p>
                  <p className="text-sm text-foreground/80 mb-2">
                    These are search engines that crawl .onion sites specifically. They do NOT index everything — 
                    dark web sites are hidden by design and many do not want to be found. But they index what
                    they can discover through links on other sites, submitted URLs, and their own crawlers.
                  </p>
                  <p className="text-sm text-foreground/80">The best one — paste this into Tor Browser right now:</p>
                  <div className="mt-2">
                    <OnionLink url="http://juhanurmihxlp77nkq76byazcldy2hlmovfu2epvl5ankdibsot4csyd.onion" label="Ahmia — juhanurmihxlp77nkq76byazcldy2hlmovfu2epvl5ankdibsot4csyd.onion" />
                  </div>
                  <p className="text-xs text-foreground/60 mt-2">
                    Ahmia is endorsed by the Tor Project. It filters out abuse content. Try searching for
                    &quot;forum&quot;, &quot;news&quot;, or &quot;marketplace&quot; — you will see actual .onion
                    links in the results. Click one to visit it.
                  </p>
                </Card>

                <Card className="border-blue-500/20">
                  <p className="font-semibold text-blue-400 mb-2">Method 2: Verified link directories (curated lists)</p>
                  <p className="text-sm text-foreground/80 mb-2">
                    These are websites (both on clearnet and on Tor) that maintain curated, verified lists of
                    .onion links — like a phone book for the dark web. The most important one:
                  </p>
                  <div className="mt-2">
                    <OnionLink url="http://darkfailenbsdla5mal2mxn2uz66od5vtzd5qozslagrfzachha3f3id.onion" label="dark.fail — darkfailenbsdla5mal2mxn2uz66od5vtzd5qozslagrfzachha3f3id.onion" />
                  </div>
                  <p className="text-xs text-foreground/60 mt-2">
                    dark.fail lists verified links to markets, forums, and services. Each link is PGP-signed
                    (cryptographically proven to be the real link). It also shows uptime status. More on why
                    dark.fail is trusted and what happens if it goes down — in the next chapter.
                  </p>
                </Card>

                <Card className="border-purple-500/20">
                  <p className="font-semibold text-purple-400 mb-2">Method 3: Clearnet communities (Reddit, forums)</p>
                  <p className="text-sm text-foreground/80 mb-2">
                    Yes, people share .onion links on the regular internet. This is actually how most newcomers
                    find their first links:
                  </p>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>→ <strong>Reddit:</strong> r/onions, r/darknet, r/TOR — people post links, ask questions, warn about scams</li>
                    <li>→ <strong>dark.fail</strong> also has a clearnet version at <code className="text-primary">dark.fail</code> (accessible without Tor)</li>
                    <li>→ <strong>Ahmia</strong> has a clearnet version at <code className="text-primary">ahmia.fi</code> — search for .onion links from your regular browser</li>
                    <li>→ <strong>Security blogs and news sites</strong> — BleepingComputer, KrebsOnSecurity, etc. often mention specific .onion links in articles</li>
                  </ul>
                </Card>

                <Card className="border-yellow-500/20">
                  <p className="font-semibold text-yellow-400 mb-2">Method 4: Word of mouth (the dark web Reddit)</p>
                  <p className="text-sm text-foreground/80 mb-2">
                    <strong>Dread</strong> is the &quot;Reddit of the dark web&quot; — a forum on Tor where
                    people share links, post reviews, and warn about scams. It has &quot;subdreads&quot; for
                    different topics (like subreddits). Find Dread&apos;s current link on dark.fail — it changes
                    periodically for security reasons.
                  </p>
                  <p className="text-xs text-foreground/60">
                    This is also how established dark web users find new sites: someone posts a link on Dread,
                    others verify it, reviews accumulate, and it becomes &quot;known.&quot;
                  </p>
                </Card>

                <Card className="border-orange-500/20">
                  <p className="font-semibold text-orange-400 mb-2">Method 5: Following links from site to site</p>
                  <p className="text-sm text-foreground/80">
                    Once you are on any .onion site, you will find links to other .onion sites — just like
                    how regular websites link to each other. Forums link to marketplaces. Marketplaces link to
                    forums. Search engine results link to everything. Once you have your first 2-3 starting
                    points (Ahmia, dark.fail, Dread), you can discover the rest by following links organically.
                  </p>
                </Card>

                <InfoBox title="The honest summary">
                  <p>
                    There is no single place that has &quot;all&quot; the links. The process is:
                    (1) start with Ahmia and dark.fail, (2) explore what they link to, (3) use Dread and
                    Reddit to discover more, (4) always verify links before trusting them. It is slower and
                    more manual than Google — and that is by design. The dark web is hidden. Finding things
                    on it takes effort. That is the whole point.
                  </p>
                </InfoBox>
              </div>
            </Step>

            <Step number={9} title='Set your security level to "Safest"'>
              <p>
                Click the shield icon in the top-right of the browser (next to the address bar). A dropdown
                appears with three options:
              </p>
              <ul className="mt-2 space-y-1">
                <li><strong>Standard</strong> — all website features enabled (JavaScript, etc.). Least secure.</li>
                <li><strong>Safer</strong> — disables some dangerous features. Medium security.</li>
                <li><strong>Safest</strong> — disables JavaScript entirely. Maximum security. Some sites will break.</li>
              </ul>
              <p className="mt-2">
                Set it to <strong className="text-primary">Safest</strong> for browsing the dark web. JavaScript
                is the #1 way that malicious .onion sites try to deanonymize you — turning it off eliminates
                that risk entirely. Some sites will not work properly without JavaScript, so you can
                temporarily switch to &quot;Safer&quot; for specific trusted sites if needed.
              </p>
            </Step>

            <Step number={10} title="How .onion addresses work">
              <p>
                You might be wondering why .onion addresses are so long and random. Here is why:
              </p>
              <p className="mt-2">
                A .onion address is not registered at GoDaddy. It is automatically generated from the
                cryptographic public key of the hidden service. The address IS the public key (or a hash of it).
                This means:
              </p>
              <ul className="mt-2 space-y-1">
                <li>→ No one &quot;owns&quot; the domain through a registrar — there is no WHOIS lookup</li>
                <li>→ The address proves you are connecting to the right server (built-in authentication)</li>
                <li>→ You cannot get a &quot;pretty&quot; address — it is always a random string (though vanity generators exist for partial matches)</li>
                <li>→ V3 onion addresses (current) are 56 characters long, like the Ahmia link above</li>
              </ul>
            </Step>

            <Step number={11} title="Visiting .onion sites vs regular sites through Tor">
              <p>
                There is a crucial difference between these two scenarios:
              </p>
              <div className="mt-2 space-y-2">
                <Card className="border-yellow-500/20">
                  <p className="font-medium text-yellow-400 text-sm">Visiting google.com through Tor</p>
                  <p className="text-xs text-foreground/70 mt-1">
                    Your traffic goes: You → Guard → Middle → Exit Node → google.com. The exit node can see
                    you are visiting Google (but not who you are). Google sees the exit node&apos;s IP address.
                    Your traffic exits the Tor network at the exit node and travels through the regular internet
                    to reach Google.
                  </p>
                </Card>
                <Card className="border-green-500/20">
                  <p className="font-medium text-green-400 text-sm">Visiting a .onion site through Tor</p>
                  <p className="text-xs text-foreground/70 mt-1">
                    Your traffic NEVER leaves the Tor network. Instead, both you AND the hidden service create
                    circuits to a shared &quot;rendezvous point&quot; relay inside Tor. Traffic is encrypted
                    end-to-end — no exit node is involved. Neither side knows the other&apos;s IP address. This
                    is the most secure way to use Tor.
                  </p>
                </Card>
              </div>
            </Step>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-6 text-primary">Quick Reference: First Things to Visit</h3>
          <div className="grid gap-3 md:grid-cols-2">
            <Card>
              <p className="font-semibold text-sm mb-2">DuckDuckGo (private search)</p>
              <OnionLink url="duckduckgogg42xjoc72x3sjasowoarfbgcmvfimaftt6twagswzczad.onion" />
            </Card>
            <Card>
              <p className="font-semibold text-sm mb-2">Ahmia (dark web search engine)</p>
              <OnionLink url="juhanurmihxlp77nkq76byazcldy2hlmovfu2epvl5ankdibsot4csyd.onion" />
            </Card>
            <Card>
              <p className="font-semibold text-sm mb-2">Dark.fail (verified link directory)</p>
              <OnionLink url="darkfailenbsdla5mal2mxn2uz66od5vtzd5qozslagrfzachha3f3id.onion" />
            </Card>
            <Card>
              <p className="font-semibold text-sm mb-2">ProtonMail (encrypted email)</p>
              <OnionLink url="protonmailrmez3lotccipshtkleegetolb73fuirgj7r4o4vfu7ozyd.onion" />
            </Card>
          </div>
        </div>
      </div>
    </Section>
  );
}
