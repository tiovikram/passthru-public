import Section from '@/components/ui/common/section';

import ABTestingFeature from '@/components/ui/features/ABTestingFeature';
import CreateLinkPreviewsFeature from '@/components/ui/features/CreateLinkPreviewsFeatures';
import LinkAnalyticsFeature from '@/components/ui/features/LinkAnalyticsFeature';

export default function Features({}) {
  return (
    <Section
      sectionTitle={'Features'}
      sectionDescription={'Explore the features below'}
      children={
        <>
          <CreateLinkPreviewsFeature />
          <ABTestingFeature />
          <LinkAnalyticsFeature />
        </>
      }
    ></Section>
  );
}
