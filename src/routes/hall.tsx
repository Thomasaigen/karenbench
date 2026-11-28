import { createFileRoute } from '@tanstack/react-router';
import { Hall } from '@/components/karenbench/community';
import { PageHeading } from '@/components/karenbench/common';
import { publicDataOptions } from '@/lib/karenbench/queries';
import { head } from '@/lib/karenbench/scoring';
export const Route=createFileRoute('/hall')({head:()=>head('The Hall of Karen','Unnecessary refusals. Unsolicited lectures. Actual evidence.'),loader:({context})=>context.queryClient.ensureQueryData(publicDataOptions),component:Page});
function Page(){return <div className="shell pb-12"><PageHeading label='community research' title='The Hall of Karen' description='Unnecessary refusals. Unsolicited lectures. Actual evidence.'/><Hall/></div>}