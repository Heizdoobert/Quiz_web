if (typeof (globalThis as any).Iterator === 'undefined' || !(globalThis as any).Iterator.prototype?.[Symbol.iterator]) {
  (globalThis as any).Iterator = class Iterator {
    [Symbol.iterator]() {
      return this;
    }
  };
}

process.env.SUPABASE_URL = 'https://test.supabase.co';
process.env.SUPABASE_PUBLISHABLE_KEY = 'test_pub_key';
process.env.SUPABASE_SECRET_KEY = 'test_secret_key';
process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co';
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test_pub_key';

process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID = 'test_wallet_connect_id';

process.env.NEXT_PUBLIC_QUIZ_TOKEN_ADDRESS = '0x1111111111111111111111111111111111111111';
process.env.NEXT_PUBLIC_QUIZ_BADGE_ADDRESS = '0x2222222222222222222222222222222222222222';
process.env.NEXT_PUBLIC_CONTEST_ESCROW_ADDRESS = '0x3333333333333333333333333333333333333333';
process.env.NEXT_PUBLIC_CHAIN_ID = '84532';

process.env.REWARD_SIGNER_PRIVATE_KEY = '0x9999999999999999999999999999999999999999999999999999999999999999';
