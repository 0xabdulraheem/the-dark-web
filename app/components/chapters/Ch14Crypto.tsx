"use client";

import { Section, Card, Step, Warning, Badge } from "../ui";

export default function Ch14Crypto() {
  return (
    <Section id="crypto" number={15} title="Cryptocurrency — Buying BTC & XMR Safely in Oman">
      <p>
        Cryptocurrency is the payment method of the dark web. Bitcoin (BTC) is the most widely accepted,
        but Monero (XMR) is preferred for privacy because its transactions are untraceable by design.
        Here is exactly how to get both, step by step, from Oman.
      </p>

      <div>
        <h3 className="text-2xl font-bold mb-6 text-primary">Part 1: Buying Bitcoin in Oman</h3>
        <p className="mb-4">
          There are several ways to buy Bitcoin in Oman. Here are the most reliable options, ordered by
          ease of use:
        </p>

        <Card className="mb-4">
          <div className="flex items-center gap-2 mb-3">
            <h4 className="text-lg font-semibold">Option A: Rain</h4>
            <Badge color="green">recommended for Oman</Badge>
          </div>
          <p className="text-sm text-foreground/80 mb-3">
            Rain is a cryptocurrency exchange specifically built for the Middle East. Licensed by the
            Central Bank of Bahrain. Serves UAE, Saudi Arabia, Bahrain, Oman, and Kuwait. Supports
            bank transfers in OMR (Omani Rial).
          </p>
          <div className="space-y-4">
            <Step number={1} title="Create an account">
              <p>Go to <a href="https://www.rain.com" className="text-primary hover:underline">rain.com</a> or download the Rain app. Click &quot;Sign Up.&quot; Enter your email and create a password.</p>
            </Step>
            <Step number={2} title="Complete KYC verification">
              <p>
                You will need to verify your identity. Upload:
              </p>
              <ul className="mt-1 space-y-1 text-foreground/70">
                <li>→ Omani national ID card or passport</li>
                <li>→ A selfie holding your ID</li>
                <li>→ Proof of address (bank statement or utility bill from last 3 months)</li>
              </ul>
              <p className="mt-1">Verification takes 1-3 business days.</p>
            </Step>
            <Step number={3} title="Deposit OMR">
              <p>
                Once verified, go to &quot;Deposit&quot; → select OMR → you will see Rain&apos;s bank details.
                Do a bank transfer from your Omani bank account (Bank Muscat, NBO, etc.) to Rain&apos;s account.
                Deposits usually arrive within 1 business day.
              </p>
            </Step>
            <Step number={4} title="Buy Bitcoin">
              <p>
                Go to &quot;Buy&quot; → select Bitcoin (BTC) → enter the amount in OMR → confirm. You now
                own Bitcoin. It sits in your Rain wallet.
              </p>
            </Step>
          </div>
        </Card>

        <Card className="mb-4">
          <div className="flex items-center gap-2 mb-3">
            <h4 className="text-lg font-semibold">Option B: Binance P2P</h4>
            <Badge color="blue">peer-to-peer</Badge>
          </div>
          <p className="text-sm text-foreground/80 mb-3">
            Binance is the world&apos;s largest crypto exchange. Their P2P (peer-to-peer) feature lets you
            buy Bitcoin directly from other people using bank transfer, with Binance acting as escrow.
          </p>
          <div className="space-y-4">
            <Step number={1} title="Create a Binance account">
              <p>Go to <a href="https://www.binance.com" className="text-primary hover:underline">binance.com</a>. Sign up with email. Complete KYC (same documents as Rain).</p>
            </Step>
            <Step number={2} title="Go to P2P trading">
              <p>Click &quot;Trade&quot; → &quot;P2P Trading&quot; → select &quot;Buy&quot; → select BTC → set currency to OMR.</p>
            </Step>
            <Step number={3} title="Choose a seller">
              <p>
                You will see a list of sellers with their prices, completion rates, and payment methods.
                Choose one with: high completion rate (98%+), many completed orders, and a payment method
                you can use (bank transfer is most common).
              </p>
            </Step>
            <Step number={4} title="Complete the trade">
              <p>
                Click &quot;Buy&quot; → Binance locks the seller&apos;s BTC in escrow → transfer OMR to the
                seller&apos;s bank account (they give you the details) → click &quot;I&apos;ve paid&quot; → seller confirms
                receipt → Binance releases the BTC to your wallet.
              </p>
            </Step>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-3">
            <h4 className="text-lg font-semibold">Option C: Other Exchanges</h4>
            <Badge color="gray">alternatives</Badge>
          </div>
          <ul className="space-y-2 text-sm text-foreground/80">
            <li>→ <strong>Bitget</strong> — global exchange, credit/debit card purchases, supports Omani users</li>
            <li>→ <strong>BitOasis</strong> — UAE-based, serves Oman, bank transfer in AED</li>
            <li>→ <strong>Bybit</strong> — P2P available, multiple payment methods</li>
          </ul>
        </Card>
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-6 text-primary">Part 2: Getting Monero (XMR)</h3>
        <p className="mb-4">
          Monero is the privacy coin. Unlike Bitcoin, where every transaction is visible on the public
          blockchain, Monero uses ring signatures, stealth addresses, and confidential transactions to make
          it impossible to trace who sent what to whom. You generally cannot buy Monero directly with OMR.
          The standard method is:
        </p>

        <Card>
          <h4 className="font-semibold mb-3">Buy BTC → Swap to XMR</h4>
          <div className="space-y-4">
            <Step number={1} title="Buy Bitcoin using any method above">
              <p>Get BTC on Rain, Binance, or any exchange.</p>
            </Step>
            <Step number={2} title="Send BTC to a swap service">
              <p>Use one of these no-KYC swap services to convert BTC to XMR:</p>
              <ul className="mt-2 space-y-2 text-foreground/70">
                <li>
                  <strong className="text-primary">ChangeNow.io</strong> — no account needed. Paste your
                  XMR address, send BTC, receive XMR in ~15 minutes. Small fee (~0.5%).
                </li>
                <li>
                  <strong className="text-primary">TradeOgre.com</strong> — small exchange focused on
                  privacy coins. No KYC. Create account, deposit BTC, trade for XMR, withdraw.
                </li>
                <li>
                  <strong className="text-primary">Bisq</strong> — fully decentralized exchange. No
                  registration. P2P trades with escrow. Requires downloading the Bisq software.
                </li>
                <li>
                  <strong className="text-primary">Atomic Swaps</strong> — direct BTC↔XMR swaps with no
                  intermediary. Uses cryptographic protocols. Available through tools like COMIT network
                  or UnstoppableSwap.
                </li>
              </ul>
            </Step>
          </div>
        </Card>
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-6 text-primary">Part 3: Wallets</h3>
        <div className="grid gap-3 md:grid-cols-2">
          <Card>
            <h4 className="font-semibold text-orange-400 mb-2">Bitcoin Wallets</h4>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li>
                <strong>Electrum</strong> — lightweight desktop wallet. Tor-compatible (can route through
                Tor&apos;s SOCKS proxy). Open-source. Widely trusted. Download from electrum.org only.
              </li>
              <li>
                <strong>Wasabi Wallet</strong> — privacy-focused BTC wallet with built-in CoinJoin mixing.
                Has a .onion address. Good for obscuring transaction history.
              </li>
            </ul>
          </Card>
          <Card>
            <h4 className="font-semibold text-purple-400 mb-2">Monero Wallets</h4>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li>
                <strong>Feather Wallet</strong> — lightweight Monero wallet with built-in Tor support.
                The go-to wallet for privacy. Download from featherwallet.org.
              </li>
              <li>
                <strong>Official Monero GUI/CLI</strong> — from getmonero.org. Full-featured but requires
                downloading the blockchain (can use remote nodes instead).
              </li>
            </ul>
          </Card>
        </div>
        <Warning>
          Never use exchange wallets (Rain, Binance) for dark web transactions. Exchanges have your identity
          (KYC) and monitor transactions. Always withdraw to your own wallet first. For maximum privacy:
          Exchange → personal BTC wallet → swap to XMR → Feather wallet.
        </Warning>
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-6 text-primary">Part 4: How to Verify an Exchange is Real</h3>
        <Card>
          <ul className="space-y-2 text-sm text-foreground/80">
            <li className="flex gap-2"><span className="text-primary shrink-0">1.</span> Only use links from official sources — type the URL yourself, do not click links from emails or ads</li>
            <li className="flex gap-2"><span className="text-primary shrink-0">2.</span> Check the SSL certificate — click the padlock in the browser, verify the organization name</li>
            <li className="flex gap-2"><span className="text-primary shrink-0">3.</span> Search for &quot;[exchange name] scam&quot; or &quot;[exchange name] review&quot; before depositing</li>
            <li className="flex gap-2"><span className="text-primary shrink-0">4.</span> Start with a small test transaction before sending large amounts</li>
            <li className="flex gap-2"><span className="text-primary shrink-0">5.</span> Check regulatory status — Rain is licensed by Central Bank of Bahrain; Binance has various licenses</li>
            <li className="flex gap-2"><span className="text-primary shrink-0">6.</span> Use 2FA (two-factor authentication) on every exchange account — preferably an authenticator app, not SMS</li>
          </ul>
        </Card>
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-6 text-primary">Part 5: The DNM Bible</h3>
        <Card className="border-primary/20">
          <p className="text-sm text-foreground/80 mb-3">
            The <strong>DNM (Darknet Market) Buyer&apos;s Bible</strong> is a comprehensive guide covering
            operational security best practices for using darknet markets. Available at{" "}
            <a href="https://darknetbible.info" className="text-primary hover:underline">darknetbible.info</a>.
          </p>
          <p className="text-sm text-foreground/80 mb-2">It covers:</p>
          <ul className="space-y-1 text-sm text-foreground/70">
            <li>→ Setting up Tails OS properly</li>
            <li>→ Creating and using PGP keys for encrypted communication</li>
            <li>→ How to use escrow systems safely</li>
            <li>→ Cryptocurrency handling (tumbling, mixing, wallet hygiene)</li>
            <li>→ Avoiding phishing sites</li>
            <li>→ Physical OpSec (receiving packages, dead drops)</li>
          </ul>
          <p className="text-xs text-muted-foreground mt-3 italic">
            The Bible is oriented toward OpSec best practices. If followed exactly, it greatly minimizes
            the risk of identification — though 100% security never exists.
          </p>
        </Card>
      </div>
    </Section>
  );
}
