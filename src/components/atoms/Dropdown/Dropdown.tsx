import { useState } from 'react';
import './Dropdown.scss';
import classNames from 'classnames';
import { DropdownInterface, DropdownProps } from './Dropdown.type';

export default function Dropdown({ options = [], placeholder = 'Выберите...' }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const [selected, setSelected] = useState<DropdownInterface[]>([]);

  const className = classNames({
    dropdown__selection: true,
    'dropdown__selection--active': isOpen,
  });

  const iconClassName = classNames({
    dropdown__icon: true,
    'dropdown__icon--rotated': !isOpen,
  });

  function toggleDropdown() {
    return setIsOpen(!isOpen);
  }

  function isOptionSelected(option: DropdownInterface) {
    return selected.some((item) => item.value === option.value);
  }

  function toggleOption(option: DropdownInterface) {
    isOptionSelected(option)
      ? setSelected((prev) => prev.filter((item) => item.value !== option.value))
      : setSelected((prev) => prev.concat(option));
  }

  function getSelectedLabels() {
    return selected.map((s) => s.label).join(', ') || placeholder;
  }
  return (
    <>
      <div className="dropdown">
        <div className={className} onClick={toggleDropdown}>
          <div className="dropdown__label body-xsmall body-xsmall--medium">{getSelectedLabels()}</div>

          <div className={iconClassName}>
            <img src="/icons/arrow.svg" alt="стрелка вниз" />
          </div>
        </div>

        {isOpen && (
          <ul className="dropdown__list body-xsmall body-xsmall--medium">
            {options.map((option) => {
              const dropdownOptionClassName = classNames({
                dropdown__option: true,
                'dropdown__option--selected': isOptionSelected,
              });

              return (
                <li key={option.value} className={dropdownOptionClassName} onClick={() => toggleOption(option)}>
                  <span>{option.label}</span>

                  {isOptionSelected(option) && <img src="/icons/check.svg" alt="галочка" className="dropdown__check" />}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
