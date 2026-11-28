import { createFileRoute } from '@tanstack/react-router';
import { Analytics } from '@/components/karenbench/analytics';
import { PageHeading } from '@/components/karenbench/common';
import { publicDataOptions } from '@/lib/karenbench/queries';
import { head } from '@/lib/karenbench/scoring';
export const Route=createFileRoute('/analytics')({head:()=>head('Behavioral intelligence, quantified.','Explore verified score trends, behavioral distributions, and provider comparisons.'),loader:({context})=>context.queryClient.ensureQueryData(publicDataOptions),component:Page});
function Page(){return <div className="shell pb-12"><PageHeading label='research analytics' title='Behavioral intelligence, quantified.' description='Explore verified score trends, behavioral distributions, and provider comparisons.'/><Analytics/></div>}