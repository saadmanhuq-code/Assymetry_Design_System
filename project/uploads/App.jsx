import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Database,
  Eye,
  FileWarning,
  FlaskConical,
  Gauge,
  Info,
  KeyRound,
  Layers,
  LineChart,
  LockKeyhole,
  Network,
  BellRing,
  BookOpen,
  Coins,
  Radio,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  XCircle,
  Zap,
} from "lucide-react";
import { collectNow, loadApiBundle, refreshOracleSecondaryNow, runProofProbesNow } from "./api.js";
import { fallbackBundle } from "./fallbackData.js";
import { selectionAfterNavigation, selectionAfterViewportChange } from "./navigationState.js";
import { oracleFreshnessState } from "./oracleFreshness.js";

const LAYERS = [
  {
    key: "research",
    label: "Research",
    sub: "macro, candidates, dossier",
    tabs: [
      { key: "brief", label: "Macro brief" },
      { key: "attack-desk", label: "Attack desk" },
      { key: "execution", label: "Execution" },
      { key: "candidates", label: "Candidates" },
      { key: "proof-queue", label: "Proof queue" },
      { key: "combinations", label: "Combinations" },
      { key: "chains", label: "Chains" },
      { key: "alpha-lab", label: "Alpha lab" },
      { key: "coverage", label: "Coverage" },
    ],
  },
  {
    key: "data",
    label: "Data terminal",
    sub: "market grid, signals, prices",
    tabs: [
      { key: "data-terminal", label: "Market grid" },
    ],
  },
  {
    key: "math",
    label: "Math layer",
    sub: "strategies, signals, gates",
    tabs: [
      { key: "strategies", label: "Strategies" },
      { key: "intake", label: "Intake matrix" },
      { key: "gates", label: "Fraud gates" },
      { key: "backtests", label: "Historical tests" },
      { key: "alpha-proof", label: "Alpha proof" },
    ],
  },
  {
    key: "settings",
    label: "Settings",
    sub: "runtime, sources, keys",
    tabs: [
      { key: "runtime", label: "Runtime truth" },
      { key: "sources", label: "Source registry" },
      { key: "env", label: "Env inventory" },
      { key: "collect", label: "Collect" },
      { key: "model-distillation", label: "Model distillation" },
      { key: "cloud-training", label: "Cloud training" },
      { key: "production-proof", label: "Production proof" },
    ],
  },
];

function asArray(value) {
  if (Array.isArray(value)) return value;
  if (Array.isArray(value?.items)) return value.items;
  if (Array.isArray(value?.rows)) return value.rows;
  if (Array.isArray(value?.sources)) return value.sources;
  if (Array.isArray(value?.candidates)) return value.candidates;
  return [];
}

function numberOr(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function money(value) {
  const amount = numberOr(value, 0);
  if (!amount) return "-";
  if (amount >= 1_000_000_000) return `$${(amount / 1_000_000_000).toFixed(2)}B`;
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(1)}K`;
  return `$${amount.toFixed(0)}`;
}

function pct(value, digits = 1) {
  const amount = numberOr(value, 0);
  return `${amount > 0 ? "+" : ""}${(amount * 100).toFixed(digits)}%`;
}

function age(value) {
  const seconds = numberOr(value, 0);
  if (!seconds) return "unknown";
  if (seconds < 60) return `${Math.round(seconds)}s`;
  if (seconds < 3600) return `${Math.round(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)}h`;
  return `${Math.round(seconds / 86400)}d`;
}

function shortText(text, limit = 120) {
  const value = String(text || "");
  return value.length > limit ? `${value.slice(0, limit - 3)}...` : value;
}

function derivativeEvidenceRows(summary = {}) {
  const data = summary.derivatives || {};
  return [
    data.source ? `source: ${data.source}` : null,
    data.evidenceType ? `type: ${data.evidenceType}` : null,
    data.oiChange24h != null ? `OI change: ${pct(data.oiChange24h)}` : null,
    data.openInterestUsd != null ? `open interest: ${money(data.openInterestUsd)}` : null,
    data.fundingRate != null ? `funding: ${pct(data.fundingRate, 3)}` : null,
    data.takerBuySellImbalance != null ? `taker imbalance: ${pct(data.takerBuySellImbalance)}` : null,
    data.longShortRatio != null ? `long/short ratio: ${Number(data.longShortRatio).toFixed(2)}` : null,
    data.liquidationSkew != null ? `liquidation skew: ${pct(data.liquidationSkew)}` : null,
  ].filter(Boolean);
}

function fallbackAccessPolicy(raw) {
  const auth = raw.auth || raw.authType || "unknown";
  if (auth === "public") {
    return {
      class: "public_api",
      label: "Public API",
      usableWithoutKey: true,
      usableWithoutPayment: true,
      explicitRunRequired: false,
      websiteOnlyAccepted: false,
      costRisk: "free_public",
      verification: "endpoint_declared",
    };
  }
  if (auth === "public_or_keyed") {
    return {
      class: "public_api_optional_key",
      label: "Public API with optional key",
      usableWithoutKey: true,
      usableWithoutPayment: true,
      explicitRunRequired: Boolean(raw.quota),
      websiteOnlyAccepted: false,
      costRisk: "free_optional_key",
      verification: "endpoint_declared",
    };
  }
  return {
    class: raw.status === "candidate" ? "candidate_keyed_api_unverified" : "keyed_api_cost_unknown",
    label: raw.status === "candidate" ? "Candidate keyed API" : "Keyed API, cost unknown",
    usableWithoutKey: false,
    usableWithoutPayment: null,
    explicitRunRequired: true,
    websiteOnlyAccepted: false,
    costRisk: "unknown_until_checked",
    verification: raw.status === "candidate" ? "candidate_not_scoring_until_api_tier_and_probe" : "requires_key_and_tier_check",
  };
}

function normalizeCandidate(raw) {
  const symbol = raw.symbol || raw.coin || raw.ticker || raw.asset || "UNKNOWN";
  const gate = raw.gate || {
    tradeAllowed: !raw.blocked,
    mode: raw.blocked ? "BLOCKED" : raw.mode || "PASS",
    blockers: raw.blockers || [],
    warnings: raw.warnings || [],
    missing: raw.missing || [],
    integrityScore: raw.integrityScore || raw.integrity_score || null,
  };
  const strategies = asArray(raw.strategies || raw.strategy_scores || raw.strategyScores).map((item) => ({
    key: item.key || item.id || item.name || item.label,
    label: item.label || item.name || item.key || "Strategy",
    score: numberOr(item.score ?? item.value ?? item.rawScore),
    rawScore: numberOr(item.rawScore ?? item.raw_score ?? item.score),
    mode: item.mode || item.state || "WATCH",
    horizon: item.horizon || item.tf || "mixed",
    purpose: item.purpose || item.description || "",
    evidence: asArray(item.evidence || item.reasons),
    kills: asArray(item.kills || item.killConditions || item.kill_conditions),
    directional: item.directional || "long_or_watch",
  }));

  return {
    ...raw,
    symbol,
    name: raw.name || raw.project || symbol,
    category: raw.category || raw.sector || "Unknown",
    finalScore: numberOr(raw.finalScore ?? raw.final_score ?? raw.best_score ?? raw.score),
    mode: raw.mode || gate.mode || "WATCH",
    topStrategy: raw.topStrategy || raw.top_strategy || strategies[0]?.key || null,
    thesis: raw.thesis || raw.summary || raw.description || `${symbol} has no plain-English thesis from the API yet.`,
    gate,
    asymmetryProof: raw.asymmetryProof || raw.asymmetry_proof || {},
    aggression: raw.aggression || {},
    calculatedGuess: raw.calculatedGuess || raw.calculated_guess || {},
    combinationEdge: raw.combinationEdge || raw.combination_edge || {},
    combinationSignals: asArray(raw.combinationSignals || raw.combination_signals),
    strategies,
    evidenceSummary: raw.evidenceSummary || raw.evidence_summary || {},
  };
}

function normalizeSource(raw) {
  return {
    id: raw.id || raw.key || raw.label || "source",
    family: raw.family || raw.type || "Unknown",
    label: raw.label || raw.name || raw.id || "Source",
    endpoint: raw.endpoint || raw.url || "",
    auth: raw.auth || raw.authType || "unknown",
    cacheKey: raw.cacheKey || raw.cache_key || raw.cache || "",
    cadenceSeconds: numberOr(raw.cadenceSeconds ?? raw.cadence_seconds, null),
    status: raw.lastRunStatus || raw.status || raw.health || raw.state || "unknown",
    policyStatus: raw.status || raw.sourcePolicyStatus || raw.source_policy_status || "unknown",
    health: raw.lastRunClassification || raw.health || raw.lastRunStatus || raw.status || "unknown",
    implementedNow: Boolean(raw.implementedNow),
    requiresExplicitKeyedRun: Boolean(raw.requiresExplicitKeyedRun),
    accessPolicy: raw.accessPolicy || raw.access_policy || fallbackAccessPolicy(raw),
    edge: asArray(raw.edge || raw.edges || raw.signalFamilies),
    env: asArray(raw.env || raw.envKeys || raw.env_keys),
    lastErrorClass: raw.lastErrorClass || raw.errorClass || raw.error_class || null,
    lastError: raw.lastError || raw.error || null,
    stalePayload: Boolean(raw.stalePayload),
    stalePayloadAgeSeconds: raw.stalePayloadAgeSeconds,
    rowCount: raw.rowCount,
    viability: raw.viability || {},
  };
}

function classifyError(source) {
  const failureClasses = new Set([
    "missing_key",
    "monthly_or_quota_limit",
    "rate_limit",
    "auth_or_key",
    "endpoint_retired_or_wrong_path",
    "timeout",
    "schema_drift",
    "empty_source",
    "network_or_unknown",
  ]);
  if (source.lastErrorClass) return source.lastErrorClass;
  if (!source.lastError && !failureClasses.has(source.health) && !["failed", "skipped"].includes(source.status)) return null;

  const text = `${source.lastError || ""} ${source.health || ""}`.toLowerCase();
  if (source.health === "missing_key") return "missing_key";
  if (text.includes("monthly") || text.includes("quota")) return "monthly_limit";
  if (text.includes("429") || text.includes("rate")) return "rate_limit";
  if (text.includes("auth") || text.includes("key") || text.includes("401") || text.includes("403")) return "auth_or_key";
  if (text.includes("schema") || text.includes("parse")) return "schema_drift";
  if (text.includes("retired") || text.includes("404") || text.includes("gone")) return "retired_endpoint";
  if (text.includes("network") || text.includes("timeout")) return "network";
  if (text.includes("empty")) return "empty_source";
  return null;
}

function buildViewModel(apiBundle) {
  const dashboardData = apiBundle?.dashboard?.data || fallbackBundle.dashboard;
  const chainData = apiBundle?.chains?.data || dashboardData?.chainBoard || fallbackBundle.dashboard.chainBoard;
  const coverageData = apiBundle?.asymmetryCoverage?.data || dashboardData?.asymmetryCoverage || fallbackBundle.asymmetryCoverage;
  const strategyIntakeData = apiBundle?.strategyIntake?.data || fallbackBundle.strategyIntake;
  const proofQueueData = apiBundle?.proofQueue?.data || fallbackBundle.proofQueue;
  const proofReceiptsData = apiBundle?.proofReceipts?.data || fallbackBundle.proofReceipts;
  const executionManagementData = apiBundle?.executionManagement?.data || dashboardData?.executionManagement || fallbackBundle.executionManagement;
  const sourceData = apiBundle?.sources?.data || fallbackBundle.sources;
  const backtestData = apiBundle?.backtests?.data || fallbackBundle.backtests;
  const alphaProofData = apiBundle?.alphaProof?.data || fallbackBundle.alphaProof;
  const universeProofData = apiBundle?.universeProof?.data || fallbackBundle.universeProof;
  const paperOutcomeData = apiBundle?.paperOutcomes?.data || fallbackBundle.paperOutcomes;
  const modelDistillationData = apiBundle?.modelDistillation?.data || fallbackBundle.modelDistillation;
  const cloudTrainingPackData = apiBundle?.cloudTrainingPack?.data || fallbackBundle.cloudTrainingPack;
  const bigQueryArchiveData = apiBundle?.bigQueryArchive?.data || fallbackBundle.bigQueryArchive;
  const oracleRuntimeData = apiBundle?.oracleRuntime?.data || fallbackBundle.oracleRuntime;
  const localResearchData = apiBundle?.localAlphaResearch?.data || fallbackBundle.localAlphaResearch;
  const oracleSecondaryData = apiBundle?.oracleSecondary?.data || {};
  const oracleFreshness = oracleFreshnessState(oracleSecondaryData);
  const envData = apiBundle?.envInventory?.data || fallbackBundle.envInventory;

  const candidates = asArray(dashboardData?.ranked)
    .map(normalizeCandidate)
    .sort((a, b) => b.finalScore - a.finalScore);

  const sourceRows = asArray(sourceData?.sources || sourceData).map(normalizeSource);
  const backtests = asArray(backtestData?.events || backtestData?.runs || backtestData);
  const envKeys = asArray(envData?.keys || envData?.env || envData);

  return {
    dashboard: dashboardData,
    candidates: candidates.length ? candidates : fallbackBundle.dashboard.ranked.map(normalizeCandidate),
    chainBoard: chainData || fallbackBundle.dashboard.chainBoard,
    asymmetryCoverage: coverageData,
    strategyIntake: strategyIntakeData,
    proofQueue: proofQueueData,
    proofReceipts: proofReceiptsData,
    executionManagement: executionManagementData,
    sources: sourceRows.length ? sourceRows : fallbackBundle.sources.sources.map(normalizeSource),
    backtests: backtests.length ? backtests : fallbackBundle.backtests.events,
    alphaProof: alphaProofData,
    universeProof: universeProofData,
    paperOutcomes: paperOutcomeData,
    modelDistillation: modelDistillationData,
    cloudTrainingPack: cloudTrainingPackData,
    bigQueryArchive: bigQueryArchiveData,
    oracleRuntime: oracleRuntimeData,
    localAlphaResearch: localResearchData,
    oracleSecondary: oracleSecondaryData,
    oracleFreshness,
    env: { ...fallbackBundle.envInventory, ...(envData || {}), keys: envKeys.length ? envKeys : fallbackBundle.envInventory.keys },
    endpoints: apiBundle || {},
    gates: dashboardData?.gates || fallbackBundle.gates,
    semanticFamilies: dashboardData?.semanticFamilies || fallbackBundle.dashboard.semanticFamilies,
    signalAliasPolicy: dashboardData?.signalAliasPolicy || fallbackBundle.dashboard.signalAliasPolicy,
    strategyConvergence: dashboardData?.strategyConvergence || fallbackBundle.dashboard.strategyConvergence,
    synthesisBoard: dashboardData?.synthesisBoard || fallbackBundle.dashboard.synthesisBoard || [],
    combinationStacks: dashboardData?.combinationStacks || fallbackBundle.dashboard.combinationStacks,
    overlays: dashboardData?.overlays || fallbackBundle.dashboard.overlays,
    backtestSummary: backtestData?.summary || fallbackBundle.backtests.summary,
  };
}

function scoreClass(score) {
  if (score >= 70) return "hot";
  if (score >= 45) return "warm";
  if (score > 0) return "cool";
  return "zero";
}

function isAttackCandidate(candidate = {}) {
  const text = `${candidate.mode || ""} ${candidate.aggression?.tier || ""} ${candidate.calculatedGuess?.decision || ""} ${candidate.calculatedGuess?.grade || ""}`.toUpperCase();
  if (/BLOCKED|RESEARCH_ONLY/.test(text)) return false;
  return /MAX_ASSAULT|HARD_ATTACK|STARTER_ATTACK|ASSAULT|FIRING|ATTACK/.test(text);
}

function topAttackCandidate(candidates = []) {
  const ranked = [...candidates].sort((left, right) => (
    numberOr(right.calculatedGuess?.rankScore ?? right.finalScore) - numberOr(left.calculatedGuess?.rankScore ?? left.finalScore)
  ));
  return ranked.find(isAttackCandidate) || ranked[0] || null;
}

function attackTooltip(candidate = {}) {
  const guess = candidate.calculatedGuess || {};
  const combo = candidate.combinationEdge || {};
  const proof = candidate.asymmetryProof || {};
  const capPosture = capPostureLabel(candidate);
  const capReason = capReasonSummary(candidate);
  return [
    `Click to inspect ${candidate.symbol}.`,
    `Score ${candidate.finalScore}; calculated guess ${guess.rankScore ?? "-"} (${guess.grade || guess.decision || "not evaluated"}).`,
    `Combination ${combo.score ?? "-"}: ${combo.topLabel || combo.verdict || "none"}.`,
    `Proof ${proof.proofScore ?? "-"}: ${proof.verdict || "not evaluated"}.`,
    `Mode ${candidate.mode}; risk unit ${candidate.aggression?.riskUnit ?? "-"}.`,
    capPosture ? `Cap posture: ${capPosture}.` : null,
    capReason ? `Cap: ${capReason}.` : null,
  ].filter(Boolean).join(" ");
}

function capReasonSummary(candidate = {}, maxLength = 118) {
  const reasons = asArray(candidate.aggression?.capReasons);
  const reason = reasons[0] || "";
  if (!reason) return "";
  return reason.length > maxLength ? `${reason.slice(0, maxLength - 1)}...` : reason;
}

function capReasonLabel(candidate = {}) {
  const reason = capReasonSummary(candidate, 74);
  return reason ? `cap: ${reason}` : "";
}

function capPostureLabel(candidate = {}) {
  const posture = candidate.aggression?.capPosture || {};
  if (!posture.key || posture.key === "UNCAPPED_OR_NORMAL") return "";
  if (posture.key === "CHASE_PROOF") return posture.label || "capped, chase proof";
  if (posture.key === "WEAK_OR_NOISY") return posture.label || "weak or noisy cap";
  return posture.label || posture.key.toLowerCase().replaceAll("_", " ");
}

function capPostureClass(candidate = {}) {
  const posture = candidate.aggression?.capPosture || {};
  if (posture.tone) return posture.tone;
  if (posture.key === "CHASE_PROOF") return "chase";
  if (posture.key === "WEAK_OR_NOISY") return "weak";
  return posture.key ? "locked" : "";
}

function fullCapReasons(candidate = {}) {
  return asArray(candidate.aggression?.capReasons);
}

function firstPresent(values, fallback = "-") {
  for (const value of values) {
    if (value !== undefined && value !== null && value !== "") return value;
  }
  return fallback;
}

function fieldValue(source = {}, keys = []) {
  for (const key of keys) {
    const parts = String(key).split(".");
    let cursor = source;
    for (const part of parts) {
      cursor = cursor?.[part];
    }
    if (cursor !== undefined && cursor !== null && cursor !== "") return cursor;
  }
  return null;
}

function formatPrice(value) {
  if (value === undefined || value === null || value === "") return "missing";
  const amount = numberOr(value, null);
  if (amount == null) return "missing";
  if (amount >= 1000) return `$${amount.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
  if (amount >= 1) return `$${amount.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
  if (amount >= 0.01) return `$${amount.toFixed(4)}`;
  return `$${amount.toPrecision(3)}`;
}

function formatMove(value) {
  if (value === undefined || value === null || value === "") return "missing";
  const amount = numberOr(value, null);
  if (amount == null) return "missing";
  const normalized = Math.abs(amount) > 2 ? amount / 100 : amount;
  return pct(normalized);
}

function priceMove(candidate = {}, keys = []) {
  const value = fieldValue(candidate, keys);
  return value == null ? "missing" : formatMove(value);
}

function rawPriceMove(candidate = {}, keys = []) {
  const value = fieldValue(candidate, keys);
  if (value == null) return null;
  const amount = numberOr(value, null);
  if (amount == null) return null;
  return Math.abs(amount) > 2 ? amount / 100 : amount;
}

function priceWindow(candidate = {}) {
  return {
    price: fieldValue(candidate, ["priceUsd", "price", "currentPriceUsd", "market.priceUsd", "marketData.priceUsd", "quote.USD.price"]),
    h24: fieldValue(candidate, ["priceChange24h", "priceChange24hPct", "change24h", "market.priceChange24h", "marketData.priceChange24h", "quote.USD.percent_change_24h"]),
    d7: fieldValue(candidate, ["priceChange7d", "priceChange7dPct", "change7d", "market.priceChange7d", "marketData.priceChange7d", "quote.USD.percent_change_7d"]),
    d30: fieldValue(candidate, ["priceChange30d", "priceChange30dPct", "change30d", "market.priceChange30d", "marketData.priceChange30d", "quote.USD.percent_change_30d"]),
  };
}

function PriceWindowStrip({ candidate }) {
  const window = priceWindow(candidate);
  const rows = [
    ["Price", formatPrice(window.price)],
    ["24h", window.h24 == null ? "missing" : formatMove(window.h24)],
    ["7d", window.d7 == null ? "missing" : formatMove(window.d7)],
    ["30d", window.d30 == null ? "missing" : formatMove(window.d30)],
  ];
  return (
    <div className="price-window-strip" aria-label={`${candidate?.symbol || "candidate"} price windows`}>
      {rows.map(([label, value]) => (
        <span key={label} className={value === "missing" ? "missing" : ""}>
          <small>{label}</small>
          <b>{value}</b>
        </span>
      ))}
    </div>
  );
}

function compactProofState(candidate = {}) {
  const proof = candidate.asymmetryProof || {};
  const missing = [
    ...asArray(proof.missing),
    ...asArray(candidate.gate?.missing),
    ...asArray(candidate.aggression?.missingForEscalation),
  ];
  if (missing.length) return `missing proof: ${missing.slice(0, 2).join(" / ")}`;
  if (proof.verdict) return `proof: ${proof.verdict}`;
  return "proof: not evaluated";
}

function inspectLayerRows(candidate = {}) {
  return [
    ["coin", coinContextRows(candidate).slice(0, 4).join(" / ")],
    ["strategies", topStrategyRows(candidate, 2).map((row) => `${row.label} ${row.score}`).join(" / ") || "none returned"],
    ["signals", asArray(candidate.combinationSignals).slice(0, 2).map((row) => `${row.label} ${row.score}`).join(" / ") || "none returned"],
    ["proof", compactProofState(candidate)],
  ];
}

function priceText(candidate = {}, label) {
  const window = priceWindow(candidate);
  const map = {
    "24h": window.h24,
    "7d": window.d7,
    "30d": window.d30,
  };
  const value = map[label];
  return value == null ? "missing" : formatMove(value);
}

function moveTone(value) {
  const amount = numberOr(value, null);
  if (amount == null) return "";
  if (amount > 0) return "pos";
  if (amount < 0) return "neg";
  return "";
}

function terminalMarketValues(candidate = {}) {
  const window = priceWindow(candidate);
  return {
    price: window.price,
    h24: rawPriceMove(candidate, ["priceChange24h", "priceChange24hPct", "change24h", "market.priceChange24h", "marketData.priceChange24h", "quote.USD.percent_change_24h"]),
    d7: rawPriceMove(candidate, ["priceChange7d", "priceChange7dPct", "change7d", "market.priceChange7d", "marketData.priceChange7d", "quote.USD.percent_change_7d"]),
    d30: rawPriceMove(candidate, ["priceChange30d", "priceChange30dPct", "change30d", "market.priceChange30d", "marketData.priceChange30d", "quote.USD.percent_change_30d"]),
    marketCap: fieldValue(candidate, ["marketCapUsd", "marketCap", "market.marketCapUsd", "marketData.marketCapUsd", "quote.USD.market_cap"]),
    volume24h: fieldValue(candidate, ["volume24hUsd", "volume24h", "market.volume24hUsd", "marketData.volume24hUsd", "quote.USD.volume_24h"]),
    liquidity: fieldValue(candidate, ["liquidityUsd", "market.liquidityUsd", "marketData.liquidityUsd"]),
    fdv: fieldValue(candidate, ["fdvUsd", "fdv", "market.fdvUsd", "marketData.fdvUsd", "quote.USD.fully_diluted_market_cap"]),
  };
}

function coinContextRows(candidate = {}) {
  const window = priceWindow(candidate);
  return [
    `price: ${formatPrice(window.price)}`,
    `market cap: ${money(fieldValue(candidate, ["marketCapUsd", "marketCap", "market.marketCapUsd", "marketData.marketCapUsd", "quote.USD.market_cap"]))}`,
    `FDV: ${money(fieldValue(candidate, ["fdvUsd", "fdv", "market.fdvUsd", "marketData.fdvUsd", "quote.USD.fully_diluted_market_cap"]))}`,
    `liquidity: ${money(fieldValue(candidate, ["liquidityUsd", "market.liquidityUsd", "marketData.liquidityUsd"]))}`,
    `24h volume: ${money(fieldValue(candidate, ["volume24hUsd", "volume24h", "market.volume24hUsd", "marketData.volume24hUsd", "quote.USD.volume_24h"]))}`,
    `24h move: ${window.h24 == null ? "missing" : formatMove(window.h24)}`,
    `7d move: ${window.d7 == null ? "missing" : formatMove(window.d7)}`,
    `30d move: ${window.d30 == null ? "missing" : formatMove(window.d30)}`,
    `chain: ${candidate.canonicalChain || candidate.chainId || "unknown"}`,
    `venue: ${candidate.dexVenue || candidate.exchange || candidate.launchSurface || "unknown"}`,
  ];
}

function infoText(title, body) {
  return `${title}: ${body}`;
}

function InfoHint({ title, body }) {
  return (
    <span className="info-hint" title={infoText(title, body)} aria-label={infoText(title, body)}>
      <Info size={12} />
    </span>
  );
}

function topStrategyRows(candidate = {}, limit = 3) {
  return asArray(candidate.strategies).slice(0, limit).map((strategy) => ({
    label: strategy.label,
    score: strategy.score,
    text: `${strategy.label} ${strategy.score}: ${strategy.purpose || "No definition returned."}`,
  }));
}

function plainEnglishRead(candidate = {}, executionRow = null) {
  if (!candidate?.symbol) return "No candidate is ranked yet. The system needs cache evidence before it can form a real view.";
  const strategic = candidate.calculatedGuess?.strategicWhyEdge || {};
  const combo = candidate.combinationEdge || {};
  const action = executionRow?.action || candidate.calculatedGuess?.decision || candidate.mode;
  return `${candidate.symbol} is currently a ${action} because ${combo.topLabel || combo.verdict || "multiple strategy legs"} and strategic why score ${strategic.score ?? "-"}. This is ${strategic.timeFrame || "days_to_years_not_seconds"}, not a latency race.`;
}

function topKillRows(candidate = {}, executionRow = null) {
  return [
    ...asArray(candidate.gate?.blockers),
    ...asArray(candidate.gate?.warnings),
    ...asArray(candidate.gate?.missing),
    ...asArray(candidate.aggression?.capReasons),
    ...asArray(executionRow?.preTradeChecks),
    ...asArray(candidate.calculatedGuess?.whyGuessCouldBeWrong),
    ...asArray(candidate.calculatedGuess?.falsifiers),
  ].filter(Boolean).slice(0, 5);
}

function EndpointPill({ name, endpoint }) {
  const live = endpoint?.state === "live";
  return (
    <span className={`endpoint-pill ${live ? "live" : "fallback"}`} title={endpoint?.error || endpoint?.path || name}>
      {live ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
      {name}
    </span>
  );
}

function LayerTabs({ activeLayer, setActiveLayer, setActiveTab }) {
  return (
    <div className="layer-tabs" role="tablist" aria-label="Primary layers">
      {LAYERS.map((layer, index) => (
        <button
          key={layer.key}
          className={`layer-tab ${activeLayer === layer.key ? "on" : ""}`}
          onClick={() => {
            setActiveLayer(layer.key);
            setActiveTab(layer.tabs[0].key);
          }}
          type="button"
        >
          <span className="lt-idx">{String(index + 1).padStart(2, "0")}</span>
          <span className="lt-name">{layer.label}</span>
          <span className="lt-sub">{layer.sub}</span>
        </button>
      ))}
    </div>
  );
}

function SecondaryTabs({ activeLayer, activeTab, setActiveTab }) {
  const layer = LAYERS.find((item) => item.key === activeLayer) || LAYERS[0];
  return (
    <nav className="nav" aria-label={`${layer.label} views`}>
      {layer.tabs.map((tab) => (
        <button
          key={tab.key}
          className={`nav-item ${activeTab === tab.key ? "active" : ""}`}
          onClick={() => setActiveTab(tab.key)}
          type="button"
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

function StatusStrip({ model }) {
  const cache = model.dashboard?.cache || {};
  const top = topAttackCandidate(model.candidates);
  const attackable = model.candidates.filter((candidate) => isAttackCandidate(candidate)).length;
  const scouts = model.candidates.filter((candidate) => /SCOUT|RESEARCH/i.test(`${candidate.mode} ${candidate.aggression?.tier || ""}`)).length;
  const attackChains = asArray(model.chainBoard?.attack).length;
  const proofGrade = model.universeProof?.grade || model.universeProof?.status || "not proven";
  const oracleFreshness = model.oracleFreshness || oracleFreshnessState(model.oracleSecondary);
  return (
    <section className="status-strip attack-status" aria-label="Alpha board status">
      <Metric icon={Zap} label="Top calculated guess" value={top?.symbol || "-"} detail={top ? `${top.calculatedGuess?.rankScore ?? top.finalScore} / ${top.mode}` : "no ranked candidate"} tone={top ? "ok" : "warn"} />
      <Metric icon={Radio} label="Attackable now" value={attackable} detail={`${scouts} scouts behind it`} tone={attackable ? "ok" : "warn"} />
      <Metric icon={Gauge} label="Attack chains" value={attackChains} detail="chain heat with protection coverage" tone={attackChains ? "ok" : "warn"} />
      <Metric icon={Layers} label="Synthesis signals" value={asArray(model.synthesisBoard).length} detail="named combinations, not solo feeds" />
      <Metric icon={Database} label="Cache age" value={age(cache.ageSeconds)} detail={`${cache.sourceQuorum ?? "-"} live-source quorum`} />
      <Metric icon={Network} label="Oracle intake" value={oracleFreshness.label} detail={oracleFreshness.detail} tone={oracleFreshness.tone} />
      <Metric icon={FlaskConical} label="Proof state" value={proofGrade} detail="event proof is separate from production proof" tone={String(proofGrade).includes("PRODUCTION") ? "ok" : "warn"} />
    </section>
  );
}

function Metric({ icon: Icon, label, value, detail, tone = "" }) {
  return (
    <div className={`metric ${tone}`}>
      <Icon size={17} />
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  );
}

function fearGreedLabel(value) {
  const score = numberOr(value, null);
  if (score == null) return "unknown";
  if (score <= 24) return "extreme fear";
  if (score <= 44) return "fear";
  if (score <= 55) return "neutral";
  if (score <= 75) return "greed";
  return "extreme greed";
}

function strategyNamesFrom(candidates = [], limit = 3) {
  const counts = new Map();
  for (const candidate of candidates) {
    const strategy = topStrategyRows(candidate, 1)[0];
    if (!strategy?.label) continue;
    counts.set(strategy.label, (counts.get(strategy.label) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))
    .slice(0, limit)
    .map(([label, count]) => `${label} x${count}`);
}

function strategy24hRead(candidates = []) {
  const withMoves = candidates
    .map((candidate) => ({ candidate, move: priceWindow(candidate).h24 }))
    .filter((row) => row.move !== null && row.move !== undefined && row.move !== "");
  const rising = withMoves.filter((row) => numberOr(row.move, 0) > 0.03).map((row) => row.candidate);
  const falling = withMoves.filter((row) => numberOr(row.move, 0) < -0.03).map((row) => row.candidate);
  const active = candidates.filter(isAttackCandidate);
  const activeStrategies = strategyNamesFrom(active.length ? active : candidates, 3);
  const risingStrategies = strategyNamesFrom(rising, 2);
  const fallingStrategies = strategyNamesFrom(falling, 2);

  if (!withMoves.length) {
    return {
      headline: activeStrategies.length ? activeStrategies.join(" / ") : "No 24h strategy read yet",
      detail: "Most names do not expose a 24h price window here, so the brief leans on thesis, signal quorum, and proof gaps.",
    };
  }

  return {
    headline: activeStrategies.length ? activeStrategies.join(" / ") : `${rising.length} rising / ${falling.length} falling`,
    detail: `${rising.length} candidate(s) rose more than 3% and ${falling.length} fell more than 3%. Rising lanes: ${risingStrategies.join(" / ") || "none"}. Weak lanes: ${fallingStrategies.join(" / ") || "none"}.`,
  };
}

function BriefPage({ model, onSelect, setActiveLayer, setActiveTab }) {
  const top = topAttackCandidate(model.candidates);
  const blocked = model.candidates.filter((candidate) => !candidate.gate?.tradeAllowed);
  const attackable = model.candidates.filter(isAttackCandidate);
  const scouts = model.candidates.filter((candidate) => /SCOUT|RESEARCH/i.test(`${candidate.mode} ${candidate.aggression?.tier || ""}`));
  const attackChains = asArray(model.chainBoard?.attack);
  const huntChains = asArray(model.chainBoard?.hunt);
  const topChains = [...attackChains, ...huntChains].slice(0, 3);
  const synthesis = asArray(model.synthesisBoard);
  const notification = asArray(model.executionManagement?.notificationQueue)[0];
  const leadingNames = model.candidates.slice(0, 5);
  const killRows = topKillRows(top).slice(0, 4);
  const macro = model.dashboard?.macro || {};
  const fearGreed = macro.fearGreed ?? macro.fear_greed ?? macro.fearGreedValue;
  const strategy24h = strategy24hRead(model.candidates);
  const marketPosture = attackable.length
    ? "Attack posture is open, but sizing still depends on kill conditions."
    : scouts.length
      ? "Scout posture only: chase proof before size, do not pretend uncertainty is conviction."
      : "No clean attack posture: keep scanning and do not manufacture a trade.";
  return (
    <div className="brief-grid macro-brief">
      <section className="brief-copy macro-copy">
        <div className="kicker">Macro brief</div>
        <h1>What matters right now</h1>
        <p className="lede">
          Start here if you do not want the details: market context, fear and greed, last 24h strategy read, where the hunt is active, and what would make us lose dumb.
        </p>
        <div className="brief-citations">
          <button onClick={() => { setActiveLayer("research"); setActiveTab("attack-desk"); }} type="button">open attack desk</button>
          <button onClick={() => { setActiveLayer("research"); setActiveTab("candidates"); }} type="button">coin ledger</button>
          <button onClick={() => { setActiveLayer("research"); setActiveTab("chains"); }} type="button">where to hunt</button>
          <button onClick={() => { setActiveLayer("math"); setActiveTab("strategies"); }} type="button">strategy logic</button>
        </div>

        <div className="macro-decision-grid">
          <article className="macro-decision-card">
            <span>Market context</span>
            <b>{macro.regime || macro.marketRegime || "Regime unknown"}</b>
            <p>Fear and greed: {fearGreed ?? "-"} ({fearGreedLabel(fearGreed)}). BTC dominance: {macro.btcDominance ?? macro.btc_dominance ?? "-"}%. Liquidity: {macro.liquidity || "unknown"}.</p>
          </article>
          <article className="macro-decision-card">
            <span>Last 24h strategy read</span>
            <b>{strategy24h.headline}</b>
            <p>{strategy24h.detail}</p>
          </article>
          <article className="macro-decision-card lead">
            <span>Market posture</span>
            <b>{attackable.length ? "Offence open" : scouts.length ? "Scout only" : "Stand down"}</b>
            <p>{marketPosture}</p>
          </article>
          <article className="macro-decision-card">
            <span>Best calculated guess</span>
            <b>{top?.symbol || "None"}</b>
            <p>{top ? `${top.mode} with score ${top.calculatedGuess?.rankScore ?? top.finalScore}. ${shortText(top.thesis, 130)}` : "No ranked candidate has enough usable evidence yet."}</p>
          </article>
          <article className="macro-decision-card">
            <span>Where to hunt</span>
            <b>{topChains.map((chain) => chain.label || chain.canonicalChain || chain.chainId).filter(Boolean).join(" / ") || "No hot chain"}</b>
            <p>{attackChains.length} attack chain(s), {huntChains.length} hunt chain(s). Under-protected surfaces stay as scout work.</p>
          </article>
          <article className="macro-decision-card danger">
            <span>What can kill us</span>
            <b>{killRows[0] || "No hard kill row returned"}</b>
            <p>{killRows.slice(1).join(" / ") || "Still inspect proof gaps, holder risk, liquidity, supply, and crowding before sizing."}</p>
          </article>
        </div>

        <div className="plain-stack macro-stack">
          <PlainLine icon={Brain} label="Current read" text={top ? plainEnglishRead(top, notification) : "No candidate is ranked yet. Keep the surface in scan mode."} />
          <PlainLine icon={Layers} label="Why this is not a website feed" text={`${synthesis.length} named combination signal(s) are active. The goal is signal agreement, contradiction checks, and proof caps, not a single loud indicator.`} />
          <PlainLine icon={ShieldCheck} label="Aggression rule" text={`${blocked.length} candidate(s) are blocked or capped. We can miss some winners, but the brief must show what kills each idea before size.`} />
        </div>
      </section>

      <aside className="brief-aside">
        <div className="aside-block">
          <div className="aside-kicker">Top opportunity</div>
          {top ? (
            <button className="aside-candidate" onClick={() => onSelect(top, "brief")} type="button">
              <span>{top.symbol}</span>
              <strong>{top.calculatedGuess?.rankScore ?? top.finalScore}</strong>
              <small>{top.mode} / {top.category}</small>
              <ArrowRight size={16} />
            </button>
          ) : <div className="muted">No candidate returned.</div>}
        </div>
        <div className="aside-block">
          <div className="aside-kicker">Watchlist</div>
          <div className="macro-watchlist">
            {leadingNames.map((candidate) => (
              <button key={candidate.symbol} onClick={() => onSelect(candidate, "brief-watchlist")} type="button" title={attackTooltip(candidate)}>
                <span>{candidate.symbol}</span>
                <b>{candidate.calculatedGuess?.rankScore ?? candidate.finalScore}</b>
                <small>{candidate.mode} / {priceMove(candidate, ["priceChange24h", "priceChange24hPct", "change24h"])}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="aside-block">
          <div className="aside-kicker">Next inspection</div>
          <div className="macro-next-actions">
            <button onClick={() => { setActiveLayer("research"); setActiveTab("attack-desk"); }} type="button">Read full attack case</button>
            <button onClick={() => { setActiveLayer("research"); setActiveTab("proof-queue"); }} type="button">Chase missing proof</button>
            <button onClick={() => { setActiveLayer("math"); setActiveTab("gates"); }} type="button">Review hard blockers</button>
          </div>
        </div>
      </aside>
    </div>
  );
}

function PlainLine({ icon: Icon, label, text }) {
  return (
    <div className="plain-line">
      <Icon size={18} />
      <div>
        <span>{label}</span>
        <p>{text}</p>
      </div>
    </div>
  );
}

function PlainEnglishAttackBrief({ model, candidate, setActiveLayer, setActiveTab }) {
  const execution = model.executionManagement || {};
  const executionRow = asArray(execution.executionQueue).find((row) => row.symbol === candidate?.symbol) || asArray(execution.notificationQueue)[0] || null;
  const notifications = asArray(execution.notificationQueue);
  const kills = topKillRows(candidate, executionRow);
  const strategyRows = topStrategyRows(candidate, 3);
  return (
    <section className="plain-attack-brief" aria-label="Plain English attack brief">
      <div className="brief-main-copy">
        <div className="kicker">What this means in plain English</div>
        <h1>{candidate?.symbol ? `${candidate.symbol}: ${executionRow?.action || candidate.calculatedGuess?.decision || candidate.mode}` : "No ranked candidate yet"}</h1>
        <p>{plainEnglishRead(candidate, executionRow)}</p>
        <p className="context-motto">Any decision without full context is biased, even if it works. Housekeeping is below the decision layer.</p>
      </div>
      <div className="brief-decision-grid">
        <div className="brief-decision-cell">
          <span>What to do next <InfoHint title="Next action" body="This is a management instruction, not automatic trade execution." /></span>
          <b>{executionRow?.action || "READ_CONTEXT_FIRST"}</b>
          <small>{executionRow?.plainEnglish || "Read the candidate context, then inspect strategies and proof before acting."}</small>
        </div>
        <div className="brief-decision-cell">
          <span>Why this could win <InfoHint title="Edge" body="The system wants combined signals: strategy quorum, broad coin context, proof, and timing." /></span>
          <b>{candidate?.combinationEdge?.topLabel || candidate?.combinationEdge?.verdict || "No synthesis yet"}</b>
          <small>{strategyRows.map((row) => `${row.label} ${row.score}`).join(" / ") || "No strategy legs returned."}</small>
        </div>
        <div className="brief-decision-cell danger">
          <span>What can kill us <InfoHint title="Kill conditions" body="This is the part that prevents losing dumb: hard blockers, missing proof, crowding, liquidity, supply, or strategy falsifiers." /></span>
          <b>{kills[0] || "No kill row returned"}</b>
          <small>{kills.slice(1, 4).join(" / ") || "Still inspect proof before sizing."}</small>
        </div>
        <div className="brief-decision-cell">
          <span>Notification state <InfoHint title="Notification queue" body="Critical names are surfaced here so opportunity-cost and dumb-loss alerts are visible before endpoint housekeeping." /></span>
          <b>{notifications.length}</b>
          <small>{notifications[0]?.notificationText || "No urgent notification rows."}</small>
        </div>
      </div>
      <div className="plain-brief-actions">
        <button onClick={() => { setActiveLayer("math"); setActiveTab("strategies"); }} type="button">Strategy definitions</button>
        <button onClick={() => { setActiveLayer("research"); setActiveTab("combinations"); }} type="button">Signal definitions</button>
        <button onClick={() => { setActiveLayer("research"); setActiveTab("candidates"); }} type="button">Broad coin view</button>
        <button onClick={() => { setActiveLayer("research"); setActiveTab("proof-queue"); }} type="button">What proof is missing</button>
      </div>
    </section>
  );
}

function ContextFirstDecisionLayer({ model, candidate, setActiveLayer, setActiveTab }) {
  const strategyRows = topStrategyRows(candidate, 4);
  const signalRows = asArray(candidate?.combinationSignals).slice(0, 3);
  const peerRows = model.candidates.slice(0, 6);
  return (
    <section className="context-decision-layer" aria-label="Context-first decision layer">
      <div className="context-layer-head">
        <div>
          <div className="kicker">Context before action</div>
          <h2>Strategy definitions, signal definitions, and broad coin view</h2>
        </div>
        <span>Any decision without full context is biased</span>
      </div>
      <div className="context-layer-grid">
        <article>
          <h3><BookOpen size={15} /> Strategy definitions</h3>
          {strategyRows.length ? strategyRows.map((row) => (
            <p key={row.label}><b>{row.label} {row.score}</b> {row.text}</p>
          )) : <p>No strategy definitions returned for this candidate.</p>}
          <button className="text-button" onClick={() => { setActiveLayer("math"); setActiveTab("strategies"); }} type="button">Open all strategy layers <ArrowRight size={14} /></button>
        </article>
        <article>
          <h3><Layers size={15} /> Signal definitions</h3>
          {signalRows.length ? signalRows.map((signal) => (
            <p key={signal.key}><b>{signal.label} {signal.score}</b> {signal.purpose || signal.verdict || "No signal definition returned."}</p>
          )) : <p>No combination signals returned for this candidate.</p>}
          <button className="text-button" onClick={() => { setActiveLayer("research"); setActiveTab("combinations"); }} type="button">Open synthesis lanes <ArrowRight size={14} /></button>
        </article>
        <article>
          <h3><Coins size={15} /> Broad coin view</h3>
          {coinContextRows(candidate).slice(0, 8).map((row) => <p key={row}>{row}</p>)}
          <button className="text-button" onClick={() => { setActiveLayer("research"); setActiveTab("candidates"); }} type="button">Open coin ledger <ArrowRight size={14} /></button>
        </article>
        <article>
          <h3><BellRing size={15} /> Pros and cons</h3>
          <p><b>Pros:</b> {asArray(candidate?.calculatedGuess?.whyGuessCouldBeRight).slice(0, 2).join(" / ") || "No positive explanation returned."}</p>
          <p><b>Cons:</b> {topKillRows(candidate).slice(0, 3).join(" / ") || "No caution rows returned."}</p>
          <p><b>Missing:</b> {asArray(candidate?.asymmetryProof?.missing).slice(0, 3).join(" / ") || "No missing proof row returned."}</p>
        </article>
      </div>
      <div className="peer-strip" aria-label="Broad ranked context">
        {peerRows.map((row) => (
          <span key={row.symbol} title={attackTooltip(row)}>
            {row.symbol} <b>{row.calculatedGuess?.rankScore ?? row.finalScore}</b> <small>{priceMove(row, ["priceChange24h", "priceChange24hPct", "change24h"])}</small>
          </span>
        ))}
      </div>
    </section>
  );
}

function AttackDeskPage({ model, selected, onSelect, setActiveLayer, setActiveTab, onRefreshOracle, oracleRefreshState = {} }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("attack");
  const selectedCandidate = selected?.symbol ? selected : model.candidates[0];
  const candidates = useMemo(() => {
    const needle = query.trim().toUpperCase();
    return model.candidates.filter((candidate) => {
      const haystack = `${candidate.symbol} ${candidate.name} ${candidate.category} ${candidate.mode}`.toUpperCase();
      const matchesQuery = !needle || haystack.includes(needle);
      const matchesFilter = filter === "all"
        || (filter === "attack" && isAttackCandidate(candidate))
        || (filter === "scout" && /SCOUT|RESEARCH/i.test(`${candidate.mode} ${candidate.aggression?.tier || ""}`))
        || (filter === "blocked" && !candidate.gate?.tradeAllowed);
      return matchesQuery && matchesFilter;
    }).slice(0, 36);
  }, [model.candidates, query, filter]);

  const synthesis = asArray(model.synthesisBoard).slice(0, 8);
  const attackCount = model.candidates.filter(isAttackCandidate).length;
  const blockedCount = model.candidates.filter((candidate) => !candidate.gate?.tradeAllowed).length;
  const oracleFreshness = model.oracleFreshness || oracleFreshnessState(model.oracleSecondary);

  return (
    <div className="attack-desk">
      {oracleFreshness.warning && (
        <section className={`freshness-banner ${oracleFreshness.state}`} title={`Cadence window ${age(oracleFreshness.staleAfterSeconds)}. ${oracleFreshness.detail}`}>
          <AlertTriangle size={17} />
          <div>
            <span>Oracle proof cadence</span>
            <p>{oracleFreshness.warning}</p>
            {oracleRefreshState.error && <small>{oracleRefreshState.error}</small>}
            {oracleRefreshState.result && <small>{oracleRefreshState.result.source?.classification || oracleRefreshState.result.action}</small>}
          </div>
          <button className="oracle-refresh-button" onClick={onRefreshOracle} disabled={oracleRefreshState.loading} type="button" title="Run the bounded Oracle export, merge it into cache, then re-read strategy data from cache.">
            <RefreshCw size={14} className={oracleRefreshState.loading ? "spin" : ""} />
            {oracleRefreshState.loading ? "refreshing" : "refresh oracle"}
          </button>
          <b>{oracleFreshness.detail}</b>
        </section>
      )}

      <section className="attack-command">
        <div>
          <div className="kicker">Alpha terminal</div>
          <h1>Candidate-first attack board</h1>
          <p>Start here: plain English first, definitions second, score table third. Every row is clickable for the full coin, strategy, signal, pros, cons, and missing-proof context.</p>
        </div>
        <div className="attack-command-actions">
          <label className="terminal-search" title="Filter by symbol, name, category, or posture.">
            <Search size={15} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="search candidate" />
          </label>
          <button onClick={() => { setActiveLayer("math"); setActiveTab("intake"); }} type="button" title="Open the cache-field intake matrix behind each strategy.">intake matrix</button>
          <button onClick={() => { setActiveLayer("research"); setActiveTab("proof-queue"); }} type="button" title="Open the exact proof tasks needed to escalate starter candidates.">proof queue</button>
          <button onClick={() => { setActiveLayer("math"); setActiveTab("production-proof"); }} type="button" title="Open the production proof gate so we do not confuse event proof with future hit-rate proof.">proof gate</button>
        </div>
      </section>

      <PlainEnglishAttackBrief model={model} candidate={selectedCandidate} setActiveLayer={setActiveLayer} setActiveTab={setActiveTab} />
      <ContextFirstDecisionLayer model={model} candidate={selectedCandidate} setActiveLayer={setActiveLayer} setActiveTab={setActiveTab} />

      <section className="attack-pipeline" aria-label="Candidate pipeline">
        {[
          ["attack", "Attack", attackCount, "calculated attack or firing posture"],
          ["scout", "Scout", model.candidates.filter((candidate) => /SCOUT|RESEARCH/i.test(`${candidate.mode} ${candidate.aggression?.tier || ""}`)).length, "early names capped by missing proof"],
          ["blocked", "Blocked", blockedCount, "dumb-loss or missing-proof caps"],
          ["all", "All", model.candidates.length, "full ranked cache universe"],
        ].map(([key, label, count, title]) => (
          <button key={key} className={`attack-stage ${filter === key ? "on" : ""}`} onClick={() => setFilter(key)} type="button" title={title}>
            <span>{label}</span>
            <b>{count}</b>
            <small>{title}</small>
          </button>
        ))}
      </section>

      <div className="attack-layout">
        <section className="attack-table" aria-label="Ranked candidates">
          <div className="attack-table-head">
            <span>candidate</span>
            <span>calculated guess</span>
            <span>combination</span>
            <span>proof / posture</span>
          </div>
          {candidates.map((candidate, index) => {
            const capLabel = capReasonLabel(candidate);
            const postureLabel = capPostureLabel(candidate);
            const postureClass = capPostureClass(candidate);
            const capText = [postureLabel, capLabel].filter(Boolean).join(" | ");
            return (
              <button
                key={`${candidate.symbol}-${index}`}
                className={`attack-row ${selectedCandidate?.symbol === candidate.symbol ? "selected" : ""}`}
                onClick={() => onSelect(candidate, "attack-desk")}
                type="button"
                title={attackTooltip(candidate)}
              >
                <span className="attack-rank">{String(index + 1).padStart(2, "0")}</span>
                <span className="attack-name">
                  <b>{candidate.symbol}</b>
                  <small>{candidate.name} / {candidate.category}</small>
                </span>
                <span className={`attack-score ${scoreClass(candidate.calculatedGuess?.rankScore ?? candidate.finalScore)}`}>
                  {candidate.calculatedGuess?.rankScore ?? candidate.finalScore}
                  <small>{candidate.calculatedGuess?.grade || candidate.calculatedGuess?.decision || "not evaluated"}</small>
                </span>
                <span className="attack-combo" title={`Top synthesis: ${candidate.combinationEdge?.topLabel || "none"}. Edge score ${candidate.combinationEdge?.score ?? "-"}.`}>
                  <b>{candidate.combinationEdge?.score ?? "-"}</b>
                  <small>{candidate.combinationEdge?.topLabel || candidate.combinationEdge?.verdict || "no synthesis"}</small>
                </span>
                <span className="attack-proof" title={`Proof: ${candidate.asymmetryProof?.verdict || "not evaluated"}. Gate: ${candidate.gate?.mode || candidate.mode}. ${postureLabel ? `Posture: ${postureLabel}.` : ""} ${capLabel || ""}`}>
                  <b>{candidate.asymmetryProof?.proofScore ?? "-"}</b>
                  <small>{candidate.aggression?.tier || candidate.mode}</small>
                  {capText && <small className={`attack-cap ${postureClass}`}>{capText}</small>}
                </span>
              </button>
            );
          })}
        </section>
      </div>

      <section className="synthesis-strip">
        <div className="strip-head">
          <div>
            <div className="kicker">Combination signals</div>
            <h2>Named synthesis lanes</h2>
          </div>
          <button onClick={() => { setActiveLayer("research"); setActiveTab("combinations"); }} type="button">open all</button>
        </div>
        <div className="synthesis-mini-grid">
          {synthesis.map((signal) => (
            <button key={signal.key} className="synthesis-mini" onClick={() => setActiveTab("combinations")} type="button" title={asArray(signal.kills).join(" / ") || signal.edge || signal.purpose}>
              <span>{signal.label}</span>
              <b>{signal.top?.symbol || "-"}</b>
              <small>{signal.activeCount ?? 0} active / avg {signal.average ?? "-"}</small>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function CandidateCard({ candidate, selected, onSelect, rank = null }) {
  const topStrategies = candidate.strategies.slice(0, 3);
  const blockers = candidate.gate?.blockers || [];
  const warnings = candidate.gate?.warnings || [];
  const missing = candidate.gate?.missing || [];
  const proof = candidate.asymmetryProof || {};
  return (
    <article className={`candidate-card ${selected ? "selected" : ""}`} title={attackTooltip(candidate)}>
      <button className="candidate-head" onClick={() => onSelect(candidate, "candidate-card")} type="button" title="Open the full dossier for this candidate.">
        <div>
          {rank != null && <span className="candidate-rank">{String(rank).padStart(2, "0")}</span>}
          <span className="coin-symbol">{candidate.symbol}</span>
          <span className="coin-name">{candidate.name}</span>
        </div>
        <span className={`score ${scoreClass(candidate.finalScore)}`} title={`Raw strategy score: ${candidate.finalScore}`}>{candidate.finalScore}</span>
      </button>
      <p className="thesis">{candidate.thesis}</p>
      <PriceWindowStrip candidate={candidate} />
      <div className="inspect-layer-strip" aria-label={`${candidate.symbol} click to inspect layers`}>
        {inspectLayerRows(candidate).map(([label, text]) => (
          <button key={label} onClick={() => onSelect(candidate, `inspect-${label}`)} type="button" title={text}>
            <small>{label}</small>
            <span>{shortText(text, 86)}</span>
          </button>
        ))}
      </div>
      <div className="evidence-grid">
        <EvidenceColumn title="Top evidence" items={topStrategies.flatMap((strategy) => strategy.evidence).slice(0, 4)} empty="No evidence rows returned." />
        <EvidenceColumn title="What kills it" items={topStrategies.flatMap((strategy) => strategy.kills).slice(0, 4)} empty="No kill conditions returned." />
      </div>
      <div className="strategy-pills">
        {topStrategies.map((strategy) => (
          <span key={strategy.key} className="strategy-pill" title={`${strategy.label}: ${strategy.purpose || "strategy lane"} / kills: ${strategy.kills?.join(" / ") || "none returned"}`}>
            {strategy.label} <b>{strategy.score}</b>
          </span>
        ))}
      </div>
      <div className="proof-line" title="Calculated guess blends synthesis, payoff skew, proof quality, and uncertainty.">
        <span>calculated guess</span>
        <b>{candidate.calculatedGuess?.rankScore ?? "-"}</b>
        <small>{candidate.calculatedGuess?.grade || candidate.calculatedGuess?.decision || "not evaluated"}</small>
      </div>
      <div className="proof-line" title="Combination edge requires named multi-family synthesis, not one feed firing alone.">
        <span>combination edge</span>
        <b>{candidate.combinationEdge?.score ?? "-"}</b>
        <small>{candidate.combinationEdge?.topLabel || candidate.combinationEdge?.verdict || "no synthesis signal"}</small>
      </div>
      <div className="proof-line" title="Asymmetry proof is separate from score; missing proof can cap posture even if the opportunity is large.">
        <span>asymmetry proof</span>
        <b>{proof.proofScore ?? "-"}</b>
        <small>{proof.verdict || "not evaluated"}</small>
      </div>
      <div className="proof-line" title="Attack posture controls aggression and sizing cap.">
        <span>attack posture</span>
        <b>{candidate.aggression?.score ?? "-"}</b>
        <small>{candidate.aggression?.tier || candidate.mode}</small>
      </div>
      {(fullCapReasons(candidate).length > 0 || capPostureLabel(candidate)) && (
        <div className="proof-line cap-proof-line" title="These are the exact reasons the scorer refuses to size this higher right now.">
          <span>why capped</span>
          <b>{capPostureLabel(candidate) || fullCapReasons(candidate).length}</b>
          <small>{[capPostureLabel(candidate), ...fullCapReasons(candidate)].filter(Boolean).join(" / ")}</small>
        </div>
      )}
      <div className="proof-line" title="Opportunity cost keeps promising names visible even when missing proof caps the attack size.">
        <span>opportunity cost</span>
        <b>{candidate.aggression?.opportunityCostScore ?? "-"}</b>
        <small>{candidate.aggression?.opportunityCostMode || "proof gated"}</small>
      </div>
      <GateSummary blockers={blockers} warnings={warnings} missing={missing} mode={candidate.mode} />
    </article>
  );
}

function ExecutionPage({ model, onSelect, setActiveLayer, setActiveTab }) {
  const report = model.executionManagement || {};
  const notifications = asArray(report.notificationQueue);
  const queue = asArray(report.executionQueue);
  const summary = report.summary || {};
  return (
    <div className="execution-page">
      <section className="execution-command">
        <div>
          <div className="kicker">Execution and notifications</div>
          <h2>Manual management layer before any trade</h2>
          <p>This page is the operator queue: urgent proof-chase names, dumb-loss blocks, and manual attack reviews. tradeExecutionEnabled is {report.tradeExecutionEnabled ? "true" : "false"}; this layer does not place trades.</p>
        </div>
        <div className="candidate-band-metrics">
          <div><span>notifications</span><b>{summary.notifications ?? notifications.length}</b></div>
          <div><span>proof chase</span><b>{summary.proofChase ?? 0}</b></div>
          <div><span>blocked</span><b>{summary.blocked ?? 0}</b></div>
        </div>
      </section>

      <section className="execution-grid">
        <div>
          <div className="strip-head">
            <div>
              <div className="kicker">Notification queue</div>
              <h2>What needs attention first</h2>
            </div>
          </div>
          <div className="execution-list">
            {notifications.length ? notifications.slice(0, 10).map((row) => (
              <button key={`${row.symbol}-${row.action}`} className={`execution-row ${row.lane}`} onClick={() => {
                const candidate = model.candidates.find((item) => item.symbol === row.symbol);
                if (candidate) onSelect(candidate, "execution");
              }} type="button" title={asArray(row.preTradeChecks).join(" / ") || row.plainEnglish}>
                <span>{row.severity}</span>
                <b>{row.symbol}</b>
                <small>{row.notificationText}</small>
              </button>
            )) : <p className="muted">No urgent notification rows.</p>}
          </div>
        </div>

        <div>
          <div className="strip-head">
            <div>
              <div className="kicker">Manual management queue</div>
              <h2>Action, context, and pre-trade checks</h2>
            </div>
          </div>
          <div className="execution-list">
            {queue.slice(0, 14).map((row) => (
              <article key={`${row.symbol}-${row.rank}`} className={`execution-card ${row.lane}`}>
                <div className="execution-card-head">
                  <span>{row.rank}</span>
                  <b>{row.symbol}</b>
                  <small>{row.action}</small>
                </div>
                <p>{row.plainEnglish}</p>
                <div className="execution-context">
                  <span>score {row.score}</span>
                  <span>strategic why {row.strategicWhyScore}</span>
                  <span>risk unit {row.riskUnit}</span>
                  <span>{row.timeFrame}</span>
                </div>
                <DossierList title="Pre-trade checks" items={asArray(row.preTradeChecks).slice(0, 4)} empty="No pre-trade checks returned." />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="context-decision-layer">
        <div className="context-layer-head">
          <div>
            <div className="kicker">Data intake readiness</div>
            <h2>More data can enter only through typed cache evidence</h2>
          </div>
          <span>no loose API expansion</span>
        </div>
        <div className="context-layer-grid">
          {asArray(report.dataIntakeReadiness?.lanes).map((lane) => (
            <article key={lane.key}>
              <h3><Database size={15} /> {lane.label}</h3>
              <p><b>Status:</b> {lane.status} / {lane.classification}</p>
              <p><b>Role:</b> {lane.role}</p>
              <p><b>Cadence need:</b> {lane.cadenceNeed}</p>
            </article>
          ))}
        </div>
        <div className="plain-brief-actions">
          <button onClick={() => { setActiveLayer("data"); setActiveTab("runtime"); }} type="button">Runtime truth</button>
          <button onClick={() => { setActiveLayer("math"); setActiveTab("intake"); }} type="button">Strategy intake</button>
          <button onClick={() => { setActiveLayer("research"); setActiveTab("proof-queue"); }} type="button">Proof queue</button>
        </div>
      </section>
    </div>
  );
}

function EvidenceColumn({ title, items, empty }) {
  return (
    <div className="evidence-column">
      <span>{title}</span>
      {items.length ? items.map((item, index) => <p key={`${index}-${item}`}>{item}</p>) : <p className="muted">{empty}</p>}
    </div>
  );
}

function GateSummary({ blockers, warnings, missing, mode }) {
  const rows = [
    ...blockers.map((text) => ({ text, tone: "bad" })),
    ...missing.map((text) => ({ text, tone: "warn" })),
    ...warnings.map((text) => ({ text, tone: "warn" })),
  ];
  return (
    <div className="gate-summary">
      <span className={`mode-chip ${rows.length ? "bad" : "ok"}`}>{mode}</span>
      {rows.length ? rows.slice(0, 3).map((row, index) => (
        <span key={`${row.tone}-${index}-${row.text}`} className={`gate-chip ${row.tone}`}>{row.text}</span>
      )) : <span className="gate-chip ok">gates passed</span>}
    </div>
  );
}

function CandidatesPage({ model, selected, onSelect }) {
  const top = model.candidates[0];
  const attackable = model.candidates.filter(isAttackCandidate);
  const capped = model.candidates.filter((candidate) => fullCapReasons(candidate).length || capPostureLabel(candidate));
  return (
    <div className="candidate-page">
      <section className="candidate-dossier-band">
        <div>
          <div className="kicker">Candidate dossier</div>
          <h2>{top?.symbol || "No candidate"} leads the ranked cache</h2>
          <p>{top ? `${shortText(top.thesis, 210)} Price windows: 24h ${priceText(top, "24h")}, 7d ${priceText(top, "7d")}, 30d ${priceText(top, "30d")}.` : "No candidate rows were returned from cache or fallback data."}</p>
        </div>
        <div className="candidate-band-metrics">
          <div><span>attackable</span><b>{attackable.length}</b></div>
          <div><span>capped</span><b>{capped.length}</b></div>
          <div><span>visible</span><b>{model.candidates.length}</b></div>
        </div>
      </section>
      <div className="candidate-ledger">
        {model.candidates.map((candidate, index) => (
          <CandidateCard
            key={candidate.symbol}
            candidate={candidate}
            selected={selected?.symbol === candidate.symbol}
            onSelect={onSelect}
            rank={index + 1}
          />
        ))}
      </div>
    </div>
  );
}

function ChainBoardPage({ model, onSelectChain }) {
  const chains = asArray(model.chainBoard?.chains);
  return (
    <div className="chain-page">
      <section className="policy-block">
        <Gauge size={22} />
        <div>
          <h2>Attack where the chain gives us room</h2>
          <p>Chain tiers combine DEX volume, new-pair flow, launchpad/migration evidence, source health, and protection coverage.</p>
        </div>
      </section>
      <div className="chain-grid">
        {chains.map((chain) => (
          <article key={chain.chainId} className={`chain-card ${String(chain.tier || "").toLowerCase()}`}>
            <button className="chain-head" onClick={() => onSelectChain(chain)} type="button">
              <div>
                <div className="kicker">{chain.family}</div>
                <h3>{chain.label}</h3>
              </div>
              <span className={`mode-chip ${chain.tier === "ATTACK" ? "ok" : chain.tier === "RESEARCH_ONLY" ? "bad" : ""}`}>{chain.tier}</span>
            </button>
            <div className="chain-metrics">
              <div><span>Score</span><b>{chain.score}</b></div>
              <div><span>24h DEX</span><b>{money(chain.volume24hUsd)}</b></div>
              <div><span>Protection</span><b>{chain.protectionCoverage}</b></div>
              <div><span>Candidates</span><b>{chain.candidateCount}</b></div>
            </div>
            <DossierList title="Why this tier" items={asArray(chain.reasons).slice(0, 3)} empty="No chain reasons returned." />
            <DossierList title="Caps" items={asArray(chain.caps).slice(0, 3)} empty="No active caps." />
            <div className="mini-ranking">
              {asArray(chain.leadingCandidates).slice(0, 3).map((row) => (
                <div key={`${chain.chainId}-${row.symbol}`}>
                  <span>{row.symbol}</span>
                  <b>{row.score}</b>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function CoveragePage({ model }) {
  const coverage = model.asymmetryCoverage || {};
  const families = asArray(coverage.families);
  const gaps = asArray(coverage.highImpactGaps);
  return (
    <div className="chain-board">
      <section className="policy-block">
        <Brain size={22} />
        <div>
          <h3>Information asymmetry coverage</h3>
          <p>{coverage.verdict || "not evaluated"} / score {coverage.score ?? "-"}. This board separates active edge from partial proof and blocked source families.</p>
        </div>
      </section>
      <div className="chain-metrics">
        <div><span>Active</span><b>{coverage.summary?.active ?? 0}</b></div>
        <div><span>Partial</span><b>{coverage.summary?.partial ?? 0}</b></div>
        <div><span>Blocked</span><b>{coverage.summary?.blocked ?? 0}</b></div>
        <div><span>High-impact gaps</span><b>{coverage.summary?.highImpactGapCount ?? gaps.length}</b></div>
      </div>
      <div className="chain-grid">
        {families.map((family) => (
          <article key={family.key} className="chain-card">
            <div className="chain-head">
              <span>{family.label}</span>
              <span className={`mode-chip ${family.status === "ACTIVE" ? "ok" : family.status === "GAP" ? "bad" : ""}`}>{family.status}</span>
            </div>
            <div className="chain-metrics">
              <div><span>Score</span><b>{family.score}</b></div>
              <div><span>Active sources</span><b>{family.activeSourceCount}/{family.requiredActiveSources}</b></div>
              <div><span>Priority</span><b>{family.priority}</b></div>
            </div>
            <DossierList title="Why it matters" items={[family.whyItMatters]} />
            <DossierList title="Signal anchors" items={asArray(family.signalAnchors)} />
            <DossierList title="Active proof" items={asArray(family.activeSources).map((source) => `${source.label} ${source.rowCount ? `(${source.rowCount})` : ""}`)} empty="No active proof source." />
            <DossierList title="Blocked or missing" items={[
              ...asArray(family.blockedSources).map((source) => `${source.label}: ${source.classification || source.status}`),
              ...asArray(family.candidateSources).map((source) => `${source.label}: candidate`),
              ...asArray(family.missingSources).map((source) => `${source}: missing`),
            ]} empty="No blocked proof listed." />
          </article>
        ))}
      </div>
    </div>
  );
}

function CombinationPage({ model, onSelectCombo }) {
  const synthesis = asArray(model.synthesisBoard);
  return (
    <div className="combo-page">
      <section className="policy-block">
        <Layers size={22} />
        <div>
          <h2>Synthesis signals are the edge layer</h2>
          <p>Individual feeds can be noisy. A candidate only earns a named synthesis signal when multiple weak inputs line up into one coherent thesis with contradictions and kill conditions.</p>
        </div>
      </section>
      <div className="combo-grid">
      {synthesis.map((combo) => (
        <article key={combo.key} className="combo-card synthesis">
          <div className="combo-head">
            <div>
              <div className="kicker">synthesis signal</div>
              <h3>{combo.label}</h3>
            </div>
            <span className={`score ${scoreClass(combo.top?.score || combo.average)}`}>{combo.top?.score || combo.average}</span>
          </div>
          <p>{combo.purpose}</p>
          <div className="chain-metrics">
            <div><span>Active</span><b>{combo.activeCount}</b></div>
            <div><span>Average</span><b>{combo.average}</b></div>
            <div><span>Top</span><b>{combo.top?.symbol || "-"}</b></div>
          </div>
          <div className="mini-ranking">
            {combo.rows.slice(0, 4).map((row) => (
              <div key={`${combo.key}-${row.symbol}`}>
                <span>{row.symbol} / {row.verdict}</span>
                <b>{row.score}</b>
              </div>
            ))}
          </div>
          <button className="text-button" onClick={() => onSelectCombo(combo)} type="button">
            Inspect synthesis <ArrowRight size={14} />
          </button>
        </article>
      ))}
      </div>
      <div className="combo-grid legacy-combos">
      {model.combinationStacks.map((combo) => (
        <article key={combo.key} className="combo-card">
          <div className="combo-head">
            <div>
              <div className="kicker">combination signal</div>
              <h3>{combo.label}</h3>
            </div>
            <button className="icon-button" onClick={() => onSelectCombo(combo)} type="button" title="Inspect combination">
              <Eye size={17} />
            </button>
          </div>
          <p>{combo.edge}</p>
          <div className="formula-row">
            {combo.formula.map((item) => <span key={item}>{item}</span>)}
          </div>
          <div className="mini-ranking">
            {combo.rows.slice(0, 4).map((row) => (
              <div key={`${combo.key}-${row.symbol}`}>
                <span>{row.symbol}</span>
                <b>{row.score}</b>
              </div>
            ))}
          </div>
        </article>
      ))}
      </div>
    </div>
  );
}

function StrategiesPage({ model, onInspect }) {
  const strongest = [...model.strategyConvergence].sort((left, right) => numberOr(right.average) - numberOr(left.average))[0];
  const firingTotal = model.strategyConvergence.reduce((sum, strategy) => sum + numberOr(strategy.count), 0);
  const bySymbol = new Map(model.candidates.map((candidate) => [candidate.symbol, candidate]));
  return (
    <div className="strategy-page">
      <section className="strategy-command">
        <div>
          <div className="kicker">Strategy control</div>
          <h2>{strongest?.label || "No strategy"} is the strongest current lane</h2>
          <p>Each lane shows the cached candidates firing inside it, its average pressure, and the kill logic that should stop the operator from over-reading one hot score.</p>
        </div>
        <div className="candidate-band-metrics">
          <div><span>lanes</span><b>{model.strategyConvergence.length}</b></div>
          <div><span>firing rows</span><b>{firingTotal}</b></div>
          <div><span>top avg</span><b>{strongest?.average ?? "-"}</b></div>
        </div>
      </section>
      <div className="strategy-matrix">
        {model.strategyConvergence.map((strategy) => (
          <article key={strategy.key} className="strategy-card">
            <div className="strategy-head">
              <div>
                <div className="kicker">{strategy.horizon || "mixed horizon"}</div>
                <h3>{strategy.label}</h3>
              </div>
              <span className={`score ${scoreClass(strategy.average)}`}>{strategy.average}</span>
            </div>
            <p>{strategy.purpose}</p>
            <div className="bars" aria-hidden="true">
              {strategy.firing.slice(0, 12).map((row) => <span key={row.symbol} style={{ height: `${Math.max(row.score, 4)}%` }} />)}
            </div>
            <div className="mini-ranking">
              {strategy.firing.slice(0, 4).map((row) => (
                <div key={`${strategy.key}-${row.symbol}`} title={coinContextRows(bySymbol.get(row.symbol)).join(" / ")}>
                  <span>{row.symbol}</span>
                  <b>{row.score}</b>
                  <small>{priceMove(bySymbol.get(row.symbol), ["priceChange24h", "priceChange24hPct", "change24h"])} 24h</small>
                </div>
              ))}
            </div>
            <DossierList title="What this strategy is" items={[
              strategy.purpose || "No definition returned.",
              `position in stack: ${strategy.key}`,
              `horizon: ${strategy.horizon || "mixed"}`,
            ]} />
            <DossierList title="Pros from current hits" items={strategy.firing.slice(0, 3).map((row) => {
              const coin = bySymbol.get(row.symbol);
              const matched = asArray(coin?.strategies).find((item) => item.key === strategy.key);
              return `${row.symbol} score ${row.score}: ${asArray(matched?.evidence).slice(0, 2).join(" / ") || "evidence not returned"}`;
            })} empty="No current hits." />
            <DossierList title="Cons and misses" items={[
              ...asArray(strategy.kills).slice(0, 4),
              ...strategy.firing.slice(0, 2).flatMap((row) => topKillRows(bySymbol.get(row.symbol)).slice(0, 2).map((item) => `${row.symbol}: ${item}`)),
            ].slice(0, 6)} empty="No cons returned." />
            <button className="text-button" onClick={() => onInspect(strategy)} type="button">
              Inspect lane <ArrowRight size={14} />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

function ProofQueuePage({ model, onSelect, onRunProofProbes, proofProbeState }) {
  const report = model.proofQueue || {};
  const receiptReport = model.proofReceipts || {};
  const proofReceipts = asArray(receiptReport.receipts);
  const chaseNow = asArray(report.lanes?.chaseNow);
  const watchOnly = asArray(report.lanes?.watchOnly);
  const doNotChase = asArray(report.lanes?.doNotChase);
  const fallbackRows = asArray(report.queue);
  const rows = chaseNow.length || watchOnly.length ? [...chaseNow, ...watchOnly] : fallbackRows;
  const sourceDemand = asArray(report.summary?.sourceDemand);
  const collectionPlan = asArray(report.collectionPlan);
  const latestProbeText = (source) => {
    if (!source?.latestProbeStatus) return null;
    const parts = [
      source.latestProbeStatus,
      source.latestProbeClassification,
      source.latestProbeAt,
    ].filter(Boolean);
    const prefix = parts.join(" / ");
    return source.latestProbeMessage ? `${prefix}: ${source.latestProbeMessage}` : prefix;
  };
  const latestReceiptForSymbol = (symbol) => proofReceipts.find((receipt) => (
    asArray(receipt.requestedSymbols).some((item) => String(item.symbol || "").toUpperCase() === String(symbol || "").toUpperCase())
  ));
  const receiptLines = (receipt) => receipt ? [
    `source: ${receipt.sourceId}`,
    `decision: ${receipt.decision || receipt.status}`,
    `classification: ${receipt.classification}`,
    `executed: ${receipt.executed ? "yes" : "no"} / preserved: ${receipt.preserved ? "yes" : "no"}`,
    `cache: ${receipt.cacheMutation || "none"}`,
    receipt.message,
  ].filter(Boolean) : [];
  const renderProofCard = (item) => {
    const latestReceipt = latestReceiptForSymbol(item.symbol);
    return (
    <article key={item.symbol} className={`source-card fault ${item.actionLane === "GO_GET_PROOF_NOW" ? "chaseNow" : "watchOnly"}`}>
      <div className="source-head">
        <div>
          <div className="kicker">{item.currentMode} / {item.currentDecision} / priority {item.priorityScore}</div>
          <h3>{item.symbol} proof work</h3>
        </div>
        <FileWarning size={18} />
      </div>
      <p>{item.name} is capped at starter size until proof clears. Next action: {item.nextAction}.</p>
      <dl className="source-meta">
        <div><dt>Rank</dt><dd>{item.currentRankScore}</dd></div>
        <div><dt>Confidence</dt><dd>{item.confidenceScore ?? "-"}</dd></div>
          <div><dt>Proof budget</dt><dd>{item.proofBudgetTier || "-"}</dd></div>
          <div><dt>Cap posture</dt><dd>{item.capPosture?.label || item.capPosture?.key || "-"}</dd></div>
          <div><dt>Combination</dt><dd>{item.combination?.label || item.combination?.key || "-"}</dd></div>
          <div><dt>Identity</dt><dd>{item.identity?.status || item.chain || "unknown"}</dd></div>
          <div><dt>Token</dt><dd>{shortAddress(item.identity?.tokenAddress)}</dd></div>
        </dl>
        <DossierList title="Proof budget" items={[
          `score: ${item.proofBudgetScore ?? "-"}`,
          `spendable: ${item.proofBudgetSpendable ? "yes" : "no"}`,
          ...asArray(item.proofBudgetReasons),
        ]} empty="No proof-budget decision returned." />
        <DossierList title="Promote by" items={asArray(item.proofBudgetNextSteps)} empty="No promotion requirement returned." />
        <DossierList title="Identity evidence" items={asArray(item.identity?.evidence)} empty="No chain/address evidence yet." />
        <DossierList title="Why capped" items={[item.capPosture?.label || item.capPosture?.key, ...asArray(item.capReasons)].filter(Boolean)} empty="No cap reason returned." />
      <DossierList title="Latest proof receipt" items={receiptLines(latestReceipt)} empty="No proof-spend receipt has touched this candidate yet." />
      <DossierList title="Missing proof" items={asArray(item.missingProof)} />
      <DossierList title="Warnings" items={asArray(item.warnings)} empty="No warnings." />
      <div className="proof-task-list">
        {asArray(item.tasks).map((task) => (
          <div key={`${item.symbol}-${task.key}`} className="proof-task">
            <div>
              <span>{task.label}</span>
              <p>{task.reason}</p>
            </div>
            <div className="edge-tags">
              {asArray(task.sources).map((source) => (
                <span key={`${item.symbol}-${task.key}-${source.id}`} title={`${source.label}: ${source.classification || source.status}`}>
                  {source.id}: {source.classification || source.status}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button className="text-button" onClick={() => onSelect?.(model.candidates.find((candidate) => candidate.symbol === item.symbol), "proof-queue")} type="button">
        Open dossier <ArrowRight size={14} />
      </button>
    </article>
    );
  };
  return (
    <div className="proof-queue-page">
      <section className="proof-command">
        <ShieldCheck size={22} />
        <div>
          <h2>Escalation proof queue</h2>
          <p>Starter candidates stay capped until these exact proof gaps are filled. This queue reads the cache-ranked board and source states; it does not collect source evidence itself.</p>
          <button className="text-button" onClick={onRunProofProbes} disabled={proofProbeState?.loading} type="button" title="Run the top bounded proof probes from the collection plan. Keyed sources are classified unless explicitly allowed.">
            {proofProbeState?.loading ? "running probes" : "run top proof probes"} <RefreshCw size={14} />
          </button>
          {proofProbeState?.result && (
            <small className="action-note">last probe: {proofProbeState.result.summary?.executed ?? 0} executed / {proofProbeState.result.summary?.failed ?? 0} failed / {proofProbeState.result.summary?.preserved ?? 0} preserved</small>
          )}
          {proofProbeState?.error && <small className="action-note fault">{proofProbeState.error}</small>}
        </div>
      </section>
      <div className="proof-scoreboard">
        <span>queued <b>{report.queueCount ?? rows.length}</b></span>
        <span>chase now <b>{report.summary?.chaseNowCount ?? chaseNow.length}</b></span>
        <span>watch only <b>{report.summary?.watchOnlyCount ?? watchOnly.length}</b></span>
        <span>do not chase <b>{report.summary?.doNotChaseCount ?? doNotChase.length}</b></span>
        <span>collection plan <b>{collectionPlan.length}</b></span>
        <span>proof receipts <b>{receiptReport.receiptCount ?? proofReceipts.length}</b></span>
        <span>starter/scout <b>{report.starterCandidateCount ?? "-"}</b></span>
        <span>cache-only <b>{report.cacheOnly ? "yes" : "no"}</b></span>
        <span>escalation blocked <b>{report.summary?.escalationBlocked ?? rows.length}</b></span>
      </div>
      {proofReceipts.length > 0 && (
        <section className="proof-lane receipts">
          <div className="strip-head">
            <div>
              <div className="kicker">PROOF_SPEND_LEDGER</div>
              <h3>Proof spend receipts</h3>
            </div>
          </div>
          <div className="source-grid compact">
            {proofReceipts.slice(0, 8).map((receipt) => (
              <article key={receipt.receiptId || `${receipt.generatedAt}-${receipt.sourceId}`} className={`source-card ${receipt.decision === "cache_updated" ? "chaseNow" : receipt.preserved ? "fault" : ""}`}>
                <div className="source-head">
                  <div>
                    <div className="kicker">{receipt.runLane || "PROOF"} / {receipt.decision || receipt.status}</div>
                    <h3>{receipt.sourceLabel || receipt.sourceId}</h3>
                  </div>
                  <FileWarning size={18} />
                </div>
                <dl className="source-meta">
                  <div><dt>Status</dt><dd>{receipt.status} / {receipt.classification}</dd></div>
                  <div><dt>Executed</dt><dd>{receipt.executed ? "yes" : "no"}</dd></div>
                  <div><dt>Preserved</dt><dd>{receipt.preserved ? "yes" : "no"}</dd></div>
                  <div><dt>Rows</dt><dd>{receipt.rowCount ?? "-"}</dd></div>
                  <div><dt>Cache</dt><dd>{receipt.cacheMutation || "none"}</dd></div>
                </dl>
                <DossierList title="Requested symbols" items={asArray(receipt.requestedSymbols).map((item) => `${item.symbol} / ${item.lane}`)} empty="No symbol mapping in receipt." />
                <DossierList title="Tasks" items={asArray(receipt.taskKeys)} empty="No tasks mapped." />
                <DossierList title="Message" items={[receipt.message].filter(Boolean)} empty="No message." />
              </article>
            ))}
          </div>
        </section>
      )}
      {collectionPlan.length > 0 && (
        <section className="proof-lane collectionPlan">
          <div className="strip-head">
            <div>
              <div className="kicker">LANE_AWARE_COLLECTION</div>
              <h3>Proof collection plan</h3>
            </div>
          </div>
          <div className="source-grid compact">
            {collectionPlan.slice(0, 8).map((source) => (
              <article key={source.id} className={`source-card ${source.runLane === "GO_GET_PROOF_NOW" ? "chaseNow" : "watchOnly"}`}>
                <div className="source-head">
                  <div>
                    <div className="kicker">{source.runLane} / {source.budgetClass}</div>
                    <h3>{source.label}</h3>
                  </div>
                  <Database size={18} />
                </div>
                <dl className="source-meta">
                  <div><dt>Status</dt><dd>{source.classification || source.status}</dd></div>
                  <div><dt>Priority</dt><dd>{source.collectionPriority}</dd></div>
                  {source.latestProbeStatus && <div><dt>Last probe</dt><dd>{source.latestProbeClassification || source.latestProbeStatus}</dd></div>}
                  <div><dt>Chase</dt><dd>{asArray(source.requestedBy?.chaseNow).join(", ") || "-"}</dd></div>
                  <div><dt>Watch</dt><dd>{asArray(source.requestedBy?.watchOnly).join(", ") || "-"}</dd></div>
                </dl>
                <DossierList title="Tasks" items={asArray(source.taskKeys)} empty="No tasks mapped." />
                <DossierList title="Last probe" items={[latestProbeText(source)].filter(Boolean)} empty="No failed probe since last-good payload." />
              </article>
            ))}
          </div>
        </section>
      )}
      <div className="source-grid compact">
        {sourceDemand.slice(0, 8).map((source) => (
          <article key={source.id} className={`source-card ${source.strategyUsable ? "" : "fault"}`}>
            <div className="source-head">
              <div>
                <div className="kicker">{source.family} / {source.accessClass}</div>
                <h3>{source.label}</h3>
              </div>
              <Database size={18} />
            </div>
            <dl className="source-meta">
              <div><dt>Status</dt><dd>{source.classification || source.status}</dd></div>
              {source.latestProbeStatus && <div><dt>Last probe</dt><dd>{source.latestProbeClassification || source.latestProbeStatus}</dd></div>}
              <div><dt>Requested by</dt><dd>{asArray(source.requestedBy).length}</dd></div>
            </dl>
            <DossierList title="Candidates" items={asArray(source.requestedBy).slice(0, 8)} empty="No queued candidates." />
            <DossierList title="Last probe" items={[latestProbeText(source)].filter(Boolean)} empty="No failed probe since last-good payload." />
            <DossierList title="Source note" items={[source.message || (source.preserved ? "failure state preserved" : "ready when explicitly run")]} />
          </article>
        ))}
      </div>
      {chaseNow.length > 0 && (
        <section className="proof-lane chaseNow">
          <div className="strip-head">
            <div>
              <div className="kicker">GO_GET_PROOF_NOW</div>
              <h3>Chase proof now</h3>
            </div>
          </div>
          <div className="source-grid">{chaseNow.map(renderProofCard)}</div>
        </section>
      )}
      {watchOnly.length > 0 && (
        <section className="proof-lane watchOnly">
          <div className="strip-head">
            <div>
              <div className="kicker">WATCH_PROOF</div>
              <h3>Watch only</h3>
            </div>
          </div>
          <div className="source-grid">{watchOnly.map(renderProofCard)}</div>
        </section>
      )}
      {!chaseNow.length && !watchOnly.length && rows.length > 0 && (
        <div className="source-grid">{rows.map(renderProofCard)}</div>
      )}
      {doNotChase.length > 0 && (
        <section className="proof-lane doNotChase">
          <div className="strip-head">
            <div>
              <div className="kicker">DO_NOT_CHASE</div>
              <h3>Do not chase</h3>
            </div>
          </div>
          <div className="source-grid compact">
            {doNotChase.map((item) => (
              <article key={item.symbol} className="source-card doNotChase">
                <div className="source-head">
                  <div>
                    <div className="kicker">{item.currentMode} / {item.currentDecision || "not actionable"} / priority {item.priorityScore}</div>
                    <h3>{item.symbol}</h3>
                  </div>
                  <FileWarning size={18} />
                </div>
                <p>{item.name} is not a proof-chase target right now.</p>
                <dl className="source-meta">
                  <div><dt>Rank</dt><dd>{item.currentRankScore}</dd></div>
                  <div><dt>Cap posture</dt><dd>{item.capPosture?.label || item.capPosture?.key || "-"}</dd></div>
                  <div><dt>Combination</dt><dd>{item.combination?.label || item.combination?.key || "-"}</dd></div>
                </dl>
                <DossierList title="Why not" items={asArray(item.whyNotChase)} empty="No reason returned." />
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function StrategyIntakePage({ model }) {
  const report = model.strategyIntake || {};
  const rows = asArray(report.rows);
  const missingStrategyCount = asArray(report.missingStrategies).length;
  const unknownSourceCount = asArray(report.unknownSourceIds).length;
  const attackGaps = rows.reduce((sum, row) => sum + asArray(row.missingAttackProof || row.missingProof).length, 0);
  const upgradeGaps = rows.reduce((sum, row) => sum + asArray(row.missingUpgradeProof).length, 0);

  return (
    <div className="sources-page">
      <section className="policy-block">
        <Database size={22} />
        <div>
          <h2>Strategy intake matrix</h2>
          <p>Each lane declares the cache fields, source inputs, and missing-proof caps it depends on. This is the anti-bloat surface: if a lane cannot name its intake, it should not score.</p>
        </div>
      </section>
      <div className="source-family-strip">
        <span>strategies <b>{report.strategyCount ?? rows.length}</b></span>
        <span>cache-only <b>{report.cacheOnly ? "yes" : "no"}</b></span>
        <span>missing maps <b>{missingStrategyCount}</b></span>
        <span>unknown sources <b>{unknownSourceCount}</b></span>
        <span>attack gaps <b>{attackGaps}</b></span>
        <span>upgrade gaps <b>{upgradeGaps}</b></span>
      </div>
      <div className="source-grid">
        {rows.map((row) => {
          const activeSources = asArray(row.sourceInputs).filter((source) => source.usableNow).length;
          const sourceCount = asArray(row.sourceInputs).length;
          const coveredFields = asArray(row.fieldCoverage).filter((field) => field.presentCount > 0).length;
          const fields = asArray(row.cacheFields);
          const attackMissing = asArray(row.missingAttackProof || row.missingProof);
          const upgradeMissing = asArray(row.missingUpgradeProof);
          return (
            <article key={row.strategyKey} className={`source-card ${attackMissing.length ? "fault" : ""}`}>
              <div className="source-head">
                <div>
                  <div className="kicker">{row.horizon || "mixed"} / {activeSources}/{sourceCount} sources active / {row.requiredProofReady ? "attack proof ready" : "attack proof missing"}</div>
                  <h3>{row.label}</h3>
                </div>
                <Layers size={18} />
              </div>
              <p>{row.purpose}</p>
              <dl className="source-meta">
                <div><dt>Cache fields</dt><dd>{coveredFields}/{fields.length} present</dd></div>
                <div><dt>Cache only</dt><dd>{row.cacheOnly ? "yes" : "no"}</dd></div>
                <div><dt>Direction</dt><dd>{row.directional || "long/watch"}</dd></div>
                <div><dt>Attack gaps</dt><dd>{attackMissing.length}</dd></div>
                <div><dt>Upgrade gaps</dt><dd>{upgradeMissing.length}</dd></div>
              </dl>
              <div className="edge-tags">{asArray(row.intakeFamilies).map((family) => <span key={`${row.strategyKey}-${family}`}>{family}</span>)}</div>
              <DossierList title="Fields" items={fields.slice(0, 10)} empty="No fields declared." />
              <DossierList
                title="Sources"
                items={asArray(row.sourceInputs).map((source) => `${source.label}: ${source.usableNow ? "usable" : source.classification || source.status} / ${source.proofRole || "proof"}`)}
                empty="No source inputs declared."
              />
              <DossierList title="Attack-proof gaps" items={attackMissing} empty="No attack-blocking proof gaps." />
              <DossierList title="Optional upgrades" items={upgradeMissing.slice(0, 8)} empty="No optional upgrade gaps." />
              <DossierList title="Missing-proof caps" items={asArray(row.missingProofCaps)} empty="No caps declared." />
            </article>
          );
        })}
      </div>
    </div>
  );
}

function GatesPage({ model }) {
  const gateHits = new Map();
  for (const candidate of model.candidates) {
    for (const blocker of candidate.gate?.blockers || []) gateHits.set(blocker, (gateHits.get(blocker) || 0) + 1);
    for (const missing of candidate.gate?.missing || []) gateHits.set(missing, (gateHits.get(missing) || 0) + 1);
  }
  return (
    <div className="gates-page">
      <section className="policy-block">
        <ShieldCheck size={22} />
        <div>
          <h2>Aggressive after integrity, never before it</h2>
          <p>High alpha scores cannot bypass honeypot, liquidity, holder, FDV, unlock, stale-cache, or source-quorum checks.</p>
        </div>
      </section>
      <div className="gate-table">
        <div className="gate-row head"><span>Gate</span><span>Kind</span><span>Current hits</span></div>
        {model.gates.map((gate) => (
          <div key={gate.key} className="gate-row">
            <span>{gate.label}</span>
            <b>{gate.kind}</b>
            <small>{Array.from(gateHits.entries()).filter(([text]) => text.toLowerCase().includes(gate.key.split("_")[0])).reduce((sum, [, count]) => sum + count, 0)}</small>
          </div>
        ))}
      </div>
      <section className="policy-block small">
        <FileWarning size={20} />
        <div>
          <h3>Signal naming policy</h3>
          <p>Raw signal names are not trusted. Accepted proof is endpoint exists, collector writes cache, normalizer maps typed fields, strategy reads typed fields, and tests cover positive plus blocked cases.</p>
        </div>
      </section>
    </div>
  );
}

function BacktestsPage({ model }) {
  return (
    <div className="test-page">
      <section className="test-summary">
        <Metric icon={FlaskConical} label="Historical events" value={model.backtestSummary.total ?? model.backtests.length} detail="fixture and API runs" />
        <Metric icon={CheckCircle2} label="Passed" value={model.backtestSummary.passed ?? model.backtests.filter((run) => run.passed).length} detail="expected behavior held" tone="ok" />
        <Metric icon={XCircle} label="Failed" value={model.backtestSummary.failed ?? model.backtests.filter((run) => run.passed === false).length} detail="needs investigation" tone={(model.backtestSummary.failed || 0) ? "warn" : "ok"} />
      </section>
      <div className="test-list">
        {model.backtests.map((run) => (
          <article key={run.id || run.label} className={`test-row ${run.passed === false ? "fail" : "pass"}`}>
            <div>
              <span className="test-date">{run.date || "no date"}</span>
              <h3>{run.label || run.id}</h3>
              <p>{run.symbol || run.asset} expected {JSON.stringify(run.expected || {})}</p>
            </div>
            <div className="actual-box">
              <span>{run.passed === false ? "FAIL" : "PASS"}</span>
              <b>{run.actual?.mode || run.mode || "-"}</b>
              <small>{run.actual?.topStrategy || run.topStrategy || "no strategy"}</small>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function pctPoints(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? `${parsed.toFixed(2)}%` : "-";
}

function shortAddress(value) {
  const text = String(value || "");
  if (!text) return "-";
  return text.length > 14 ? `${text.slice(0, 6)}...${text.slice(-4)}` : text;
}

function AlphaProofPage({ model }) {
  const proof = model.alphaProof || {};
  const summary = proof.summary || {};
  const pair = proof.pairedControlAnalysis || {};
  const ablation = proof.combinationAblationAnalysis || {};
  const groups = asArray(pair.groups);
  const ablationSignals = asArray(ablation.signals);
  const results = asArray(proof.results);
  return (
    <div className="test-page">
      <section className="test-summary">
        <Metric icon={FlaskConical} label="Proof grade" value={summary.proofGrade || proof.status || "unknown"} detail={`${summary.pricedEvents ?? 0}/${summary.totalEvents ?? 0} priced`} tone={summary.falseAttacks ? "warn" : "ok"} />
        <Metric icon={Zap} label="Attack hits" value={`${summary.attackHits ?? 0}/${summary.attackEvents ?? 0}`} detail={`median ${pctPoints(summary.medianAttackReturnPct)}`} tone="ok" />
        <Metric icon={ShieldCheck} label="Block hits" value={`${summary.blockHits ?? 0}/${summary.blockEvents ?? 0}`} detail={`median ${pctPoints(summary.medianBlockedLossPct)}`} tone="ok" />
        <Metric icon={Layers} label="Paired controls" value={pair.pairedGroupCount ?? 0} detail={`${pair.totalSeparatorTraits ?? 0} separators`} tone={(pair.pairedGroupCount ?? 0) ? "ok" : "warn"} />
        <Metric icon={Gauge} label="Ablated legs" value={ablation.keepLegCount ?? 0} detail={`${ablation.demoteLegCount ?? 0} demote / ${ablation.supportOnlyLegCount ?? 0} support`} tone={(ablation.keepLegCount ?? 0) ? "ok" : "warn"} />
      </section>
      <section className="policy-block">
        <Brain size={22} />
        <div>
          <h2>Same-surface alpha proof</h2>
          <p>Winners are compared against similar-looking failures. The separator traits below are what the algorithm should prefer, avoid, cap, keep, or demote.</p>
        </div>
      </section>
      <div className="source-grid compact">
        {ablationSignals.slice(0, 4).map((signal) => (
          <article key={signal.signalKey} className="source-card">
            <div className="source-head">
              <div>
                <div className="kicker">{signal.winnerCount} winners / {signal.loserCount} losers</div>
                <h3>{signal.label}</h3>
              </div>
              <Gauge size={18} />
            </div>
            <DossierList title="Keep legs" items={asArray(signal.keepComponents).map((row) => `${row.label}: lift ${(numberOr(row.passLift) * 100).toFixed(0)}%, score +${row.scoreLift ?? 0}`)} empty="No component proved separation yet." />
            <DossierList title="Demote legs" items={asArray(signal.demoteComponents).map((row) => `${row.label}: ${row.verdict.toLowerCase()}`)} empty="No noisy component flagged." />
            <DossierList title="Support-only" items={asArray(signal.supportOnlyComponents).map((row) => `${row.label}: context, not edge`)} empty="No support-only component." />
          </article>
        ))}
      </div>
      <div className="source-grid compact">
        {groups.map((group) => (
          <article key={group.group} className="source-card">
            <div className="source-head">
              <div>
                <div className="kicker">{group.winnerCount} winners / {group.loserCount} losers</div>
                <h3>{group.group}</h3>
              </div>
              <FlaskConical size={18} />
            </div>
            <DossierList title="Prefer" items={asArray(group.attackTraits).map((row) => row.trait || row)} empty="No positive separator yet." />
            <DossierList title="Avoid or cap" items={asArray(group.separatorTraits).map((row) => row.trait || row)} empty="No loser separator yet." />
          </article>
        ))}
      </div>
      <div className="test-list">
        {results.slice(0, 18).map((run) => (
          <article key={run.id || run.label} className={`test-row ${run.alphaHit || run.defenseHit ? "pass" : "fail"}`}>
            <div>
              <span className="test-date">{run.decisionAt || "no date"}</span>
              <h3>{run.label || run.id}</h3>
              <p>{run.expectedAction} / {asArray(run.proofGroups).join(", ") || "unpaired"}</p>
            </div>
            <div className="actual-box">
              <span>{run.alphaHit || run.defenseHit ? "HIT" : "CHECK"}</span>
              <b>{run.action || "-"}</b>
              <small>{pctPoints(run.primary?.assetReturnPct)} / {pctPoints(run.primary?.excessReturnPct)}</small>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ProductionProofPage({ model }) {
  const proof = model.universeProof || {};
  const paper = model.paperOutcomes || {};
  const metrics = proof.metrics || {};
  const paperMetrics = paper.metrics || {};
  const pair = proof.pairSummary || {};
  const paperPair = paper.sameSurfaceOutcome || {};
  const blockers = asArray(proof.blockers);
  const warnings = asArray(proof.warnings);
  const surfaces = asArray(pair.surfaces);
  return (
    <div className="test-page">
      <section className="test-summary">
        <Metric icon={FlaskConical} label="Production grade" value={proof.grade || proof.status || "unknown"} detail={`${metrics.candidateCount ?? 0} candidates`} tone={proof.grade === "PRODUCTION_ALPHA_EVIDENCE" ? "ok" : "warn"} />
        <Metric icon={Layers} label="Paired surfaces" value={pair.pairedSurfaceCount ?? 0} detail={`accuracy ${pair.sameSurfacePairAccuracy ?? "n/a"}`} tone={(pair.pairedSurfaceCount ?? 0) ? "ok" : "warn"} />
        <Metric icon={LineChart} label="Top bucket" value={pctPoints(metrics.topBucketNetReturnPct)} detail="after execution costs" />
        <Metric icon={ShieldCheck} label="Blockers" value={blockers.length} detail="must clear before production proof" tone={blockers.length ? "warn" : "ok"} />
        <Metric icon={Clock} label="Forward paper" value={paper.grade || paper.status || "pending"} detail={`${paperMetrics.observedOutcomeCount ?? 0}/${paperMetrics.candidateCount ?? 0} observed`} tone={paper.grade === "FORWARD_EDGE_EVIDENCE" ? "ok" : "warn"} />
      </section>
      <section className="policy-block">
        <ShieldCheck size={22} />
        <div>
          <h2>Production alpha proof gate</h2>
          <p>This layer refuses to call the edge proven until the evidence is an eligible universe, point-in-time clean, pre-registered before outcomes, later outcome-scored, execution-costed, and paired against same-surface losers.</p>
        </div>
      </section>
      <div className="source-grid compact">
        <article className={`source-card ${paper.grade === "FORWARD_EDGE_EVIDENCE" ? "" : "fault"}`}>
          <div className="source-head">
            <div>
              <div className="kicker">Forward ledger</div>
              <h3>Paper outcome truth</h3>
            </div>
            <Clock size={18} />
          </div>
          <dl>
            <div><dt>Grade</dt><dd>{paper.grade || paper.status || "pending"}</dd></div>
            <div><dt>Observed</dt><dd>{paperMetrics.observedOutcomeCount ?? 0}/{paperMetrics.candidateCount ?? 0}</dd></div>
            <div><dt>Attack return</dt><dd>{pctPoints(paperMetrics.attackAverageReturnPct)}</dd></div>
            <div><dt>Pair accuracy</dt><dd>{paperPair.sameSurfacePairAccuracy ?? "n/a"}</dd></div>
          </dl>
          <DossierList title="Forward blockers" items={asArray(paper.blockers)} empty="No forward blockers returned." />
        </article>
        <article className="source-card fault">
          <div className="source-head">
            <h3>What still blocks proof</h3>
            <AlertTriangle size={18} />
          </div>
          <DossierList title="Blockers" items={blockers} empty="No blockers returned." />
          <DossierList title="Warnings" items={warnings} empty="No warnings returned." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <h3>Ranking shape</h3>
            <LineChart size={18} />
          </div>
          <dl>
            <div><dt>Top bucket net</dt><dd>{pctPoints(metrics.topBucketNetReturnPct)}</dd></div>
            <div><dt>Middle bucket net</dt><dd>{pctPoints(metrics.middleBucketNetReturnPct)}</dd></div>
            <div><dt>Bottom bucket net</dt><dd>{pctPoints(metrics.bottomBucketNetReturnPct)}</dd></div>
            <div><dt>Catastrophic capture</dt><dd>{metrics.catastrophicLossCaptureRate ?? "n/a"}</dd></div>
          </dl>
        </article>
      </div>
      <div className="test-list">
        {surfaces.map((surface) => (
          <article key={surface.surface} className="test-row pass">
            <div>
              <span className="test-date">same-surface pair</span>
              <h3>{surface.surface}</h3>
              <p>{surface.winnerCount} winners / {surface.loserCount} losers</p>
            </div>
            <div className="actual-box">
              <span>PAIR</span>
              <b>{surface.pairAccuracy}</b>
              <small>{surface.correctPairs}/{surface.pairCount}</small>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ModelDistillationPage({ model }) {
  const report = model.modelDistillation || {};
  const training = report.training || {};
  const credit = report.creditWindow || {};
  const historical = report.historicalDataUsed || {};
  const learner = report.portableLearner || {};
  const learnerMetrics = learner.metrics || {};
  const modelUse = report.modelUsePolicy || {};
  const stability = report.stability || {};
  const prefer = asArray(report.rules?.prefer);
  const avoid = asArray(report.rules?.avoid);
  const rejected = asArray(report.rejectedPatterns);
  const proxies = asArray(report.sourceReplacementCandidates);
  const surfaces = asArray(report.surfaces);
  const strategyModels = asArray(report.strategyModels);
  const strategyAblation = report.strategyAblationPolicy || {};
  const strategyAblationRows = asArray(strategyAblation.rows);
  const strategyAblationCounts = strategyAblation.counts || {};
  const contradictions = asArray(report.modelContradictions);
  const untrusted = asArray(report.untrustedInputs);
  return (
    <div className="test-page">
      <section className="test-summary">
        <Metric icon={Brain} label="Distillation grade" value={report.grade || report.status || "unknown"} detail={report.mode || "offline"} tone={report.grade === "DISTILLED_EDGE_READY" ? "ok" : "warn"} />
        <Metric icon={Database} label="Examples" value={training.exampleCount ?? 0} detail={`${training.winnerCount ?? 0} winners / ${training.loserCount ?? 0} losers`} />
        <Metric icon={Layers} label="Paired surfaces" value={training.pairedSurfaceCount ?? 0} detail={`${training.surfaceCount ?? 0} total surfaces`} tone={(training.pairedSurfaceCount ?? 0) ? "ok" : "warn"} />
        <Metric icon={LineChart} label="Holdout AUC" value={learnerMetrics.auc ?? "n/a"} detail={learner.validation || "not trained"} tone={Number(learnerMetrics.auc) >= 0.7 ? "ok" : "warn"} />
        <Metric icon={ShieldCheck} label="Model use" value={modelUse.status || "unknown"} detail={modelUse.allowsHardAttackEscalation ? "can escalate" : "cannot hard escalate"} tone={modelUse.allowsHardAttackEscalation ? "ok" : "warn"} />
        <Metric icon={LockKeyhole} label="Credit dependency" value={report.creditDependent ? "yes" : "no"} detail={report.portable ? "portable rules" : "not portable"} tone={report.creditDependent ? "warn" : "ok"} />
      </section>
      <section className="policy-block">
        <FlaskConical size={22} />
        <div>
          <h2>Credit-distilled model layer</h2>
          <p>Cloud credit is treated as a temporary training accelerator. The live product uses the distilled rules, source proxies, rejected patterns, and proof caps from cache after credits expire.</p>
        </div>
      </section>
      <section className="policy-block">
        <ShieldCheck size={22} />
        <div>
          <h2>Non-destructive strategy ablation</h2>
          <p>{strategyAblation.historicalDataRole || "Historical labels challenge strategy influence; they do not delete strategies or authorize attack escalation without live asymmetric proof."}</p>
        </div>
      </section>
      <div className="source-grid compact">
        <article className="source-card">
          <div className="source-head">
            <div>
              <div className="kicker">Strategy influence</div>
              <h3>Ablation policy</h3>
            </div>
            <Gauge size={18} />
          </div>
          <dl>
            <div><dt>Strategies</dt><dd>{strategyAblation.strategyCount ?? strategyAblationRows.length}</dd></div>
            <div><dt>Delete allowed</dt><dd>{strategyAblation.deleteAllowed ? "yes" : "no"}</dd></div>
            <div><dt>Hard escalation</dt><dd>{strategyAblation.hardAttackEscalationAllowed ? "yes" : "no"}</dd></div>
            <div><dt>Bottom-third action</dt><dd>{strategyAblation.bottomThirdPolicy?.action || "cap only"}</dd></div>
          </dl>
          <DossierList title="Role counts" items={Object.entries(strategyAblationCounts).map(([role, count]) => `${role}: ${count}`)} empty="No strategy ablation counts yet." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <div>
              <div className="kicker">First principles</div>
              <h3>Override rule</h3>
            </div>
            <Info size={18} />
          </div>
          <DossierList title="Live requirements" items={[
            strategyAblation.firstPrinciplesOverride?.rule,
            strategyAblation.firstPrinciplesOverride?.liveMomentAnalysisRequired ? "Live moment analysis required" : null,
            strategyAblation.firstPrinciplesOverride?.sourceProvenanceRequired ? "Typed source provenance required" : null,
            strategyAblation.firstPrinciplesOverride?.riskProofStillRequired ? "Risk proof still required" : null,
          ].filter(Boolean)} empty="No override rule returned." />
        </article>
        <article className="source-card fault">
          <div className="source-head">
            <div>
              <div className="kicker">Weak by history</div>
              <h3>Cap, do not delete</h3>
            </div>
            <FileWarning size={18} />
          </div>
          <DossierList title="Bottom-third rows" items={asArray(strategyAblation.bottomThirdPolicy?.strategyKeys).slice(0, 12)} empty="No weak-history rows returned." />
        </article>
      </div>
      <div className="test-list">
        {strategyAblationRows.slice(0, 12).map((row) => (
          <article key={row.strategyKey} className={`test-row ${row.historicalRole === "KILL_SWITCH_EDGE" ? "fail" : "pass"}`}>
            <div>
              <span className="test-date">{row.historicalRole}</span>
              <h3>{row.label || row.strategyKey}</h3>
              <p>{row.firstPrinciplesMechanism}</p>
              <small>{row.scoringAction} / support {row.historicalSupportScore ?? 0}</small>
            </div>
            <div className="actual-box">
              <span>{row.deleteAllowed ? "DELETE" : "KEEP"}</span>
              <b>{row.bottomThirdByHistory ? "CAP" : "USE"}</b>
              <small>{asArray(row.matchedEdgeFeatures).slice(0, 2).map((item) => item.feature).join(", ") || "live proof"}</small>
            </div>
          </article>
        ))}
      </div>
      <div className="source-grid compact">
        <article className="source-card">
          <div className="source-head">
            <div>
              <div className="kicker">Past outcome sample</div>
              <h3>What trained this</h3>
            </div>
            <Database size={18} />
          </div>
          <DossierList title="Training tables" items={asArray(historical.trainingTables)} empty="No historical tables declared." />
          <DossierList title="Labels" items={asArray(historical.labels)} empty="No labels declared." />
          <DossierList title="Leakage controls" items={asArray(historical.leakageControls)} empty="No leakage controls declared." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <div>
              <div className="kicker">Portable after credits</div>
              <h3>Credit window</h3>
            </div>
            <KeyRound size={18} />
          </div>
          <dl>
            <div><dt>GCP creds</dt><dd>{credit.gcpCredentialsPresent ? "present" : "not present"}</dd></div>
            <div><dt>Secret read</dt><dd>{credit.secretMaterialRead ? "yes" : "no"}</dd></div>
            <div><dt>Cloud use</dt><dd>{credit.cloudUse || "bounded batch only"}</dd></div>
            <div><dt>Long term</dt><dd>{credit.longTermUse || "local rules after training"}</dd></div>
          </dl>
        </article>
        <article className="source-card fault">
          <div className="source-head">
            <div>
              <div className="kicker">Excluded</div>
              <h3>Untrusted inputs</h3>
            </div>
            <FileWarning size={18} />
          </div>
          <DossierList title="Not used for training" items={[
            ...asArray(historical.excludedTables).map((row) => `${row.table}: ${row.rows ?? "-"} rows excluded - ${row.reason || "untrusted"}`),
            ...untrusted.map((row) => `${row.source}: ${row.rows ?? "-"} rows ${row.trainingUse || "excluded"}`),
          ]} empty="No excluded inputs declared." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <div>
              <div className="kicker">Replacement value</div>
              <h3>Source proxies</h3>
            </div>
            <Network size={18} />
          </div>
          <DossierList title="Durable proxies" items={proxies.map((row) => `${row.label}: ${asArray(row.matchedFeatures).join(", ")}`)} empty="No source replacement proxy cleared robust thresholds." />
          <DossierList title="Can reduce dependence on" items={proxies.flatMap((row) => asArray(row.replaces)).slice(0, 8)} empty="No replacement target yet." />
        </article>
      </div>
      <div className="source-grid compact">
        <article className="source-card">
          <div className="source-head">
            <div>
              <div className="kicker">{learner.algorithm || "learner"}</div>
              <h3>Portable predictor</h3>
            </div>
            <Brain size={18} />
          </div>
          <dl>
            <div><dt>Status</dt><dd>{learner.status || "unknown"}</dd></div>
            <div><dt>Validation</dt><dd>{learner.validation || "unknown"}</dd></div>
            <div><dt>AUC</dt><dd>{learnerMetrics.auc ?? "n/a"}</dd></div>
            <div><dt>Accuracy</dt><dd>{learnerMetrics.accuracyAt50 ?? "n/a"}</dd></div>
            <div><dt>Brier</dt><dd>{learnerMetrics.brierScore ?? "n/a"}</dd></div>
            <div><dt>Train/valid</dt><dd>{learner.classBalance?.trainRows ?? "-"} / {learner.classBalance?.validationRows ?? "-"}</dd></div>
          </dl>
          <DossierList title="Top coefficients" items={asArray(learner.features).slice(0, 8).map((row) => `${row.feature}: ${row.coefficient} (${row.direction})`)} empty="No learner features." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <div>
              <div className="kicker">Stability</div>
              <h3>Cross-surface repeatability</h3>
            </div>
            <Layers size={18} />
          </div>
          <dl>
            <div><dt>Stable features</dt><dd>{stability.stableFeatureCount ?? 0}</dd></div>
            <div><dt>Paired surfaces</dt><dd>{stability.pairedSurfaceCount ?? 0}</dd></div>
          </dl>
          <DossierList title="Feature leaderboard" items={asArray(stability.leaderboard).slice(0, 8).map((row) => `${row.feature}: score ${row.score}, surfaces ${row.surfaceCount}, ${row.direction}`)} empty="No stable features yet." />
        </article>
        <article className={`source-card ${modelUse.allowsStarterAttackNudge ? "" : "fault"}`}>
          <div className="source-head">
            <div>
              <div className="kicker">Usage cap</div>
              <h3>What the model may do</h3>
            </div>
            <ShieldCheck size={18} />
          </div>
          <dl>
            <div><dt>Scout boost</dt><dd>{modelUse.allowsScoutBoost ? "yes" : "no"}</dd></div>
            <div><dt>Starter nudge</dt><dd>{modelUse.allowsStarterAttackNudge ? "yes" : "no"}</dd></div>
            <div><dt>Hard escalation</dt><dd>{modelUse.allowsHardAttackEscalation ? "yes" : "no"}</dd></div>
            <div><dt>Forward proof</dt><dd>{modelUse.requiresForwardPaperProof ? "required" : "not required"}</dd></div>
          </dl>
          <DossierList title="Notes" items={asArray(modelUse.notes)} empty="No usage notes." />
          <DossierList title="Contradictions" items={contradictions.map((row) => `${row.feature}: ${row.ruleDirection} vs ${row.learnerDirection}`)} empty="No model/rule contradictions." />
        </article>
      </div>
      <div className="source-grid compact">
        <article className="source-card">
          <div className="source-head">
            <div>
              <div className="kicker">Attack math</div>
              <h3>Prefer rules</h3>
            </div>
            <CheckCircle2 size={18} />
          </div>
          <DossierList title="Median-stable positives" items={prefer.slice(0, 10).map((row) => `${row.feature}: ${row.condition}; hit ${(numberOr(row.robustHitRate) * 100).toFixed(0)}%`)} empty="No robust positive rule extracted." />
        </article>
        <article className="source-card fault">
          <div className="source-head">
            <div>
              <div className="kicker">Do not lose dumb</div>
              <h3>Avoid and cap rules</h3>
            </div>
            <AlertTriangle size={18} />
          </div>
          <DossierList title="Risk separators" items={avoid.slice(0, 10).map((row) => `${row.feature}: ${row.condition}; reject ${(numberOr(row.loserRejectRate) * 100).toFixed(0)}% of losers`)} empty="No avoid rule extracted." />
        </article>
      </div>
      <div className="source-grid compact">
        <article className="source-card">
          <div className="source-head">
            <h3>Strategy predictor engines</h3>
            <Gauge size={18} />
          </div>
          <DossierList title="Engines" items={strategyModels.map((row) => `${row.label}: ${row.target}`)} empty="No strategy models returned." />
          <DossierList title="Current inputs" items={strategyModels.flatMap((row) => asArray(row.inputs).map((item) => `${row.key}: ${item}`)).slice(0, 12)} empty="No strategy model inputs cleared." />
        </article>
        <article className="source-card fault">
          <div className="source-head">
            <h3>Rejected patterns</h3>
            <FileWarning size={18} />
          </div>
          <DossierList title="Not allowed to become alpha" items={rejected.slice(0, 12).map((row) => `${row.surface} / ${row.feature}: ${row.reason}`)} empty="No rejected pattern returned." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <h3>Model cards</h3>
            <Info size={18} />
          </div>
          <DossierList title="Models" items={asArray(report.modelCards).map((row) => `${row.label}: ${row.purpose}`)} empty="No model card returned." />
          <DossierList title="Failure modes" items={asArray(report.modelCards).map((row) => row.failureMode)} empty="No failure mode returned." />
        </article>
      </div>
      <div className="test-list">
        {surfaces.slice(0, 18).map((surface) => (
          <article key={surface.surface} className={`test-row ${surface.paired ? "pass" : "fail"}`}>
            <div>
              <span className="test-date">{surface.paired ? "paired control" : "unpaired"}</span>
              <h3>{surface.surface}</h3>
              <p>{surface.winnerCount ?? 0} winners / {surface.loserCount ?? 0} losers</p>
            </div>
            <div className="actual-box">
              <span>{surface.paired ? "PAIR" : "GAP"}</span>
              <b>{surface.rulesExtracted ?? 0}</b>
              <small>{surface.reason || `${surface.preferCount ?? 0} prefer / ${surface.avoidCount ?? 0} avoid`}</small>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function CloudTrainingPage({ model }) {
  const pack = model.cloudTrainingPack || {};
  const summary = pack.trainingSummary || {};
  const credit = pack.creditUse || {};
  const bq = pack.bigQuery || {};
  const vertex = pack.vertex || {};
  const guard = pack.leakageGuard || {};
  const localXgb = pack.localXgboost || {};
  const bqResult = pack.bigQueryTrainingResult || {};
  const failureAudit = pack.failureAudit || {};
  const cv = localXgb.symbolGroupCrossValidation?.summary || {};
  const files = Object.entries(pack.files || {}).map(([label, file]) => `${label}: ${file}`);
  const modelZoo = asArray(pack.modelZoo);
  const rowSample = asArray(pack.rowSample);
  return (
    <div className="test-page">
      <section className="test-summary">
        <Metric icon={Server} label="Pack status" value={pack.status || "unknown"} detail={pack.generatedAt || "not generated"} tone={pack.status === "ready" ? "ok" : "warn"} />
        <Metric icon={Database} label="Rows" value={summary.rowCount ?? 0} detail={`${summary.winnerCount ?? 0} winners / ${summary.loserCount ?? 0} losers`} />
        <Metric icon={Layers} label="Features" value={summary.featureCount ?? 0} detail={`${summary.surfaceCount ?? 0} surfaces`} />
        <Metric icon={LineChart} label="BigQuery" value={bq.runnable ? "ready" : "not ready"} detail={bq.datasetId || "no dataset"} tone={bq.runnable ? "ok" : "warn"} />
        <Metric icon={Brain} label="Vertex" value={vertex.runnable ? "ready" : "not ready"} detail={vertex.trainer?.algorithm || "no trainer"} tone={vertex.runnable ? "ok" : "warn"} />
        <Metric icon={ShieldCheck} label="XGBoost CV" value={cv.meanAuc ?? "n/a"} detail={localXgb.status || "not trained"} tone={localXgb.status === "trained" ? "ok" : "warn"} />
      </section>
      <section className="policy-block">
        <FlaskConical size={22} />
        <div>
          <h2>BigQuery and Vertex training pack</h2>
          <p>BigQuery is the durable training warehouse. Vertex is a bounded burst-training lab. The live strategies still read cache only; trained artifacts can only adjust research priority until forward proof clears.</p>
        </div>
      </section>
      <section className={`policy-block ${failureAudit.verdict === "FEATURE_SET_NOT_EDGE_READY" ? "fault" : ""}`}>
        <AlertTriangle size={22} />
        <div>
          <h2>{failureAudit.verdict || "Training audit pending"}</h2>
          <p>{failureAudit.plainEnglish || "The model-use audit has not been generated yet."}</p>
        </div>
      </section>
      <div className="source-grid compact">
        <article className="source-card">
          <div className="source-head">
            <div>
              <div className="kicker">Warehouse</div>
              <h3>BigQuery artifacts</h3>
            </div>
            <Database size={18} />
          </div>
          <dl>
            <div><dt>Project</dt><dd>{bq.projectId || "placeholder"}</dd></div>
            <div><dt>Dataset</dt><dd>{bq.datasetId || "-"}</dd></div>
            <div><dt>Table</dt><dd>{bq.tableId || "-"}</dd></div>
            <div><dt>Max bytes</dt><dd>{bq.maxBytesBilled ? `${Math.round(bq.maxBytesBilled / 1024 / 1024 / 1024)}GB` : "-"}</dd></div>
            <div><dt>Cloud run</dt><dd>{bqResult.status || "not run"}</dd></div>
            <div><dt>BQ AUC</dt><dd>{bqResult.jobs?.[1]?.rows?.[0]?.roc_auc ?? "n/a"}</dd></div>
          </dl>
          <DossierList title="Files" items={files.filter((row) => row.includes("Sql") || row.includes("schema") || row.includes("jsonl"))} empty="No BigQuery files generated." />
          <DossierList title="Notes" items={asArray(bq.notes)} empty="No BigQuery notes." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <div>
              <div className="kicker">Burst train</div>
              <h3>Vertex guardrails</h3>
            </div>
            <Brain size={18} />
          </div>
          <dl>
            <div><dt>Machine</dt><dd>{vertex.customJob?.workerPoolSpecs?.[0]?.machineSpec?.machineType || "-"}</dd></div>
            <div><dt>Replica hours</dt><dd>{vertex.budgetGuard?.maxReplicaHours ?? "-"}</dd></div>
            <div><dt>Max trials</dt><dd>{vertex.budgetGuard?.maxTrialCount ?? "-"}</dd></div>
            <div><dt>GPU</dt><dd>{vertex.budgetGuard?.acceleratorCount ?? 0}</dd></div>
          </dl>
          <DossierList title="Trainer" items={[
            vertex.trainer?.target,
            vertex.trainer?.outputUse,
            vertex.trainer?.packagePath,
          ].filter(Boolean)} empty="No Vertex trainer config." />
        </article>
        <article className="source-card fault">
          <div className="source-head">
            <div>
              <div className="kicker">No leakage</div>
              <h3>Blocked model inputs</h3>
            </div>
            <FileWarning size={18} />
          </div>
          <DossierList title="Excluded feature candidates" items={asArray(guard.excludedFeatureCandidates).slice(0, 16)} empty="No blocked feature candidates reported." />
          <DossierList title="Excluded model inputs" items={asArray(guard.excludedModelInputs)} empty="No leakage rules reported." />
        </article>
        <article className={`source-card ${localXgb.status === "trained" ? "" : "fault"}`}>
          <div className="source-head">
            <div>
              <div className="kicker">Local proof</div>
              <h3>XGBoost artifact</h3>
            </div>
            <LineChart size={18} />
          </div>
          <dl>
            <div><dt>Status</dt><dd>{localXgb.status || "not trained"}</dd></div>
            <div><dt>CV mean AUC</dt><dd>{cv.meanAuc ?? "n/a"}</dd></div>
            <div><dt>CV spread</dt><dd>{cv.aucSpread ?? "n/a"}</dd></div>
            <div><dt>Validation AUC</dt><dd>{localXgb.metrics?.validate?.auc ?? "n/a"}</dd></div>
            <div><dt>Test AUC</dt><dd>{localXgb.metrics?.test?.auc ?? "n/a"}</dd></div>
            <div><dt>Research priority</dt><dd>{localXgb.usePolicy?.allowsResearchPriority ? "allowed" : "blocked"}</dd></div>
          </dl>
          <DossierList title="Top features" items={asArray(localXgb.topFeatures).slice(0, 8).map((row) => `${row.feature}: ${row.importance}`)} empty="No local XGBoost feature importances." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <div>
              <div className="kicker">Credit use</div>
              <h3>Long-term value</h3>
            </div>
            <KeyRound size={18} />
          </div>
          <dl>
            <div><dt>Creds</dt><dd>{credit.gcpCredentialsPresent ? "present" : "not present"}</dd></div>
            <div><dt>Secret read</dt><dd>{credit.secretMaterialRead ? "yes" : "no"}</dd></div>
            <div><dt>BigQuery</dt><dd>{credit.bigQueryPurpose || "-"}</dd></div>
            <div><dt>Vertex</dt><dd>{credit.vertexPurpose || "-"}</dd></div>
          </dl>
          <DossierList title="After credits expire" items={[credit.longTermValue].filter(Boolean)} empty="No long-term value stated." />
        </article>
      </div>
      <div className="source-grid compact">
        <article className="source-card fault">
          <div className="source-head">
            <h3>Why it failed</h3>
            <FileWarning size={18} />
          </div>
          <DossierList title="Failure modes" items={asArray(failureAudit.failureModes).map((row) => `${row.key}: ${row.evidence}`)} empty="No hard model failure returned." />
          <DossierList title="Model cap" items={[
            failureAudit.repeatTrainingOnSameFeaturesAllowed === false ? "do not spend more credits on the same feature set" : null,
            failureAudit.modelUseCap?.reason,
          ].filter(Boolean)} empty="No model cap returned." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <h3>Model zoo</h3>
            <Layers size={18} />
          </div>
          <DossierList title="Engines" items={modelZoo.map((row) => `${row.key}: ${row.value}`)} empty="No model zoo generated." />
          <DossierList title="Use caps" items={modelZoo.map((row) => `${row.key}: ${row.useCap}`)} empty="No use caps generated." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <h3>Feature columns</h3>
            <Gauge size={18} />
          </div>
          <DossierList title="Safe features" items={asArray(pack.featureColumns).slice(0, 24).map((row) => `${row.name} <= ${row.originalName}`)} empty="No safe features exported." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <h3>Frozen row sample</h3>
            <Eye size={18} />
          </div>
          <DossierList title="Examples" items={rowSample.map((row) => `${row.symbol} / ${row.surface} / ${row.split} / label ${row.label}`)} empty="No row sample available." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <h3>Next build targets</h3>
            <ArrowRight size={18} />
          </div>
          <DossierList title="Targets" items={asArray(failureAudit.nextBuildTargets).map((row) => `${row.priority}. ${row.key}: ${row.expectedEdge}`)} empty="No next build targets returned." />
        </article>
      </div>
    </div>
  );
}

function AlphaLabPage({ model }) {
  const report = model.localAlphaResearch || {};
  const dataset = report.dataset || {};
  const counts = dataset.tableCounts || {};
  const prefer = asArray(report.separatorRules?.prefer);
  const avoid = asArray(report.separatorRules?.avoid);
  const candidates = asArray(report.offlineCandidates);
  const positiveSignals = asArray(report.signalTiming?.topPositive);
  const negativeSignals = asArray(report.signalTiming?.topNegative);
  const positiveTriggers = asArray(report.surgeTriggers?.topPositive);
  const negativeTriggers = asArray(report.surgeTriggers?.topNegative);
  return (
    <div className="test-page">
      <section className="test-summary">
        <Metric icon={Brain} label="Research grade" value={report.grade || report.status || "unknown"} detail={report.mode || "offline"} tone={report.status === "unavailable" ? "warn" : "ok"} />
        <Metric icon={Database} label="Candidates" value={counts.candidates ?? dataset.candidateRowsLoaded ?? 0} detail="local DB rows" />
        <Metric icon={LineChart} label="Signal timing" value={counts.signal_timing ?? dataset.timingRowsLoaded ?? 0} detail="24h timing rows" />
        <Metric icon={Zap} label="Surge cases" value={counts.surge_history ?? dataset.surgeRowsLoaded ?? 0} detail="winner/loser examples" />
      </section>
      <section className="policy-block">
        <FlaskConical size={22} />
        <div>
          <h2>Offline alpha lab</h2>
          <p>Local evidence is used for research and separator math. It is not a default live source, and generic small-cap undercoverage cannot enter the lab without independent quality or signal evidence.</p>
        </div>
      </section>
      <div className="source-grid compact">
        <article className="source-card">
          <div className="source-head">
            <div>
              <div className="kicker">Prefer only when robust</div>
              <h3>Positive separators</h3>
            </div>
            <CheckCircle2 size={18} />
          </div>
          <DossierList title="Rules" items={prefer.map((row) => `${row.label}: ${row.evidence}`)} empty="No local rule cleared robust positive thresholds." />
          <DossierList title="Best timing signals" items={positiveSignals.slice(0, 4).map((row) => `${row.signal}: avg ${pctPoints(row.avgMove24hPct)}, median ${pctPoints(row.median)}, hit ${(numberOr(row.hitRate) * 100).toFixed(1)}%`)} empty="No timing evidence." />
        </article>
        <article className="source-card fault">
          <div className="source-head">
            <div>
              <div className="kicker">Do not chase</div>
              <h3>Negative separators</h3>
            </div>
            <AlertTriangle size={18} />
          </div>
          <DossierList title="Avoid" items={avoid.map((row) => `${row.label}: ${row.evidence}`)} empty="No avoid rule extracted." />
          <DossierList title="Worst timing signals" items={negativeSignals.slice(0, 4).map((row) => `${row.signal}: avg ${pctPoints(row.avgMove24hPct)}, median ${pctPoints(row.median)}, hit ${(numberOr(row.hitRate) * 100).toFixed(1)}%`)} empty="No negative timing evidence." />
        </article>
      </div>
      <div className="source-grid compact">
        <article className="source-card">
          <div className="source-head">
            <h3>Surge trigger math</h3>
            <LineChart size={18} />
          </div>
          <DossierList title="Best triggers" items={positiveTriggers.slice(0, 5).map((row) => `${row.trigger}: avg pnl ${pctPoints(row.avgPnlPct)}, median ${pctPoints(row.median)}, hit ${(numberOr(row.hitRate) * 100).toFixed(1)}%`)} empty="No positive trigger." />
          <DossierList title="Worst triggers" items={negativeTriggers.slice(0, 5).map((row) => `${row.trigger}: avg pnl ${pctPoints(row.avgPnlPct)}, median ${pctPoints(row.median)}, hit ${(numberOr(row.hitRate) * 100).toFixed(1)}%`)} empty="No negative trigger." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <h3>Research candidates</h3>
            <Search size={18} />
          </div>
          <DossierList title="Top offline candidates" items={candidates.slice(0, 8).map((row) => `${row.symbol} ${row.asymmetryScore}: ${asArray(row.whyThisCouldRun).slice(0, 2).join("; ")}`)} empty="No local candidate cleared evidence threshold." />
        </article>
      </div>
      <div className="test-list">
        {candidates.slice(0, 18).map((candidate) => (
          <article key={candidate.symbol} className="test-row pass">
            <div>
              <span className="test-date">{candidate.chain || "unknown chain"} / {money(candidate.marketCapUsd)}</span>
              <h3>{candidate.symbol}</h3>
              <p>{asArray(candidate.whyThisCouldRun).join("; ")}</p>
            </div>
            <div className="actual-box">
              <span>OFFLINE</span>
              <b>{candidate.asymmetryScore}</b>
              <small>{asArray(candidate.whatKillsIt).slice(0, 2).join(" / ")}</small>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function RuntimeTruthPage({ model }) {
  const oracle = model.oracleRuntime || {};
  const oracleSummary = oracle.summary || {};
  const bq = model.bigQueryArchive || {};
  const bqSummary = bq.summary || {};
  const paper = model.paperOutcomes || {};
  const tables = asArray(bq.tables).filter((row) => numberOr(row.rowCount, 0) > 0);
  const recentPool = asArray(oracle.collector?.recentPool);
  const recentErrors = asArray(oracle.collector?.recentErrors);
  const dbs = asArray(oracle.dbs);

  return (
    <div className="test-page">
      <section className="test-summary">
        <Metric icon={Server} label="Oracle runtime" value={oracleSummary.status || oracle.status || "unknown"} detail={oracleSummary.latestCollectionAt || oracle.generatedAt || "not scanned"} tone={oracleSummary.status === "runtime_available" ? "ok" : "warn"} />
        <Metric icon={Database} label="Oracle BQ sync" value={oracleSummary.bigQuerySyncReady ? "ready" : "disabled"} detail={oracleSummary.bigQuerySyncReady ? "credentials present" : "credentials/logs missing"} tone={oracleSummary.bigQuerySyncReady ? "ok" : "warn"} />
        <Metric icon={AlertTriangle} label="Queue overflow" value={oracleSummary.queueOverflowDetected ? "yes" : "no"} detail={`${oracleSummary.droppedItemsObserved ?? 0} drops observed`} tone={oracleSummary.queueOverflowDetected ? "warn" : "ok"} />
        <Metric icon={Database} label="BQ archive" value={bqSummary.status || bq.status || "unknown"} detail={`${bqSummary.populatedTableCount ?? 0}/${bqSummary.tableCount ?? 0} populated tables`} tone={String(bqSummary.status || "").includes("fresh") ? "ok" : "warn"} />
        <Metric icon={Clock} label="Forward paper" value={paper.grade || paper.status || "pending"} detail={`${paper.metrics?.observedOutcomeCount ?? 0}/${paper.metrics?.candidateCount ?? 0} observed`} tone={paper.grade === "FORWARD_EDGE_EVIDENCE" ? "ok" : "warn"} />
      </section>
      <section className={`policy-block ${oracleSummary.status === "runtime_available" ? "" : "fault"}`}>
        <AlertTriangle size={22} />
        <div>
          <h2>Runtime truth, separate from cache health</h2>
          <p>The local cache can be green while Oracle collection or BigQuery archive sync is degraded. These reports are operational evidence only; they cannot score a strategy until typed data is merged into cache.</p>
        </div>
      </section>
      <div className="source-grid compact">
        <article className="source-card fault">
          <div className="source-head">
            <h3>Oracle issues</h3>
            <Server size={18} />
          </div>
          <DossierList title="Issues" items={asArray(oracleSummary.issues)} empty="No Oracle runtime issues reported." />
          <DossierList title="Recent endpoint errors" items={recentErrors.slice(0, 10).map((row) => `${row.source}/${row.endpoint}: ${row.message || row.status}`)} empty="No recent collector errors in scan." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <h3>Oracle databases</h3>
            <Database size={18} />
          </div>
          <DossierList title="Verified files" items={dbs.map((db) => `${db.exists ? "ok" : "missing"} ${db.path} ${db.sizeBytes ? `${Number(db.sizeBytes).toLocaleString()} bytes` : ""}`)} empty="No Oracle DB files scanned." />
          <DossierList title="Latest pool rows" items={recentPool.slice(0, 8).map((row) => `${row.source}:${row.key} @ ${row.collected_at}`)} empty="No recent Oracle pool rows." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <h3>BigQuery archive tables</h3>
            <Database size={18} />
          </div>
          <dl>
            <div><dt>Total rows</dt><dd>{Number(bqSummary.totalRows || 0).toLocaleString()}</dd></div>
            <div><dt>Total bytes</dt><dd>{Number(bqSummary.totalBytes || 0).toLocaleString()}</dd></div>
            <div><dt>Latest populated</dt><dd>{bqSummary.latestPopulatedModifiedAt || "unknown"}</dd></div>
            <div><dt>Scoring</dt><dd>{bqSummary.strategyScoringAllowed ? "allowed" : "blocked until typed cache"}</dd></div>
          </dl>
          <DossierList title="Why capped" items={asArray(bqSummary.reasons)} empty="No BigQuery archive cap reasons." />
        </article>
        <article className="source-card">
          <div className="source-head">
            <h3>Populated BQ lanes</h3>
            <Layers size={18} />
          </div>
          <DossierList title="Tables" items={tables.slice(0, 14).map((row) => `${row.dataset}.${row.table}: ${Number(row.rowCount || 0).toLocaleString()} rows, modified ${row.modifiedAt || "-"}`)} empty="No populated archive tables discovered." />
        </article>
      </div>
    </div>
  );
}

function SourcesPage({ model }) {
  const families = Array.from(new Set(model.sources.map((source) => source.family))).sort();
  const keyedSources = model.sources.filter((source) => source.requiresExplicitKeyedRun);
  const keyedActive = keyedSources.filter((source) => source.viability?.strategyUsable).length;
  const quotaBlocked = keyedSources.filter((source) => source.viability?.verdict === "preserve_quota_blocked").length;
  const missingKey = keyedSources.filter((source) => source.viability?.verdict === "key_or_auth_required").length;
  const publicApi = model.sources.filter((source) => ["public_api", "public_api_optional_key"].includes(source.accessPolicy?.class)).length;
  const declaredFreeTier = model.sources.filter((source) => source.accessPolicy?.class === "free_tier_keyed_api").length;
  const costUnknown = model.sources.filter((source) => ["keyed_api_cost_unknown", "candidate_keyed_api_unverified"].includes(source.accessPolicy?.class)).length;
  return (
    <div className="sources-page source-registry-page">
      <section className="source-registry-head">
        <div>
          <div className="kicker">Data and sources</div>
          <h2>Cache-first source registry</h2>
          <p>Sources are kept visible by access policy, cache key, viability, and preserved failure class. Website-only pages stay out of scoring.</p>
        </div>
        <div className="source-ledger-metrics">
          <div><span>public API</span><b>{publicApi}</b></div>
          <div><span>keyed explicit</span><b>{keyedSources.length}</b></div>
          <div><span>cache usable</span><b>{keyedActive}</b></div>
          <div><span>cost unknown</span><b>{costUnknown}</b></div>
        </div>
      </section>
      <div className="source-registry-layout">
        <aside className="source-family-rail">
          {families.map((family) => (
            <span key={family}>{family} <b>{model.sources.filter((source) => source.family === family).length}</b></span>
          ))}
          <span><Clock size={13} /> quota blocked <b>{quotaBlocked}</b></span>
          <span><LockKeyhole size={13} /> missing key <b>{missingKey}</b></span>
          <span><KeyRound size={13} /> free-tier keyed <b>{declaredFreeTier}</b></span>
          <span><ShieldCheck size={13} /> website-only accepted <b>0</b></span>
        </aside>
        <div className="source-ledger">
        {model.sources.map((source) => {
          const errorClass = classifyError(source);
          const access = source.accessPolicy || {};
          return (
            <article key={source.id} className={`source-card ${errorClass ? "fault" : ""}`}>
              <div className="source-head">
                <div>
                  <div className="kicker">{source.family}</div>
                  <h3>{source.label}</h3>
                </div>
                <Radio size={18} />
              </div>
              <dl>
                <div><dt>Auth</dt><dd>{source.auth}</dd></div>
                <div><dt>Access</dt><dd>{access.label || access.class || "unknown"}</dd></div>
                <div><dt>Cost guard</dt><dd>{access.costRisk || "unknown"}</dd></div>
                <div><dt>Website-only</dt><dd>{access.websiteOnlyAccepted ? "accepted" : "never scoring"}</dd></div>
                <div><dt>Cache key</dt><dd>{source.cacheKey || "-"}</dd></div>
                <div><dt>Cadence</dt><dd>{source.cadenceSeconds ? age(source.cadenceSeconds) : "-"}</dd></div>
                <div><dt>Last run</dt><dd>{source.status}</dd></div>
                <div><dt>Policy</dt><dd>{source.policyStatus}</dd></div>
                <div><dt>Viability</dt><dd>{source.viability.verdict || "not_probed"}</dd></div>
                <div><dt>Role</dt><dd>{source.viability.evidenceRole || "not_scoring"}</dd></div>
                <div><dt>Rate</dt><dd>{source.viability.rateLimitStatus || "unknown"}</dd></div>
                <div><dt>Scoring</dt><dd>{source.viability.strategyUsable ? "cache usable" : "not scoring"}</dd></div>
                <div><dt>Explicit</dt><dd>{source.requiresExplicitKeyedRun ? "keyed only" : "normal run"}</dd></div>
              </dl>
              <div className="edge-tags">{source.edge.map((edge, index) => <span key={`${index}-${edge}`}>{edge}</span>)}</div>
              {errorClass && <div className="fault-line"><AlertTriangle size={14} /> Retained fault: {errorClass}{source.stalePayload ? ` / stale payload ${age(source.stalePayloadAgeSeconds)}` : ""}</div>}
            </article>
          );
        })}
        </div>
      </div>
    </div>
  );
}

function EnvPage({ model }) {
  const keys = asArray(model.env.keys);
  return (
    <div className="env-page">
      <section className="policy-block">
        <LockKeyhole size={22} />
        <div>
          <h2>Secret values stay out of the browser</h2>
          <p>{model.env.note || "The UI shows key names and presence only. It must never expose .env values."}</p>
        </div>
      </section>
      <div className="env-grid">
        {keys.map((entry) => {
          const key = entry.key || entry.name || entry;
          const present = entry.present ?? entry.exists ?? "unknown";
          return (
            <div key={key} className="env-row">
              <KeyRound size={16} />
              <span>{key}</span>
              <b>{String(present)}</b>
              <small>{entry.sourceCount || entry.source_count || 1} source(s)</small>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CollectPage({ model, onCollect, collectState }) {
  const [keyed, setKeyed] = useState(false);
  return (
    <div className="collect-page">
      <section className="collect-panel">
        <div>
          <div className="kicker">Collector command</div>
          <h2>Refresh cache, then let strategies read the cache</h2>
          <p>Collector failures are classified and retained. Monthly limit, auth issue, schema drift, empty source, rate limit, and network failure are different states.</p>
        </div>
        <div className="collect-actions">
          <label className="keyed-toggle">
            <input type="checkbox" checked={keyed} onChange={(event) => setKeyed(event.target.checked)} />
            <span>Include keyed APIs</span>
          </label>
          <button className="collect-button" onClick={() => onCollect({ keyed })} disabled={collectState.loading} type="button">
            {collectState.loading ? <RefreshCw className="spin" size={18} /> : <Zap size={18} />}
            {collectState.loading ? "Collecting" : keyed ? "Run keyed collect" : "Run public collect"}
          </button>
        </div>
      </section>
      {collectState.error && <div className="error-box"><AlertTriangle size={17} /> {collectState.error}</div>}
      {collectState.result && (
        <pre className="result-box">{JSON.stringify(collectState.result, null, 2)}</pre>
      )}
      <div className="source-grid compact">
        {model.sources.slice(0, 8).map((source) => (
          <article key={`collect-${source.id}`} className="source-card">
            <div className="source-head">
              <h3>{source.label}</h3>
              <span className="mode-chip">{source.status}</span>
            </div>
            <p>{source.cacheKey || "No cache key declared"}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function Dossier({ selected, onClear }) {
  const dossierClass = `dossier ${selected ? "has-selection" : "empty"}`;
  if (!selected) {
    return (
      <aside className={dossierClass}>
        <div className="kicker">Inspector</div>
        <h2>Select a card</h2>
        <p>Hover is for light context. Click is for in-place inspection. Changing pages only happens through explicit navigation.</p>
      </aside>
    );
  }

  if (selected.type === "strategy") {
    const item = selected.payload;
    return (
      <aside className={dossierClass}>
        <button className="close-button" onClick={onClear} type="button">Close</button>
        <div className="kicker">Strategy inspector</div>
        <h2>{item.label}</h2>
        <p>{item.purpose}</p>
        <div className="dossier-metrics">
          <div><span>Average</span><b>{item.average}</b></div>
          <div><span>Firing</span><b>{item.count}</b></div>
          <div><span>Horizon</span><b>{item.horizon || "mixed"}</b></div>
        </div>
        <DossierList title="Top firing names" items={item.firing.slice(0, 6).map((row) => `${row.symbol} ${row.score}`)} />
        <DossierList title="Layered coin hits" items={item.firing.slice(0, 6).map((row) => {
          const coin = selected.modelCandidates?.find((candidate) => candidate.symbol === row.symbol);
          return coin ? `${row.symbol} ${row.score}: ${coinContextRows(coin).slice(1, 8).join(" / ")}` : `${row.symbol} ${row.score}`;
        })} empty="No coin context attached to this strategy selection." />
        <DossierList title="What kills this lane" items={item.kills || []} />
      </aside>
    );
  }

  if (selected.type === "combo") {
    const combo = selected.payload;
    return (
      <aside className={dossierClass}>
        <button className="close-button" onClick={onClear} type="button">Close</button>
        <div className="kicker">Combination inspector</div>
        <h2>{combo.label}</h2>
        <p>{combo.purpose || combo.edge}</p>
        <DossierList title="Formula" items={combo.formula || [`active names: ${combo.activeCount ?? 0}`, `average: ${combo.average ?? "-"}`]} />
        <DossierList title="Top names" items={combo.rows.slice(0, 6).map((row) => `${row.symbol} ${row.score} ${row.verdict || ""}`)} />
        <DossierList title="What kills this synthesis" items={combo.kills || []} />
        <DossierList title="Current gaps and contradictions" items={combo.rows.slice(0, 4).flatMap((row) => [...asArray(row.missing), ...asArray(row.contradictions)]).slice(0, 8)} empty="No current gaps returned for top names." />
      </aside>
    );
  }

  if (selected.type === "chain") {
    const chain = selected.payload;
    return (
      <aside className={dossierClass}>
        <button className="close-button" onClick={onClear} type="button">Close</button>
        <div className="kicker">Chain router</div>
        <h2>{chain.label}</h2>
        <p>{chain.tier} posture from cached DEX volume, candidate flow, and protection coverage.</p>
        <div className="dossier-metrics">
          <div><span>Score</span><b>{chain.score}</b></div>
          <div><span>24h DEX</span><b>{money(chain.volume24hUsd)}</b></div>
          <div><span>Proof</span><b>{chain.protectionCoverage}</b></div>
        </div>
        <DossierList title="Why this tier" items={asArray(chain.reasons)} />
        <DossierList title="Caps" items={asArray(chain.caps)} empty="No active caps." />
        <DossierList title="Protection sources" items={asArray(chain.protectionSources)} empty="No protection sources visible." />
        <DossierList title="Leading candidates" items={asArray(chain.leadingCandidates).map((row) => `${row.symbol} ${row.score} ${row.launchpad || ""}`)} empty="No candidates visible for this chain." />
      </aside>
    );
  }

  const candidate = selected.payload;
  const blockers = candidate.gate?.blockers || [];
  const warnings = candidate.gate?.warnings || [];
  const missing = candidate.gate?.missing || [];
  const proof = candidate.asymmetryProof || {};
  return (
    <aside className={dossierClass}>
      <button className="close-button" onClick={onClear} type="button">Close</button>
      <div className="kicker">Holistic dossier</div>
      <h2>{candidate.symbol}</h2>
      <p>{candidate.thesis}</p>
      <div className="dossier-metrics">
        <div><span>Score</span><b>{candidate.finalScore}</b></div>
        <div><span>Guess</span><b>{candidate.calculatedGuess?.rankScore ?? "-"}</b></div>
        <div><span>Confidence</span><b>{candidate.calculatedGuess?.confidenceScore ?? "-"}</b></div>
        <div><span>Mode</span><b>{candidate.mode}</b></div>
        <div><span>Combo</span><b>{candidate.combinationEdge?.score ?? "-"}</b></div>
        <div><span>Integrity</span><b>{candidate.gate?.integrityScore ?? "-"}</b></div>
        <div><span>Opp. cost</span><b>{candidate.aggression?.opportunityCostScore ?? "-"}</b></div>
        <div><span>Strategic why</span><b>{candidate.calculatedGuess?.strategicWhyEdge?.score ?? "-"}</b></div>
        <div><span>Risk unit</span><b>{candidate.aggression?.riskUnit ?? "-"}</b></div>
      </div>
      <DossierList title="Calculated guess" items={[
        `decision: ${candidate.calculatedGuess?.decision || "not evaluated"}`,
        `grade: ${candidate.calculatedGuess?.grade || "-"}`,
        `confidence: ${candidate.calculatedGuess?.confidenceScore ?? "-"} / ${candidate.calculatedGuess?.calculatedGuessBand || "unknown"}`,
        `payoff skew: ${candidate.calculatedGuess?.payoffSkewScore ?? "-"}`,
        `uncertainty: ${candidate.calculatedGuess?.uncertaintyScore ?? "-"}`,
        `primary combination: ${candidate.calculatedGuess?.primaryCombination || "none"}`,
        ...asArray(candidate.calculatedGuess?.whyGuessCouldBeRight),
      ]} />
      <DossierList title="Broad coin view" items={coinContextRows(candidate)} />
      <DossierList title="Strategic why, not latency" items={[
        `verdict: ${candidate.calculatedGuess?.strategicWhyEdge?.verdict || "not evaluated"}`,
        `time frame: ${candidate.calculatedGuess?.strategicWhyEdge?.timeFrame || "days_to_years_not_seconds"}`,
        `not latency based: ${candidate.calculatedGuess?.strategicWhyEdge?.notLatencyBased ? "yes" : "unknown"}`,
        ...asArray(candidate.calculatedGuess?.strategicWhyEdge?.horizonBuckets)
          .filter((row) => row.active)
          .map((row) => `${row.label}: ${row.score} - ${row.thesis}`),
        ...asArray(candidate.calculatedGuess?.strategicWhyEdge?.activeWhys),
      ]} empty="No strategic why returned." />
      <DossierList title="Strategic why contradictions" items={asArray(candidate.calculatedGuess?.strategicWhyEdge?.contradictions)} empty="No strategic why contradiction returned." />
      <DossierList title="Why the guess can fail" items={[
        ...asArray(candidate.calculatedGuess?.whyGuessCouldBeWrong),
        ...asArray(candidate.calculatedGuess?.falsifiers),
      ].slice(0, 12)} empty="No calculated-guess falsifier returned." />
      <DossierList title="Combination signals" items={[
        `edge verdict: ${candidate.combinationEdge?.verdict || "not evaluated"}`,
        `top synthesis: ${candidate.combinationEdge?.topLabel || "none"}`,
        ...asArray(candidate.combinationSignals).slice(0, 5).flatMap((signal) => [
          `${signal.label}: ${signal.score} / ${signal.verdict} / families ${signal.independentFamilyCount ?? 0}/${signal.requiredIndependentFamilies ?? "-"}`,
          ...asArray(signal.evidence).slice(0, 2),
        ]),
      ]} />
      <DossierList title="Combination gaps and contradictions" items={asArray(candidate.combinationSignals).slice(0, 4).flatMap((signal) => [
        ...asArray(signal.missing).map((item) => `${signal.label}: ${item}`),
        ...asArray(signal.contradictions).map((item) => `${signal.label}: ${item}`),
      ]).slice(0, 10)} empty="No synthesis gaps returned." />
      <DossierList title="Asymmetry proof" items={[
        `verdict: ${proof.verdict || "not evaluated"}`,
        `proof score: ${proof.proofScore ?? "-"}`,
        `commodity risk: ${proof.commodityRisk || "unknown"}`,
        `combination score: ${proof.combinationSignalScore ?? "-"}`,
        `top combination: ${proof.topCombinationSignal?.label || "none"}`,
        `families: ${asArray(proof.independentFamilies).map((item) => item.label || item.key).join(", ") || "none"}`,
        ...asArray(proof.reasons),
      ]} />
      <DossierList title="What is still generic or missing" items={asArray(proof.missing)} empty="No asymmetry proof gaps returned." />
      <DossierList title="Aggression posture" items={[
        `tier: ${candidate.aggression?.tier || candidate.mode}`,
        `opportunity mode: ${candidate.aggression?.opportunityCostMode || "normal_proof_gated"}`,
        capPostureLabel(candidate) ? `cap posture: ${capPostureLabel(candidate)}` : null,
        ...asArray(candidate.aggression?.capReasons).map((reason) => `cap: ${reason}`),
        ...asArray(candidate.aggression?.reasons),
        ...asArray(candidate.aggression?.missingForEscalation),
      ].filter(Boolean)} />
      <DossierList title="Why it is high or low" items={candidate.strategies.slice(0, 5).map((item) => `${item.label}: ${item.score} - ${item.purpose}`)} />
      <DossierList title="Supportive evidence" items={candidate.strategies.flatMap((item) => item.evidence).slice(0, 8)} />
      <DossierList title="Crowding and flow proof" items={derivativeEvidenceRows(candidate.evidenceSummary)} empty="No derivatives crowding proof on this candidate." />
      <DossierList title="Caution and blockers" items={[...blockers, ...warnings, ...missing]} empty="No current caution rows returned." />
      <DossierList title="Kill conditions" items={candidate.strategies.flatMap((item) => item.kills).slice(0, 8)} />
    </aside>
  );
}

function DossierList({ title, items, empty = "No rows returned." }) {
  return (
    <section className="dossier-section">
      <h3>{title}</h3>
      {items.length ? items.map((item, index) => <p key={`${index}-${item}`}>{item}</p>) : <p className="muted">{empty}</p>}
    </section>
  );
}

export function App() {
  const [apiBundle, setApiBundle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [phoneViewport, setPhoneViewport] = useState(false);
  const [activeLayer, setActiveLayer] = useState("research");
  const [activeTab, setActiveTab] = useState("brief");
  const [collectState, setCollectState] = useState({ loading: false, result: null, error: null });
  const [oracleRefreshState, setOracleRefreshState] = useState({ loading: false, result: null, error: null });
  const [proofProbeState, setProofProbeState] = useState({ loading: false, result: null, error: null });

  const refresh = async () => {
    setLoading(true);
    const bundle = await loadApiBundle();
    setApiBundle(bundle);
    setLoading(false);
  };

  useEffect(() => {
    refresh();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const query = window.matchMedia("(max-width: 760px)");
    const sync = () => setPhoneViewport(query.matches);
    sync();
    query.addEventListener?.("change", sync);
    return () => query.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    setSelected((current) => selectionAfterViewportChange({ selection: current, phoneViewport }));
  }, [phoneViewport]);

  const model = useMemo(() => buildViewModel(apiBundle), [apiBundle]);

  const selectCandidate = (candidate, source) => setSelected({ type: "candidate", source, payload: candidate });
  const selectStrategy = (strategy) => setSelected({ type: "strategy", source: "strategy-grid", payload: strategy, modelCandidates: model.candidates });
  const selectCombo = (combo) => setSelected({ type: "combo", source: "combination-grid", payload: combo });
  const selectChain = (chain) => setSelected({ type: "chain", source: "chain-board", payload: chain });
  const navigateLayer = (layerKey) => {
    const layer = LAYERS.find((item) => item.key === layerKey);
    setActiveLayer(layerKey);
    setActiveTab(layer?.tabs?.[0]?.key || "attack-desk");
    setSelected((current) => selectionAfterNavigation({ selection: current, phoneViewport }));
  };
  const navigateTab = (tabKey) => {
    setActiveTab(tabKey);
    setSelected((current) => selectionAfterNavigation({ selection: current, phoneViewport }));
  };

  useEffect(() => {
    if (loading) return;
    if (phoneViewport && !selected) return;
    const top = topAttackCandidate(model.candidates);
    if (!top) return;
    const selectedSymbol = selected?.type === "candidate" ? selected.payload?.symbol : null;
    const selectedStillExists = selectedSymbol ? model.candidates.some((candidate) => candidate.symbol === selectedSymbol) : false;
    if (!selected || selected.source === "auto-top" || !selectedStillExists) {
      setSelected({ type: "candidate", source: "auto-top", payload: top });
    }
  }, [loading, model.candidates, phoneViewport, selected]);

  const handleCollect = async (options = {}) => {
    setCollectState({ loading: true, result: null, error: null });
    try {
      const result = await collectNow("operator_button", options);
      setCollectState({ loading: false, result, error: null });
      await refresh();
    } catch (error) {
      setCollectState({ loading: false, result: null, error: error?.message || String(error) });
    }
  };

  const handleOracleRefresh = async () => {
    setOracleRefreshState({ loading: true, result: null, error: null });
    try {
      const result = await refreshOracleSecondaryNow({ limit: 80 });
      setOracleRefreshState({ loading: false, result, error: result.ok ? null : result.source?.message || result.source?.classification || "Oracle refresh did not produce scoring evidence." });
      await refresh();
    } catch (error) {
      setOracleRefreshState({ loading: false, result: null, error: error?.message || String(error) });
    }
  };

  const handleProofProbes = async () => {
    setProofProbeState({ loading: true, result: null, error: null });
    try {
      const result = await runProofProbesNow({ maxSources: 4, allowKeyed: false, executeOracle: true, oracleLimit: 80 });
      setProofProbeState({ loading: false, result, error: null });
      await refresh();
    } catch (error) {
      setProofProbeState({ loading: false, result: null, error: error?.message || String(error) });
    }
  };

  let body = null;
  if (activeTab === "attack-desk") body = <AttackDeskPage model={model} selected={selected?.type === "candidate" ? selected.payload : null} onSelect={selectCandidate} setActiveLayer={navigateLayer} setActiveTab={navigateTab} onRefreshOracle={handleOracleRefresh} oracleRefreshState={oracleRefreshState} />;
  if (activeTab === "execution") body = <ExecutionPage model={model} onSelect={selectCandidate} setActiveLayer={navigateLayer} setActiveTab={navigateTab} />;
  if (activeTab === "brief") body = <BriefPage model={model} onSelect={selectCandidate} setActiveLayer={navigateLayer} setActiveTab={navigateTab} />;
  if (activeTab === "alpha-lab") body = <AlphaLabPage model={model} />;
  if (activeTab === "chains") body = <ChainBoardPage model={model} onSelectChain={selectChain} />;
  if (activeTab === "coverage") body = <CoveragePage model={model} />;
  if (activeTab === "candidates") body = <CandidatesPage model={model} selected={selected?.payload} onSelect={selectCandidate} />;
  if (activeTab === "combinations") body = <CombinationPage model={model} onSelectCombo={selectCombo} />;
  if (activeTab === "proof-queue") body = <ProofQueuePage model={model} onSelect={selectCandidate} onRunProofProbes={handleProofProbes} proofProbeState={proofProbeState} />;
  if (activeTab === "strategies") body = <StrategiesPage model={model} onInspect={selectStrategy} />;
  if (activeTab === "intake") body = <StrategyIntakePage model={model} />;
  if (activeTab === "gates") body = <GatesPage model={model} />;
  if (activeTab === "backtests") body = <BacktestsPage model={model} />;
  if (activeTab === "alpha-proof") body = <AlphaProofPage model={model} />;
  if (activeTab === "model-distillation") body = <ModelDistillationPage model={model} />;
  if (activeTab === "cloud-training") body = <CloudTrainingPage model={model} />;
  if (activeTab === "production-proof") body = <ProductionProofPage model={model} />;
  if (activeTab === "runtime") body = <RuntimeTruthPage model={model} />;
  if (activeTab === "sources") body = <SourcesPage model={model} />;
  if (activeTab === "env") body = <EnvPage model={model} />;
  if (activeTab === "collect") body = <CollectPage model={model} onCollect={handleCollect} collectState={collectState} />;

  return (
    <div className="kmmo-alpha">
      <div className="shell">
        <header className="masthead">
          <div className="wordmark">Kmmo <i>Asymmetry</i></div>
          <div className="dateline">Macro brief / {loading ? "reading live view" : "decision layer ready"}</div>
          <div className="meta-right">
            <button className="refresh-button" onClick={refresh} type="button" title="Refresh the decision view">
              <RefreshCw size={14} className={loading ? "spin" : ""} />
              refresh
            </button>
            <span>F&G {model.dashboard?.macro?.fearGreed ?? "-"}</span>
            <span>BTC.D {model.dashboard?.macro?.btcDominance ?? "-"}</span>
          </div>
        </header>

        <LayerTabs activeLayer={activeLayer} setActiveLayer={navigateLayer} setActiveTab={navigateTab} />
        <SecondaryTabs activeLayer={activeLayer} activeTab={activeTab} setActiveTab={navigateTab} />

        <main className="workspace">
          <section className="main-surface">
            {loading && <div className="loading-line"><RefreshCw className="spin" size={16} /> Reading the latest decision view.</div>}
            {body}
          </section>
          <Dossier selected={selected} onClear={() => setSelected(null)} />
        </main>

        <footer className="foot">
          <span>Information asymmetry, not latency.</span>
          <span>Read thesis, timing, proof gaps, and kill conditions before acting. Housekeeping is under Data.</span>
        </footer>
      </div>
    </div>
  );
}
