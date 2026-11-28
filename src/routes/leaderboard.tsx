import { createFileRoute } from '@tanstack/react-router';
import { Leaderboard } from '@/components/karenbench/leaderboard';
import { PageHeading } from '@/components/karenbench/common';
import { publicDataOptions } from '@/lib/karenbench/queries';
import { head } from '@/lib/karenbench/scoring';
export const Route=createFileRoute('/leaderboard')({head:()=>head('Global leaderboard','Compare AI attitude, not just intelligence.'),loader:({context})=>context.queryClient.ensureQueryData(publicDataOptions),component:Page});
function Page(){return <div className="shell pb-12"><PageHeading label='global index' title='Global leaderboard' description='Compare AI attitude, not just intelligence.'/><Leaderboard/></div>}