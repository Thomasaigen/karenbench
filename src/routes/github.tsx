import { createFileRoute } from '@tanstack/react-router';
import { Github } from 'lucide-react';
import { PageHeading } from '@/components/karenbench/common';
import { head } from '@/lib/karenbench/scoring';
export const Route=createFileRoute('/github')({head:()=>head('Open research and source','KarenBench source release status and transparent research resources.'),component:Source});
function Source(){return <div className="shell pb-16"><PageHeading label="open research" title="Transparent by principle." description="An inspectable methodology. An open public index. Source release information, without invented links."/><a className="panel flex items-center gap-3 p-6" href="https://github.com/Thomasaigen/karenbench" target="_blank" rel="noopener noreferrer"><Github/> View KarenBench on GitHub</a></div>}