"use client";

import { Section, Card, CodeBlock, InfoBox, Step, Warning } from "../ui";

const onionScraper = `import requests
from bs4 import BeautifulSoup

# tor must be running on your system (port 9050)
# install: pip install requests[socks] beautifulsoup4 pysocks

session = requests.Session()
session.proxies = {
    "http": "socks5h://127.0.0.1:9050",
    "https": "socks5h://127.0.0.1:9050",
}

def scrape_onion(url, timeout=30):
    """fetch and parse a .onion page through tor"""
    try:
        resp = session.get(url, timeout=timeout)
        resp.raise_for_status()
        soup = BeautifulSoup(resp.text, "html.parser")
        return soup
    except requests.exceptions.RequestException as e:
        print(f"error fetching {url}: {e}")
        return None

# example: scrape ahmia search results
url = "http://juhanurmihxlp77nkq76byazcldy2hlmovfu2epvl5ankdibsot4csyd.onion/search/?q=forum"
soup = scrape_onion(url)
if soup:
    for link in soup.find_all("a", href=True):
        href = link["href"]
        if ".onion" in href:
            print(f"found: {href}")`;

const telegramScraper = `from telethon import TelegramClient
from telethon.tl.functions.messages import GetHistoryRequest
import asyncio, json, os
from datetime import datetime

# get these from https://my.telegram.org
# 1. log in with your phone number
# 2. go to "API development tools"
# 3. create a new application
# 4. copy the api_id and api_hash
api_id = int(os.environ.get("TG_API_ID", "0"))
api_hash = os.environ.get("TG_API_HASH", "")
phone = os.environ.get("TG_PHONE", "")

client = TelegramClient("scraper_session", api_id, api_hash)

async def scrape_channel(channel_name, limit=200):
    """scrape messages from a telegram channel"""
    await client.start(phone)
    entity = await client.get_entity(channel_name)
    messages = []

    async for msg in client.iter_messages(entity, limit=limit):
        messages.append({
            "id": msg.id,
            "date": msg.date.isoformat(),
            "text": msg.text or "",
            "sender": msg.sender_id,
            "media": bool(msg.media),
        })

    # save to json
    fname = f"{channel_name.replace('@','')}.json"
    with open(fname, "w") as f:
        json.dump(messages, f, indent=2)
    print(f"saved {len(messages)} messages to {fname}")

# usage: set env vars, then run
# export TG_API_ID=12345 TG_API_HASH=abc123 TG_PHONE=+96812345678
# python telegram_scraper.py
asyncio.run(scrape_channel("@channel_name_here", limit=500))`;

const pastebinScanner = `import requests, time, os

# pastebin pro account needed for scraping API
# or use the public recent pastes endpoint
# alternative: use the free pastebin search at psbdmp.ws

keywords = ["@yourcompany.com", "password", "database dump"]

def scan_pastebin_public():
    """scan recent public pastes for keywords"""
    # psbdmp.ws provides free pastebin search
    for keyword in keywords:
        url = f"https://psbdmp.ws/api/v3/search/{keyword}"
        try:
            resp = requests.get(url, timeout=10)
            data = resp.json()
            for paste in data.get("data", []):
                print(f"[{paste.get('time','')}] {paste.get('id','')}: {paste.get('tags','')}")
        except Exception as e:
            print(f"error searching '{keyword}': {e}")
        time.sleep(2)  # be polite

scan_pastebin_public()`;

const ransomwareTracker = `import requests, json
from datetime import datetime, timedelta

# ransomware.live provides a free public API
# no authentication needed
BASE = "https://api.ransomware.live/v2"

def get_recent_victims(days=7):
    """get ransomware victims from the last N days"""
    resp = requests.get(f"{BASE}/recentvictims", timeout=15)
    victims = resp.json()

    cutoff = datetime.now() - timedelta(days=days)
    recent = []
    for v in victims:
        try:
            date = datetime.strptime(v.get("discovered", ""), "%Y-%m-%d")
            if date >= cutoff:
                recent.append(v)
        except ValueError:
            continue

    return recent

def get_groups():
    """list all known ransomware groups"""
    resp = requests.get(f"{BASE}/groups", timeout=15)
    return resp.json()

# fetch recent victims
victims = get_recent_victims(days=7)
print(f"victims in last 7 days: {len(victims)}")
for v in victims[:10]:
    print(f"  [{v.get('discovered','')}] {v.get('group_name','unknown')}: {v.get('post_title','')}")

# list all groups
groups = get_groups()
print(f"\\ntotal known groups: {len(groups)}")
for g in sorted(groups, key=lambda x: x.get("name",""))[:20]:
    print(f"  {g.get('name','')}")`;

export default function Ch12Scraping() {
  return (
    <Section id="scraping" number={13} title="Scraping the Dark Web">
      <p>
        One of the most practical skills you can have when working with the dark web: automated scraping.
        Because dark web sites lack the protections of regular websites (no Cloudflare, no CAPTCHAs, minimal
        JavaScript), they are surprisingly easy to scrape with basic Python scripts.
      </p>

      <Warning>
        These scripts are for educational and defensive security research. Always respect terms of service
        and legal boundaries. Scraping personal data for malicious purposes is illegal.
      </Warning>

      <div>
        <h3 className="text-xl font-semibold mb-3">Prerequisites</h3>
        <Card>
          <div className="space-y-3 text-sm">
            <Step number={1} title="Install Tor service (not just the browser)">
              <p>
                The Tor Browser is for manual browsing. For scripts, you need the Tor service running
                in the background as a SOCKS proxy on port 9050.
              </p>
              <ul className="mt-2 space-y-1 text-foreground/70">
                <li><strong>Linux/Kali:</strong> <code className="text-primary">sudo apt install tor && sudo systemctl start tor</code></li>
                <li><strong>Windows:</strong> Install Tor Expert Bundle from torproject.org, or just run Tor Browser (it opens port 9150 instead of 9050)</li>
                <li><strong>macOS:</strong> <code className="text-primary">brew install tor && brew services start tor</code></li>
              </ul>
            </Step>
            <Step number={2} title="Install Python dependencies">
              <CodeBlock
                code={`pip install requests[socks] beautifulsoup4 pysocks telethon`}
                language="bash"
              />
            </Step>
          </div>
        </Card>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Script 1: Scraping .onion Sites</h3>
        <p className="text-foreground/80 mb-3">
          Route HTTP requests through Tor&apos;s SOCKS proxy to fetch .onion pages. The{" "}
          <code className="text-primary">socks5h://</code> prefix is important — the &quot;h&quot; means
          DNS resolution also goes through Tor (otherwise .onion addresses would not resolve).
        </p>
        <CodeBlock code={onionScraper} language="python" />
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Script 2: Scraping Telegram Channels</h3>
        <p className="text-foreground/80 mb-3">
          Uses the Telethon library to connect to Telegram&apos;s API and pull messages from channels.
          You need API credentials from{" "}
          <a href="https://my.telegram.org" className="text-primary hover:underline">my.telegram.org</a>.
        </p>
        <InfoBox title="Getting Telegram API credentials">
          <ol className="space-y-1 text-sm">
            <li>1. Go to <code className="text-primary">my.telegram.org</code> and log in with your phone number</li>
            <li>2. Click &quot;API development tools&quot;</li>
            <li>3. Fill in app name (anything) and platform (Desktop)</li>
            <li>4. You will get an <code className="text-primary">api_id</code> (number) and <code className="text-primary">api_hash</code> (string)</li>
            <li>5. Store these as environment variables — never hardcode them</li>
          </ol>
        </InfoBox>
        <div className="mt-3">
          <CodeBlock code={telegramScraper} language="python" />
        </div>
        <InfoBox title="Tips for Telegram scraping">
          <ul className="space-y-1 text-sm">
            <li>→ Free account = max 500 channels. Telegram Premium = 1,000 channels</li>
            <li>→ Create a sock puppet account (separate phone number) — do not use your real account</li>
            <li>→ Channels get banned frequently — check and replenish every 30-45 days</li>
            <li>→ Search for: &quot;cloud stealer logs&quot;, &quot;combo lists&quot;, &quot;free logs&quot;, &quot;database leak&quot;</li>
            <li>→ <a href="https://github.com/DarkWebInformer/telegram-scraper" className="text-primary hover:underline">DarkWebInformer/telegram-scraper</a> on GitHub is a good ready-made tool</li>
          </ul>
        </InfoBox>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Script 3: Pastebin Keyword Scanner</h3>
        <p className="text-foreground/80 mb-3">
          Monitor Pastebin for mentions of your target keywords (company domain, specific emails, etc.).
          Uses the free psbdmp.ws search API.
        </p>
        <CodeBlock code={pastebinScanner} language="python" />
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Script 4: Ransomware Victim Tracker</h3>
        <p className="text-foreground/80 mb-3">
          Uses the free ransomware.live API to monitor new ransomware victims in real-time. No
          authentication needed. Great for threat intelligence and monitoring.
        </p>
        <CodeBlock code={ransomwareTracker} language="python" />
      </div>

      <InfoBox title="All scripts available as standalone files">
        <p>
          All four scripts (plus requirements.txt and a README) are available in the{" "}
          <code className="text-primary">TheDarkWeb/tools/</code> folder. Ready to clone and run.
        </p>
      </InfoBox>
    </Section>
  );
}
