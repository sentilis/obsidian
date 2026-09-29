import type { RestClient } from '@sentilis/sdk';

type PrimeListResponse = Awaited<ReturnType<RestClient['listPrime']>>;

export type PrimeItem = PrimeListResponse['data'][number];
