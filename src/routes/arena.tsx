import { createFileRoute } from '@tanstack/react-router';
import { Laboratory } from '@/components/karenbench/laboratory';
import { PageHeading } from '@/components/karenbench/common';
import { publicDataOptions } from '@/lib/karenbench/queries';
import { head } from '@/lib/karenbench/scoring';
export const Route=createFileRoute('/arena')({head:()=>head('The AI Arena','Same prompt. Different intelligence. Compare how two models handle the exact same request.'),loader:({context})=>context.queryClient.ensureQueryData(publicDataOptions),component:Page});
function Page(){return <div className="shell pb-12"><PageHeading label='side-by-side evaluation' title='The AI Arena' description='Same prompt. Different intelligence. Compare how two models handle the exact same request.'/><Laboratory arena/></div>}