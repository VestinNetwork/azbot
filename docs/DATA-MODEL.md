# Database Logical Model
## Primary entities
users(id,role,status,mfa_policy), sessions(id,user_id,expires), wallets(id,owner_id,public_key,signer_ref,mode), tokens(mint,program_id,decimals,metadata_hash), markets(id,dex,base_mint,quote_mint,pool_address), token_risk_reports(id,mint,policy_version,evidence,flags,expires_at), strategies(id,user_id,version,config,status,mode), trade_intents(id,idempotency_key,wallet_id,strategy_id,side,amount,status,mode,policy_version), quotes(id,intent_id,route_data,min_output,fee_estimate,slot,expires_at), transactions(id,intent_id,signature,blockhash,last_valid_block_height,submit_state), fills(id,intent_id,mint_in,mint_out,raw_in,raw_out,fee_lamports,slot), positions(id,wallet_id,mint,quantity_base_units,cost_basis,mode), market_snapshots(id,mint,price_source,slot,observed_at), risk_events(id,intent_id,reason,severity), audit_events(id,actor_id,event_kind,resource_id,diff_hash,created_at).
## Constraints
Unique wallet+idempotency_key under tenant scope; unique signature; foreign keys on all financial event links; append-only fills and audit logs; avoid destructive hard deletes; transactions and outbox committed atomically.
## Monetary precision
Use bigint/numeric for on-chain base units; decimals stored per token and validated; no IEEE float in financial calculation. Report display values separately.
## Order / settlement invariants
A fill references a reconciled transaction; no terminal FILLED status without fill evidence; every budget reservation has released or settled state; snapshots never override on-chain inventory.
## Scale
Partition time-series / event tables by month/volume when necessary; indexes on (wallet_id,status), (mint,observed_at), (signature), (intent_id,created_at). Retention after privacy/legal review, not before.
## Migration policy
Reversible expand/migrate/contract, dry-run on copy, backups and rollbacks, test initial empty install and upgrade from previous version.
