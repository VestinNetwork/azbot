/**
 * Paper-only strategy evaluator. This module emits an exit signal from a
 * hypothetical observed price. It neither fetches market data nor trades.
 */
import { parseUnsignedBigInt, PaperError, lamportsForTokens } from './paper-engine.mjs';
export function evaluateExit(position,{priceLamports,takeProfitBps=2500,stopLossBps=1200,trailingStopBps=0,peakPriceLamports}={}) {
  if (!position || !position.mint) throw new PaperError('POSITION_REQUIRED','Open simulated position required');
  for(const [k,v] of Object.entries({takeProfitBps,stopLossBps,trailingStopBps})) {
    if(!Number.isInteger(v)||v<0||v>10_000) throw new PaperError('INVALID_STRATEGY',k+' outside 0..10000 bps');
  }
  const price=parseUnsignedBigInt(priceLamports,'priceLamports');
  if(price<=0n) throw new PaperError('INVALID_PRICE','Price must be positive');
  const quantity=parseUnsignedBigInt(position.quantityBaseUnits,'quantityBaseUnits');
  const cost=parseUnsignedBigInt(position.costLamports,'costLamports');
  const valuation=lamportsForTokens(quantity,price,position.tokenDecimals);
  if(cost===0n) throw new PaperError('INVALID_COST_BASIS','Cost basis required');
  const profitBps=((valuation-cost)*10_000n)/cost;
  let peak=null;
  if(peakPriceLamports!==undefined) {
    peak=parseUnsignedBigInt(peakPriceLamports,'peakPriceLamports');
    if(peak<price) throw new PaperError('INVALID_PEAK','Peak price must be >= observed price');
  }
  const meetsStop=stopLossBps>0 && valuation*10_000n<=cost*BigInt(10_000-stopLossBps);
  const meetsProfit=takeProfitBps>0 && valuation*10_000n>=cost*BigInt(10_000+takeProfitBps);
  const trails=trailingStopBps>0 && peak!==null &&
    price*10_000n<=peak*BigInt(10_000-trailingStopBps);
  // Loss protection takes precedence if multiple triggers happen.
  const trigger=meetsStop?'STOP_LOSS':trails?'TRAILING_STOP':meetsProfit?'TAKE_PROFIT':null;
  return {mode:'paper',simulated:true,mint:position.mint,
    observedPriceLamports:price.toString(),
    valuationLamports:valuation.toString(),
    costLamports:cost.toString(),
    profitBps:profitBps.toString(),trigger,shouldExit:Boolean(trigger),
    warning:'Hypothetical manual price observation. No real exchange quote or guaranteed fill.'};
}
