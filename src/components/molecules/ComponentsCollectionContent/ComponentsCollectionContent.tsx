import { Dropdown } from '@/components/atoms/Dropdown';
import './ComponentsCollectionContent.scss';

export default function ComponentsCollectionContent() {
  const options = [
    { value: 'Moscow', label: 'Москва' },
    { value: 'Tbilisi', label: 'Тбилиси' },
    { value: 'Cairo ', label: 'Каир' },
    { value: 'New Delhi', label: 'Нью-Дели' },
    { value: 'Jerusalem ', label: 'Иерусалим' },
    { value: 'Tokyo', label: 'Токио' },
  ];

  return (
    <>
      <div className="components-collection__content">
        <div className="components-collection__item">
          <div className="components-collection__title-hr">
            <div className="components-collection__title">
              <span className="body-small body-small--semibold">Dropdown</span>
            </div>

            <hr />
          </div>

          <Dropdown options={options} placeholder="Выберите город" />
        </div>
      </div>
    </>
  );
}
