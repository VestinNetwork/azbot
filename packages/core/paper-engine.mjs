/**
 * AZBOT deterministic paper-trading engine. No wallet, network or live signer.
 * Monetary values are integer lamports; simulated token quantities are bigint base units.
 * Paper fills assume price supplied by a fixture; never report real execution.
 */
import { randomUUID } from 'node:crypto';

export const LAMPORTS_PER_SOL = 1_000_000_000n;
export const DEFAULT_RULES = Object.freeze({
  minSpendLamports: 100_000n,
  maxSpendLamports: 500_000_000n,
  maxPositions: 5,
  maxDailySpendLamports: 2_000_000_000n,
  feeLamports: 5_000n,
  slippageBps: 100,
});

export function parseUnsignedBigInt(value, name) {
  if (typeof value !== 'string' || !/^(0|[1-9][0-9]*)$/.test(value)) {
    throw new PaperError('INVALID_AMOUNT', `${name} must be a nonnegative integer string`);
  }
  const n = BigInt(value);
  if (n > 18_446_744_073_709_551_615n) throw new PaperError('AMOUNT_OVERFLOW', `${name} exceeds u64`);
  return n;
}
export function validMint(value) {
  return typeof value === 'string' && /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value);
}
export class PaperError extends Error {
  constructor(code, message) { super(message); this.name = 'PaperError'; this.code = code; }
}
/** price = number of simulated lamports per whole token, positive integer. */
export function tokensForLamports(lamports, priceLamports, decimals) {
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 18) throw new PaperError('INVALID_DECIMALS', 'Unsupported token decimals');
  if (priceLamports <= 0n) throw new PaperError('INVALID_PRICE', 'Price must be greater than zero');
  return (lamports * 10n ** BigInt(decimals)) / priceLamports;
}
export function lamportsForTokens(quantity, priceLamports, decimals) {
  return (quantity * priceLamports) / (10n ** BigInt(decimals));
}
function nowUTC() { return new Date().toISOString(); }
function serialize(position) {
  return { ...position, quantityBaseUnits: position.quantityBaseUnits.toString(), costLamports: position.costLamports.toString(), lastPriceLamports: position.lastPriceLamports.toString() };
}
export class PaperEngine {
  #cash;
  #initial;
  #positions = new Map();
  #intents = new Map();
  #events = [];
  #paused = false;
  #rules;
  #spentToday = 0n;
  constructor({ initialBalanceLamports = '5000000000', rules = {} } = {}) {
    this.#cash = parseUnsignedBigInt(initialBalanceLamports, 'initialBalanceLamports');
    this.#initial = this.#cash;
    this.#rules = { ...DEFAULT_RULES, ...rules };
  }
  get status() {
    return { mode: 'paper', network: 'simulated', liveTradingEnabled: false, cashLamports: this.#cash.toString(),
      initialBalanceLamports: this.#initial.toString(), paused: this.#paused, openPositions: this.#positions.size,
      spentTodayLamports: this.#spentToday.toString(), events: this.#events.length };
  }
  events() { return this.#events.map(e => ({ ...e })); }
  positions() { return [...this.#positions.values()].map(serialize); }
  intents() { return [...this.#intents.values()].map(e => ({ ...e })); }
  pause({ reason = 'operator' } = {}) {
    if (!this.#paused) { this.#paused = true; this.#log('PaperTradingPaused', { reason }); }
    return this.status;
  }
  resume() { throw new PaperError('EXPLICIT_REVIEW_REQUIRED', 'Resume requires a dedicated reviewed policy action; restart local simulation instead'); }
  #log(type, payload) { this.#events.push(Object.freeze({ id: randomUUID(), type, at: nowUTC(), mode: 'paper', ...payload })); }
  buy({ mint, amountLamports, priceLamports, tokenDecimals = 9, idempotencyKey }) {
    if (!validMint(mint)) throw new PaperError('INVALID_MINT', 'Invalid Solana mint address syntax');
    if (typeof idempotencyKey !== 'string' || !/^[A-Za-z0-9:_-]{8,100}$/.test(idempotencyKey)) {
      throw new PaperError('INVALID_IDEMPOTENCY_KEY', 'A stable 8-100 character idempotency key is required');
    }
    const amount = parseUnsignedBigInt(amountLamports, 'amountLamports');
    const price = parseUnsignedBigInt(priceLamports, 'priceLamports');
    if (this.#intents.has(idempotencyKey)) {
      const prev = this.#intents.get(idempotencyKey);
      if (prev.mint !== mint || prev.amountLamports !== amountLamports || prev.priceLamports !== priceLamports) throw new PaperError('IDEMPOTENCY_CONFLICT', 'Existing intent differs');
      return { ...prev, reused: true };
    }
    if (this.#paused) throw new PaperError('TRADING_PAUSED', 'Paper trading is paused');
    if (amount < this.#rules.minSpendLamports || amount > this.#rules.maxSpendLamports) throw new PaperError('RISK_SIZE', 'Order exceeds simulated risk limits');
    if (this.#spentToday + amount > this.#rules.maxDailySpendLamports) throw new PaperError('RISK_DAILY_BUDGET', 'Daily paper budget exceeded');
    if (!this.#positions.has(mint) && this.#positions.size >= this.#rules.maxPositions) throw new PaperError('RISK_POSITIONS', 'Position limit reached');
    const fee = this.#rules.feeLamports;
    if (amount + fee > this.#cash) throw new PaperError('INSUFFICIENT_BALANCE', 'Insufficient simulated SOL');
    const tokens = tokensForLamports(amount, price, tokenDecimals);
    if (tokens === 0n) throw new PaperError('DUST_QUANTITY', 'Order cannot buy a token base unit');
    const previous = this.#positions.get(mint);
    if (previous && previous.tokenDecimals !== tokenDecimals) throw new PaperError('DECIMALS_MISMATCH', 'Decimals mismatch');
    this.#cash -= amount + fee;
    this.#spentToday += amount;
    const position = previous ? { ...previous,
      quantityBaseUnits: previous.quantityBaseUnits + tokens,
      costLamports: previous.costLamports + amount + fee,
      lastPriceLamports: price } :
      { mint, tokenDecimals, quantityBaseUnits: tokens, costLamports: amount + fee, lastPriceLamports: price };
    this.#positions.set(mint, position);
    const receipt = Object.freeze({ id: randomUUID(), idempotencyKey, state: 'FILLED_PAPER', mint, side: 'buy',
      amountLamports, priceLamports, quantityBaseUnits: tokens.toString(), feeLamports: fee.toString(), mode: 'paper',
      simulated: true, at: nowUTC() });
    this.#intents.set(idempotencyKey, receipt);
    this.#log('PaperFillReconciled', { receiptId: receipt.id, mint, side: 'buy', amountLamports });
    return { ...receipt };
  }
  sell({ mint, quantityBaseUnits, priceLamports, idempotencyKey }) {
    if (!validMint(mint)) throw new PaperError('INVALID_MINT', 'Invalid mint');
    if (typeof idempotencyKey !== 'string' || !/^[A-Za-z0-9:_-]{8,100}$/.test(idempotencyKey)) throw new PaperError('INVALID_IDEMPOTENCY_KEY', 'Idempotency key required');
    const qty = parseUnsignedBigInt(quantityBaseUnits, 'quantityBaseUnits');
    const price = parseUnsignedBigInt(priceLamports, 'priceLamports');
    if (this.#intents.has(idempotencyKey)) {
      const prev = this.#intents.get(idempotencyKey);
      if (prev.mint !== mint || prev.quantityBaseUnits !== quantityBaseUnits || prev.priceLamports !== priceLamports || prev.side !== 'sell') throw new PaperError('IDEMPOTENCY_CONFLICT', 'Existing intent differs');
      return { ...prev, reused: true };
    }
    const position = this.#positions.get(mint);
    if (!position || qty === 0n || qty > position.quantityBaseUnits) throw new PaperError('INSUFFICIENT_TOKENS', 'Invalid sell quantity');
    if (price === 0n) throw new PaperError('INVALID_PRICE', 'Price must be positive');
    const gross = lamportsForTokens(qty, price, position.tokenDecimals);
    const fee = this.#rules.feeLamports;
    if (gross <= fee) throw new PaperError('SELL_BELOW_FEE', 'Estimated simulated proceeds below fee');
    const costClosed = position.costLamports * qty / position.quantityBaseUnits;
    const remaining = position.quantityBaseUnits - qty;
    if (remaining === 0n) this.#positions.delete(mint);
    else this.#positions.set(mint, { ...position, quantityBaseUnits: remaining, costLamports: position.costLamports - costClosed, lastPriceLamports: price });
    this.#cash += gross - fee;
    const receipt = Object.freeze({ id: randomUUID(), idempotencyKey, state: 'FILLED_PAPER',
      mint, side: 'sell', quantityBaseUnits, priceLamports, grossLamports: gross.toString(),
      feeLamports: fee.toString(), realizedPnlLamports: (gross - fee - costClosed).toString(), mode: 'paper',
      simulated: true, at: nowUTC() });
    this.#intents.set(idempotencyKey, receipt);
    this.#log('PaperFillReconciled', { receiptId: receipt.id, mint, side: 'sell', grossLamports: gross.toString() });
    return { ...receipt };
  }
}
