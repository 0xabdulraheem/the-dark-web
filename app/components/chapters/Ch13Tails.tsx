"use client";

import { Section, Step, InfoBox, Warning } from "../ui";

export default function Ch13Tails() {
  return (
    <Section id="tails" number={14} title="Tails OS — Maximum Anonymity Setup">
      <p>
        If you buy a USB flash drive tomorrow, this is what you do with it. Tails (The Amnesic Incognito
        Live System) is a portable operating system that boots from a USB drive, routes all traffic through
        Tor, and leaves absolutely zero traces on the computer you use it on. When you shut it down,
        everything disappears — as if you were never there.
      </p>

      <InfoBox title="Why Tails over just Tor Browser?">
        <ul className="space-y-1 text-sm">
          <li>→ <strong>Entire OS is amnesic</strong> — RAM only, nothing written to disk. Even if malware runs, it is gone on reboot.</li>
          <li>→ <strong>All traffic goes through Tor</strong> — not just the browser. Every application, every DNS query, everything.</li>
          <li>→ <strong>MAC address spoofing</strong> — your network card&apos;s hardware ID is randomized automatically.</li>
          <li>→ <strong>No accidental leaks</strong> — impossible to accidentally open something outside Tor.</li>
          <li>→ <strong>Encrypted persistent storage</strong> — optionally save files across sessions in an encrypted partition.</li>
          <li>→ <strong>Works on any computer</strong> — boot from USB on any PC or laptop, leave no trace on that machine.</li>
        </ul>
      </InfoBox>

      <div>
        <h3 className="text-2xl font-bold mb-6 text-primary">Step-by-Step: Creating a Tails USB</h3>
        <div className="space-y-6">
          <Step number={1} title="Buy a USB drive">
            <p>
              Minimum <strong>8 GB</strong>, recommended <strong>16 GB or more</strong> (especially if you
              want persistent storage for saving files). Any brand works. USB 3.0 is faster but USB 2.0
              works too. You can get one from any electronics shop in Muscat for a couple of rials.
            </p>
          </Step>

          <Step number={2} title="Download the Tails USB image">
            <p>Go to the official Tails website:</p>
            <p className="mt-1">
              <a href="https://tails.net/install/windows/" className="text-primary hover:underline font-mono text-sm">
                https://tails.net/install/windows/
              </a>
            </p>
            <p className="mt-2">
              Click <strong>&quot;Download Tails USB image&quot;</strong>. The file is about 1.3 GB. It will be
              named something like <code className="text-primary">tails-amd64-6.x.img</code>.
            </p>
            <p className="mt-2">
              <strong>Verify the download</strong>: On the same page, click &quot;Verify Tails&quot; and select
              the file you downloaded. The page runs a check to make sure the image was not tampered with.
              This is important — a malicious Tails image could compromise everything.
            </p>
          </Step>

          <Step number={3} title="Download and install Rufus">
            <p>
              Rufus is a free tool that writes the Tails image to your USB drive. Download it from:
            </p>
            <p className="mt-1">
              <a href="https://rufus.ie/" className="text-primary hover:underline font-mono text-sm">
                https://rufus.ie/
              </a>
            </p>
            <p className="mt-2">
              Download the portable version (no installation needed). Run it directly.
            </p>
          </Step>

          <Step number={4} title="Flash Tails to USB">
            <div className="space-y-2">
              <p>1. Plug in your USB drive (all data on it will be erased)</p>
              <p>2. Open Rufus</p>
              <p>3. <strong>Device</strong>: select your USB drive (double-check — do not accidentally select another drive)</p>
              <p>4. <strong>Boot selection</strong>: click &quot;SELECT&quot; and choose the Tails .img file you downloaded</p>
              <p>5. Leave all other settings as default</p>
              <p>6. Click <strong>&quot;START&quot;</strong></p>
              <p>7. If prompted about ISOHybrid image, select <strong>&quot;Write in DD Image mode&quot;</strong></p>
              <p>8. Click OK to confirm (this erases the USB)</p>
              <p>9. Wait 5-10 minutes for the write to complete</p>
              <p>10. Click &quot;CLOSE&quot; when done</p>
            </div>
          </Step>

          <Step number={5} title="Boot from the USB">
            <div className="space-y-2">
              <p>1. Shut down your computer completely (not restart — full shutdown)</p>
              <p>2. Plug in the Tails USB drive</p>
              <p>3. Turn on the computer</p>
              <p>4. <strong>Immediately</strong> press the boot menu key repeatedly:
                <span className="block mt-1 ml-4 text-sm text-foreground/70">
                  Dell: F12 | HP: F9 | Lenovo: F12 | ASUS: F8 or Esc | Acer: F12 | MSI: F11 |
                  Mac: hold Option key
                </span>
              </p>
              <p>5. Select the USB drive from the boot menu</p>
              <p>6. Tails will start loading (takes 1-2 minutes)</p>
            </div>
          </Step>

          <Step number={6} title="First boot — connect to Tor">
            <div className="space-y-2">
              <p>1. You will see the Tails welcome screen</p>
              <p>2. Select your language and keyboard layout</p>
              <p>3. Click <strong>&quot;Start Tails&quot;</strong></p>
              <p>4. The desktop loads — it looks like a simple Linux desktop (GNOME)</p>
              <p>5. A &quot;Tor Connection&quot; dialog appears — click <strong>&quot;Connect to Tor&quot;</strong></p>
              <p>6. Wait for the connection (same as Tor Browser — building a circuit through 3 nodes)</p>
              <p>7. The Tor Browser opens automatically. You are now fully anonymous.</p>
              <p className="mt-2 text-primary font-medium">
                Everything on this computer is now routed through Tor. Every application, every connection.
                When you shut down, everything in RAM is wiped. Nothing is saved to the computer&apos;s hard drive.
              </p>
            </div>
          </Step>

          <Step number={7} title="(Optional) Create encrypted persistent storage">
            <div className="space-y-2">
              <p>
                If you want to save files, bookmarks, or WiFi passwords across Tails sessions:
              </p>
              <p>1. Go to <strong>Applications → Tails → Configure persistent volume</strong></p>
              <p>2. Create a strong passphrase (this encrypts the storage with LUKS)</p>
              <p>3. Select what to persist (personal data, browser bookmarks, network connections, etc.)</p>
              <p>4. The persistent storage lives on the USB in an encrypted partition</p>
              <p>5. Next time you boot, enter your passphrase to unlock it</p>
            </div>
          </Step>
        </div>
      </div>

      <Warning>
        Always download Tails from <strong>tails.net</strong> only. Always verify the download. A compromised
        Tails image would completely undermine your security. Tails is maintained by a dedicated team and
        is one of the most audited privacy tools in existence.
      </Warning>
    </Section>
  );
}
