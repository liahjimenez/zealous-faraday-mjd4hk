import React, { useMemo, useState, useEffect } from "react";

export default function App() {
  const [tab, setTab] = useState("save");
  const [impactDone, setImpactDone] = useState(false);

  const siteUrl =
    typeof window !== "undefined"
      ? window.location.href
      : "https://example.com/100-challenge";
  const baseShareText = encodeURIComponent(
    "I took The $100 Challenge! What can $100 do — save, invest, or donate?"
  );
  const shareUrl = encodeURIComponent(siteUrl);

  useEffect(() => {
    const approxEqual = (a, b, eps = 0.02) =>
      Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));

    const t1 = computeFV(100, 0, 6, 1);
    console.assert(approxEqual(t1, 106.17, 0.005), `Test1 failed: got ${t1}`);

    const t2 = 100 * Math.pow(1 + 0.07, 5);
    console.assert(approxEqual(t2, 140.26, 0.005), `Test2 failed: got ${t2}`);

    const r = 12 / 100 / 12;
    const annuityFV = 100 * ((Math.pow(1 + r, 12) - 1) / r);
    console.assert(
      approxEqual(annuityFV, 1268.25, 0.005),
      `Test3 failed: got ${annuityFV}`
    );
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-20 backdrop-blur bg-white/80 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-blue-700" />
            <span className="font-semibold tracking-tight">
              The $100 Challenge
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#how" className="hover:underline">
              How it works
            </a>
            <a href="#paths" className="hover:underline">
              Pick your path
            </a>
            <a href="#faq" className="hover:underline">
              Assumptions
            </a>
          </nav>
          <a
            href="#paths"
            className="rounded-xl bg-blue-700 text-white px-4 py-2 text-sm font-medium shadow hover:bg-blue-800"
          >
            Start
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="top"
        className="relative overflow-hidden border-b border-slate-200"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-blue-700 font-semibold uppercase tracking-wider text-xs">
              Mail → QR → Microsite
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mt-2">
              What can <span className="text-blue-700">$100</span> do?
            </h1>
            <p className="mt-4 text-slate-700 text-lg">
              Choose how to use $100 and watch your impact grow. Explore saving,
              investing, or donating—then see the results instantly.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#paths"
                className="rounded-xl bg-blue-700 text-white px-5 py-3 font-semibold shadow hover:bg-blue-800"
              >
                Take the challenge
              </a>
              <a
                href="#how"
                className="rounded-xl bg-white border border-slate-300 px-5 py-3 font-semibold hover:bg-slate-50"
              >
                How it works
              </a>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Educational only. Examples are hypothetical and not financial
              advice. Returns not guaranteed.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-slate-200 to-slate-100 shadow-inner border border-slate-200 flex items-center justify-center">
              <div className="text-center p-6">
                <div className="text-6xl">💸</div>
                <p className="text-sm text-slate-600 mt-2">
                  Scan from your mailer or click below to begin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SAVE / INVEST / DONATE SECTION */}
      <section id="paths" className="bg-white border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-bold mb-6">Pick Your Path</h2>
          <div className="inline-flex rounded-2xl bg-slate-100 p-1 mb-8">
            {[
              { id: "save", label: "Save" },
              { id: "invest", label: "Invest" },
              { id: "donate", label: "Donate" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium ${
                  tab === t.id
                    ? "bg-white shadow border border-slate-200"
                    : "text-slate-600"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "save" && <SaveCard onFinish={() => setImpactDone(true)} />}
          {tab === "invest" && (
            <InvestCard onFinish={() => setImpactDone(true)} />
          )}
          {tab === "donate" && (
            <DonateCard onFinish={() => setImpactDone(true)} />
          )}
        </div>
      </section>

      {/* IMPACT METER */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold">Your Impact Meter</h2>
        <p className="text-sm text-slate-700 mt-2">
          Complete any path to fill the meter and unlock share options.
        </p>
        <div className="mt-4 h-4 w-full bg-slate-200 rounded-full overflow-hidden">
          <div
            className={`h-4 rounded-full transition-all duration-700 ${
              impactDone ? "bg-blue-700 w-full" : "bg-slate-400 w-1/5"
            }`}
            aria-valuenow={impactDone ? 100 : 20}
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            className={`rounded-xl px-4 py-2 text-sm font-semibold shadow ${
              impactDone
                ? "bg-blue-700 text-white hover:bg-blue-800"
                : "bg-slate-200 text-slate-500 cursor-not-allowed"
            }`}
            href={
              impactDone
                ? `https://twitter.com/intent/tweet?text=${baseShareText}&url=${shareUrl}`
                : undefined
            }
            target={impactDone ? "_blank" : undefined}
            rel="noreferrer"
            aria-disabled={!impactDone}
          >
            Share on X
          </a>
          <a
            className={`rounded-xl px-4 py-2 text-sm font-semibold shadow ${
              impactDone
                ? "bg-sky-600 text-white hover:bg-sky-700"
                : "bg-slate-200 text-slate-500 cursor-not-allowed"
            }`}
            href={
              impactDone
                ? `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`
                : undefined
            }
            target={impactDone ? "_blank" : undefined}
            rel="noreferrer"
            aria-disabled={!impactDone}
          >
            Share on LinkedIn
          </a>
          <button
            className="rounded-xl bg-white border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-50"
            onClick={() =>
              navigator.clipboard?.writeText(
                `I took The $100 Challenge! ${siteUrl}`
              )
            }
          >
            Copy link
          </button>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          If sharing is incentivized, include a clear disclosure (e.g.,
          “Participants may receive rewards for sharing”).
        </p>
      </section>
    </div>
  );
}

function SaveCard({ onFinish }) {
  const [principal, setPrincipal] = useState(100);
  const [rate, setRate] = useState(3);
  const [years, setYears] = useState(5);

  const result = useMemo(
    () => computeFV(principal, 0, rate, years),
    [principal, rate, years]
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
      <h3 className="font-semibold text-lg mb-4">Save</h3>
      <p className="text-sm text-slate-700 mb-4">
        Enter an amount to see how much your savings could grow.
      </p>
      <div className="space-y-3">
        <input
          type="number"
          value={principal}
          onChange={(e) => setPrincipal(Number(e.target.value))}
          className="border px-3 py-2 rounded w-full"
        />
        <input
          type="range"
          min="1"
          max="10"
          step="0.1"
          value={rate}
          onChange={(e) => setRate(Number(e.target.value))}
          className="w-full"
        />
        <select
          value={years}
          onChange={(e) => setYears(Number(e.target.value))}
          className="border px-3 py-2 rounded w-full"
        >
          {[1, 3, 5, 10].map((y) => (
            <option key={y} value={y}>
              {y} years
            </option>
          ))}
        </select>
        <p className="text-sm mt-2">
          Future Value:{" "}
          <span className="font-bold">${formatMoney(result)}</span>
        </p>
      </div>
      <button
        onClick={onFinish}
        className="mt-4 rounded-xl bg-blue-700 text-white px-4 py-2 text-sm font-semibold hover:bg-blue-800"
      >
        Mark Complete
      </button>
    </div>
  );
}

function InvestCard({ onFinish }) {
  const [amount, setAmount] = useState(100);
  const [years, setYears] = useState(5);

  const conservative = useMemo(
    () => amount * Math.pow(1 + 0.04, years),
    [amount, years]
  );
  const moderate = useMemo(
    () => amount * Math.pow(1 + 0.07, years),
    [amount, years]
  );
  const aggressive = useMemo(
    () => amount * Math.pow(1 + 0.1, years),
    [amount, years]
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
      <h3 className="font-semibold text-lg mb-4">Invest</h3>
      <p className="text-sm text-slate-700 mb-4">
        Compare investment outcomes across risk levels.
      </p>
      <div className="space-y-3">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="border px-3 py-2 rounded w-full"
        />
        <select
          value={years}
          onChange={(e) => setYears(Number(e.target.value))}
          className="border px-3 py-2 rounded w-full"
        >
          {[1, 3, 5, 10].map((y) => (
            <option key={y} value={y}>
              {y} years
            </option>
          ))}
        </select>
        <div className="mt-4 space-y-1 text-sm">
          <p>
            Conservative (4%):{" "}
            <span className="font-bold">${formatMoney(conservative)}</span>
          </p>
          <p>
            Moderate (7%):{" "}
            <span className="font-bold">${formatMoney(moderate)}</span>
          </p>
          <p>
            Aggressive (10%):{" "}
            <span className="font-bold">${formatMoney(aggressive)}</span>
          </p>
        </div>
      </div>
      <button
        onClick={onFinish}
        className="mt-4 rounded-xl bg-blue-700 text-white px-4 py-2 text-sm font-semibold hover:bg-blue-800"
      >
        Mark Complete
      </button>
    </div>
  );
}

function DonateCard({ onFinish }) {
  const [cause, setCause] = useState("food");
  const causes = {
    food: "$100 can provide ~200 meals for families in need.",
    education: "$100 can supply 5 classroom kits for students.",
    shelter: "$100 can provide essentials for 3 people in crisis.",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
      <h3 className="font-semibold text-lg mb-4">Donate</h3>
      <p className="text-sm text-slate-700 mb-4">
        Choose a cause to see how your $100 makes a difference.
      </p>
      <select
        value={cause}
        onChange={(e) => setCause(e.target.value)}
        className="border px-3 py-2 rounded w-full mb-4"
      >
        <option value="food">Food Security</option>
        <option value="education">Education</option>
        <option value="shelter">Shelter & Safety</option>
      </select>
      <p className="text-sm mt-2">{causes[cause]}</p>
      <button
        onClick={onFinish}
        className="mt-4 rounded-xl bg-blue-700 text-white px-4 py-2 text-sm font-semibold hover:bg-blue-800"
      >
        Mark Complete
      </button>
    </div>
  );
}

function computeFV(principal, monthly, ratePct, years) {
  const r = ratePct / 100 / 12;
  const n = years * 12;
  const fvPrincipal = principal * Math.pow(1 + r, n);
  const fvAnnuity =
    r !== 0 ? monthly * ((Math.pow(1 + r, n) - 1) / r) : monthly * n;
  const total = fvPrincipal + fvAnnuity;
  return total;
}

function formatMoney(n) {
  return n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
