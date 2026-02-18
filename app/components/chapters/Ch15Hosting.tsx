"use client";

import { Section, Card, CodeBlock, InfoBox, Step } from "../ui";

const torrcConfig = `# add these lines to /etc/tor/torrc
HiddenServiceDir /var/lib/tor/my_hidden_site/
HiddenServicePort 80 127.0.0.1:80`;

const nginxConfig = `# /etc/nginx/sites-available/onion-site
server {
    listen 127.0.0.1:80;
    server_name localhost;

    root /var/www/onion-site;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}`;

export default function Ch15Hosting() {
  return (
    <Section id="hosting" number={16} title="Hosting a Website on the Dark Web">
      <p>
        You do NOT go to GoDaddy. There is no domain registrar. There are no DNS servers. Hosting a
        website on the dark web is fundamentally different from hosting on the regular internet — and
        surprisingly simple. Here is exactly how .onion sites get created.
      </p>

      <InfoBox title="The key concept">
        <p>
          A .onion address is not &quot;registered&quot; anywhere. It is automatically generated from the
          cryptographic public key of your hidden service. When you configure Tor to host a hidden service,
          it generates a public/private key pair. The .onion address IS a hash of the public key. This means
          the address itself proves you are connecting to the right server — no certificate authority needed.
        </p>
      </InfoBox>

      <div>
        <h3 className="text-2xl font-bold mb-6 text-primary">Step-by-Step: Setting Up a .onion Site</h3>
        <div className="space-y-6">
          <Step number={1} title="Get a server">
            <p>
              You need a Linux server. This can be a VPS (Virtual Private Server) you rent, a Raspberry Pi
              at home, or any computer running Linux. Ubuntu, Debian, or Kali all work. The server does NOT
              need a public IP address — Tor handles all the routing.
            </p>
          </Step>

          <Step number={2} title="Install Tor">
            <CodeBlock code="sudo apt update && sudo apt install tor -y" language="bash" />
            <p className="mt-2">This installs the Tor daemon (service), not the browser.</p>
          </Step>

          <Step number={3} title="Install a web server">
            <CodeBlock code="sudo apt install nginx -y" language="bash" />
            <p className="mt-2">
              Nginx (or Apache) will serve your website locally. It listens on <code className="text-primary">127.0.0.1:80</code> — 
              localhost only. It is NOT accessible from the internet directly. Tor will tunnel traffic to it.
            </p>
          </Step>

          <Step number={4} title="Configure Tor hidden service">
            <p>Edit the Tor configuration file:</p>
            <CodeBlock code="sudo nano /etc/tor/torrc" language="bash" />
            <p className="mt-2">Add these lines at the bottom:</p>
            <div className="mt-2">
              <CodeBlock code={torrcConfig} language="text" />
            </div>
            <p className="mt-2">
              <code className="text-primary">HiddenServiceDir</code> is where Tor will store the keys and
              hostname. <code className="text-primary">HiddenServicePort 80 127.0.0.1:80</code> means
              &quot;when someone connects to port 80 of my .onion address, forward the traffic to
              127.0.0.1:80 (where nginx is listening).&quot;
            </p>
          </Step>

          <Step number={5} title="Configure nginx">
            <p>Create a simple site config:</p>
            <div className="mt-2">
              <CodeBlock code={nginxConfig} language="nginx" />
            </div>
            <p className="mt-2">Create your website files:</p>
            <CodeBlock code={`sudo mkdir -p /var/www/onion-site\necho '<h1>hello from the dark web</h1>' | sudo tee /var/www/onion-site/index.html`} language="bash" />
          </Step>

          <Step number={6} title="Restart Tor and nginx">
            <CodeBlock code={`sudo systemctl restart tor\nsudo systemctl restart nginx`} language="bash" />
          </Step>

          <Step number={7} title="Get your .onion address">
            <CodeBlock code="sudo cat /var/lib/tor/my_hidden_site/hostname" language="bash" />
            <p className="mt-2">
              This prints your .onion address — a 56-character string ending in <code className="text-green-400">.onion</code>.
              This address was auto-generated from your public key. Anyone with this address can now visit
              your site through Tor Browser. It takes 30 seconds to a few minutes for the address to
              propagate through the Tor network.
            </p>
          </Step>
        </div>
      </div>

      <InfoBox title="Why takedowns are whack-a-mole">
        <p>
          Now you understand why law enforcement plays whack-a-mole with dark web sites. Anyone can set up
          a new hidden service in under 10 minutes. The server can be anywhere — a VPS in Romania, a
          Raspberry Pi in someone&apos;s closet, a cloud instance spun up with stolen credentials.
          When one site gets seized, the operator can have a new one running on a different server with a
          new .onion address within minutes. The only way to permanently stop an operation is to arrest the
          people behind it.
        </p>
      </InfoBox>

      <Card>
        <h3 className="font-semibold mb-2">Vanity .onion addresses</h3>
        <p className="text-sm text-foreground/80">
          You may have noticed some .onion addresses start with recognizable words (like
          &quot;duckduckgo...&quot; or &quot;protonmail...&quot;). These are &quot;vanity addresses&quot; — 
          generated by brute-forcing key pairs until one produces an address starting with the desired prefix.
          Tools like <code className="text-primary">mkp224o</code> can generate these. A 5-character prefix
          takes minutes; 8+ characters can take days or weeks of computation.
        </p>
      </Card>
    </Section>
  );
}
