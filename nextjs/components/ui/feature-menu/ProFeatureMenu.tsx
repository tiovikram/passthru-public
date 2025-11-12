import { PiFlaskDuotone } from 'react-icons/pi';

import FeatureNavigationSection from '@/components/ui/feature-navigation-section';
import { FeatureNavigationSectionProps } from '@/components/ui/feature-navigation-section/FeatureNavigationSection';

import { standardFeatures } from './StandardFeatureMenu';

const proFeatures: FeatureNavigationSectionProps = standardFeatures.concat([
  {
    groupTitle: 'A/B Testing',
    groupIcon: <PiFlaskDuotone />,
    features: [
      {
        name: 'A/B Testing',
        link: '/dashboard/ab-testing'
      }
    ]
  }
]);
export default function ProFeatureMenu({ close }: { close: () => void }) {
  return <FeatureNavigationSection props={proFeatures} close={close} />;
}
