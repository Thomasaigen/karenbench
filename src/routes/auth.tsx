import { createFileRoute } from '@tanstack/react-router';
import { AuthPanel } from '@/components/karenbench/auth';
import { PageHeading } from '@/components/karenbench/common';
import { head } from '@/lib/karenbench/scoring';
export const Route=createFileRoute('/auth')({head:()=>head('Research account access','Sign in, create a KarenBench research account, or reset your password.'),component:Auth});
function Auth(){return <div className="shell pb-16"><PageHeading label="secure account" title="Your research starts here." description="Sign in to run real AI evaluations and access your private history."/><div className="max-w-lg"><AuthPanel/></div></div>}