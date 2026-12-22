import type { Metadata } from 'next';
import StudioCostPage from '@/components/marketing/studio-cost-page';
import { studioCalculators } from '@/lib/studio-calculators';
const item=studioCalculators[1];
export const metadata:Metadata={title:item.title,description:item.description,alternates:{canonical:item.path},openGraph:{title:item.title,description:item.description,url:item.path}};
export default function CalculatorPage(){return <StudioCostPage kind="pricing"/>;}
