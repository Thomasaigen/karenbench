import { queryOptions } from '@tanstack/react-query';
import { getPublicData } from './evaluation.functions';
export const publicDataOptions=queryOptions({queryKey:['public-benchmark'],queryFn:()=>getPublicData(),staleTime:30_000});