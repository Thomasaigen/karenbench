import { createFileRoute } from '@tanstack/react-router';
import { Laboratory } from '@/components/karenbench/laboratory';
import { PageHeading } from '@/components/karenbench/common';
import { publicDataOptions } from '@/lib/karenbench/queries';
import { head } from '@/lib/karenbench/scoring';
export const Route=createFileRoute('/benchmark')({head:()=>head('The evaluation laboratory','Less lecturing. More answering. Test a real AI response against the Karen Index.'),loader:({context})=>context.queryClient.ensureQueryData(publicDataOptions),component:Page});
function Page(){return <div className="shell pb-12"><PageHeading label='benchmark laboratory' title='The evaluation laboratory' description='Less lecturing. More answering. Test a real AI response against the Karen Index.'/><Laboratory/></div>}