import { ComponentsCollectionHeader } from '@/components/molecules/ComponentsCollectionHeader';
import { ComponentsCollectionContent } from '@/components/molecules/ComponentsCollectionContent';
import './ComponentsCollection.scss';

export default function ComponentsCollection() {
  return (
    <>
      <div className="components-collection__main">
        <ComponentsCollectionHeader />

        <ComponentsCollectionContent componentName="Dropdown" />

        <ComponentsCollectionContent componentName="Dropdown" />

        <ComponentsCollectionContent componentName="Dropdown" />
      </div>
    </>
  );
}
