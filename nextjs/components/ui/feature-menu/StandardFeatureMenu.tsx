import { Icon } from '@chakra-ui/react';
import { LinkIcon } from '@chakra-ui/icons';
import { BsGraphUp } from 'react-icons/bs';

import FeatureNavigationSection from '@/components/ui/feature-navigation-section';
import { FeatureNavigationSectionProps } from '@/components/ui/feature-navigation-section/FeatureNavigationSection';

export const standardFeatures: FeatureNavigationSectionProps = [
  {
    groupTitle: 'Links',
    groupIcon: <LinkIcon fontSize="sm" />,
    features: [
      {
        name: 'Create Link',
        link: '/dashboard/create-link'
      },
      {
        name: 'My Links',
        link: '/dashboard/links'
      }
    ]
  },
  {
    groupTitle: 'Analytics',
    groupIcon: <Icon as={BsGraphUp} fontSize="sm" />,
    features: [
      {
        name: 'Link Analytics',
        link: '/dashboard/analytics'
      }
    ]
  }
];

export default function StandardFeatureMenu({ close }: { close: () => void }) {
  return <FeatureNavigationSection props={standardFeatures} close={close} />;
}
