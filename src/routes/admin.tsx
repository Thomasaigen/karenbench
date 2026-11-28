import { createFileRoute } from '@tanstack/react-router';
import { Administration } from '@/components/karenbench/community';
import { PageHeading } from '@/components/karenbench/common';
import { publicDataOptions } from '@/lib/karenbench/queries';
import { head } from '@/lib/karenbench/scoring';
export const Route=createFileRoute('/admin')({head:()=>head('Research administration','Review real evaluations and community evidence before they enter the public index.'),loader:({context})=>context.queryClient.ensureQueryData(publicDataOptions),component:Page});
function Page(){return <div className="shell pb-12"><PageHeading label='administration' title='Research administration' description='Review real evaluations and community evidence before they enter the public index.'/><Administration/></div>}