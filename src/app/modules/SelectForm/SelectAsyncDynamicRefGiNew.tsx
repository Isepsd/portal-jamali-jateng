import React, { useEffect, useState } from 'react';
import { Controller } from 'react-hook-form';
import axios from 'axios';
import { debounce, get, orderBy, uniqBy } from 'lodash';
import AsyncSelect from 'react-select/async';
import { getAllByPath } from '@app/services/main.service';
import { ReactSelectStyle } from '@app/configs/react-select.config';
import { API_PATH } from '@app/services/_path.service';
// import { useSelector } from 'react-redux';

interface IOption {
  readonly value: string;
  readonly label: string;
}

function SelectAsyncDynamicNew({
  control,
  fieldName,
  fieldNameParent,
  watchParent,
  errors,
  placeholder = 'Pilih...',
  pathServiceName,
  path,
  labelField,
  valueField,
  queryParams = {},
  setValue,
  required = false,
  // id_ref_lokasi_gi,
  // isDisabled = false,
  isClearable = true,
  isMulti = false,
  isLocked = false,  // New prop for locking the field
  styles = ReactSelectStyle,
  options,
}: ISelectAsyncDynamic) {
  const source = axios.CancelToken.source();
  const [selectOptions, setSelectOptions] = useState<IOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [idParent, setIdParent] = useState();
  const [inputValue, setInputValue] = useState(''); // State for storing input value
  const [pathService] = useState<string>(path ? path : get(API_PATH(), pathServiceName));
// const { currentUser } = useSelector((state: any) => state.auth);
  const getSelectOptions = (inputVal: string, callback?: (options: IOption[]) => void) => {
    setLoading(true);

    try {
      const parentField = fieldNameParent ? { [fieldNameParent]: watchParent || null } : {};

      const params = {
        page: 1,
        keyword: inputVal || undefined,
        limit: 30,
        ...parentField,
        ...queryParams,
     
      };

      getAllByPath(pathService, params, source.token)
        .then((response: any) => {
          const data = response?.results.map((d: any) => ({
            label: d[labelField],
            value: d[valueField],
          }));

          setLoading(false);
          if (callback) {
            callback(data);
          }

          setSelectOptions(data);
        })
        .catch(() => {
          setLoading(false);
          if (callback) callback([]);
          else setSelectOptions([]);
        });
    } catch {
      setLoading(false);
    }
  };

  const loadOptions = (inputValue: string, callback: any) => {
    getSelectOptions(inputValue, (options) => {
      const filteredOptions = options.filter((option) =>
        option.label.toLowerCase().includes(inputValue.toLowerCase())
      );

      const combinedOptions = uniqBy([...filteredOptions, ...selectOptions], 'value');
      callback(combinedOptions);
    });
  };

  const debouncedLoadOptions = debounce(loadOptions, 1000);

  useEffect(() => {
    if (idParent && watchParent && idParent !== watchParent) {
      if (setValue) setValue(fieldName, null);
    }
    setIdParent(watchParent);
    getSelectOptions('');
  }, [watchParent]);

  useEffect(() => {
    return () => {
      source.cancel();
    };
  }, []);
//  const allowedRoles = [
//   "1b4aa951-e537-483a-9b03-715f4062111e",
//   "d62918b6-13b9-429b-a48b-bfebd3f28c4f",
//   "080eac59-0928-4786-be80-4509c3927afe",
//   "561c8b90-1caa-46a2-82f1-7eb95c5de5e3"
// ];

// const isDisabledSelect = !!id_ref_lokasi_gi && !allowedRoles.includes(currentUser?.roleId);

  useEffect(() => {
    if (options && selectOptions.length) {
      const checkOptionExist = selectOptions.find((opt) => opt.value === options[valueField]);
      if (!checkOptionExist) {
        const prependOptions = [{ label: options[labelField], value: options[valueField] }];
        setSelectOptions(orderBy(uniqBy([...prependOptions, ...selectOptions], 'value'), ['label'], ['asc']));
      }
    }
  }, [options, selectOptions]);

  return (
    <>
      <Controller
        control={control}
        defaultValue=""
        name={fieldName}
        rules={{ required }}
        render={({ field: { onChange, value, ref } }) => (
          <AsyncSelect
            placeholder={placeholder}
            ref={ref}
            value={
              selectOptions.find((opt) => opt.value === value) ||
              { label: inputValue, value: inputValue } // Ensure the inputValue is kept as a selectable option
            }
            onChange={(selectedOption: any) => {
              if (!isLocked) { // Prevent changes if isLocked is true
                onChange(selectedOption ? selectedOption.value : null);
                setInputValue(''); // Clear inputValue when an option is selected
              }
            }}
            onInputChange={(newValue, { action }) => {
              if (!isLocked && action === 'input-change') { // Prevent input change if isLocked is true
                setInputValue(newValue); // Save the current input value
              }
            }}
            onBlur={() => {
              if (!isLocked && inputValue) { // Set value on blur if not locked
                const matchingOption = selectOptions.find((opt) => opt.label === inputValue);
                if (matchingOption) {
                  onChange(matchingOption.value);
                } else {
                  onChange(inputValue); // If no matching option, use the inputValue
                }
              }
            }}
            classNamePrefix={`${get(errors, fieldName) ? 'is-invalid' : ''}`}
            loadOptions={debouncedLoadOptions}
            defaultOptions={selectOptions}
            styles={styles}
            inputValue={inputValue} // Keep the input value in sync
            isLoading={loading}
            isDisabled={isLocked} // Disable select if isLocked is true
            isClearable={isClearable}
            isMulti={isMulti}
            isSearchable={!isLocked} // Disable search if isLocked is true
            onMenuOpen={() => {
              if (!isLocked) {
                // Update inputValue when the menu opens
                const selectedOption = selectOptions.find((opt) => opt.value === value);
                if (selectedOption) {
                  setInputValue(selectedOption.label);
                }
              }
            }}
          />
        )}
      />
      {get(errors, fieldName) && (
        <div className="invalid-feedback d-block">
          {get(errors, fieldName)?.message}
        </div>
      )}
    </>
  );
}

interface ISelectAsyncDynamic {
  pathServiceName: string;
  path?: string;
  labelField: any;
  valueField: any;
  queryParams?: any;
  fieldName: string;
  fieldNameParent?: string;
  watchParent?: any;
  control: any;
  errors: any;
  placeholder?: string;
  setValue?: any;
  id_ref_lokasi_gi?: any;
  // isDisabled?: boolean;
  isClearable?: boolean;
  isMulti?: boolean;
  required?: boolean;
  options?: any;
  defaultValue?: any;
  styles?: any;
  isLocked?: boolean; // New prop to lock the input
}

export default SelectAsyncDynamicNew;
