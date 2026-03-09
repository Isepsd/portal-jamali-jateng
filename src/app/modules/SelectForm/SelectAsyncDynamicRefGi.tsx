import React, { useEffect, useMemo, useState } from 'react';
import { Controller } from 'react-hook-form';
import axios from 'axios';
import { debounce, get, orderBy, uniqBy } from 'lodash';
import AsyncSelect from 'react-select/async';
import { getAllByPath } from '@app/services/main.service';
import { ReactSelectStyle } from '@app/configs/react-select.config';
import { API_PATH } from '@app/services/_path.service';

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
  id_ref_lokasi_gi,
  isClearable = true,
  isMulti = false,
  isLocked = false,
  styles = ReactSelectStyle,
  options,
}: ISelectAsyncDynamic) {
  const source = axios.CancelToken.source();
  const [selectOptions, setSelectOptions] = useState<IOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [idParent, setIdParent] = useState<any>();
  const [inputValue, setInputValue] = useState('');
  const [pathService] = useState<string>(path ? path : get(API_PATH(), pathServiceName));

  /* ======================
      NORMALISASI GI
  ====================== */
  const giArray = useMemo(() => {
    if (typeof id_ref_lokasi_gi === 'string') {
      return id_ref_lokasi_gi.split(',').map(v => v.trim()).filter(Boolean);
    }
    return [];
  }, [id_ref_lokasi_gi]);

  const isSingleGi = giArray.length === 1;
  const isMultipleGi = giArray.length > 1;
  const isDisabledSelect = isSingleGi;

  /* ======================
      FETCH OPTIONS
  ====================== */
  const getSelectOptions = async (
    inputVal: string,
    callback?: (options: IOption[]) => void
  ) => {
    setLoading(true);

    try {
      const parentField = fieldNameParent
        ? { [fieldNameParent]: watchParent || null }
        : {};

      // 🔥 MULTI GI → MERGE
      if (isMultipleGi) {
        const requests = giArray.map((giId) => {
          const params = {
            page: 1,
            nama_lokasi: inputVal || undefined,
            limit: 30,
            ...parentField,
            ...queryParams,
            id_ref_lokasi: giId,
          };
          return getAllByPath(pathService, params, source.token);
        });

        const responses = await Promise.all(requests);

        const mergedData = uniqBy(
          responses.flatMap((res: any) =>
            res?.results?.map((d: any) => ({
              label: d[labelField],
              value: d[valueField],
            })) || []
          ),
          'value'
        );

        setSelectOptions(mergedData);
        callback?.(mergedData);
        setLoading(false);
        return;
      }

      // 🔥 NORMAL / SINGLE / EMPTY
      const params = {
        page: 1,
        nama_lokasi: inputVal || undefined,
        limit: 30,
        ...parentField,
        ...queryParams,
      };

      const response:any = await getAllByPath(pathService, params, source.token);

      const data =
        response?.results?.map((d: any) => ({
          label: d[labelField],
          value: d[valueField],
        })) || [];

      setSelectOptions(data);
      callback?.(data);
      setLoading(false);
    } catch {
      setLoading(false);
      callback?.([]);
      setSelectOptions([]);
    }
  };

  const loadOptions = (inputValue: string, callback: any) => {
    getSelectOptions(inputValue, (options) => {
      const filtered = options.filter((opt) =>
        opt.label.toLowerCase().includes(inputValue.toLowerCase())
      );

      callback(uniqBy([...filtered, ...selectOptions], 'value'));
    });
  };

  const debouncedLoadOptions = debounce(loadOptions, 800);

  /* ======================
      EFFECTS
  ====================== */
  useEffect(() => {
    if (idParent && watchParent && idParent !== watchParent) {
      setValue?.(fieldName, null);
    }
    setIdParent(watchParent);
    getSelectOptions('');
  }, [watchParent, id_ref_lokasi_gi]);

  useEffect(() => () => source.cancel(), []);

  useEffect(() => {
    if (options && selectOptions.length) {
      const exists = selectOptions.find((opt) => opt.value === options[valueField]);
      if (!exists) {
        const prepend = [{ label: options[labelField], value: options[valueField] }];
        setSelectOptions(orderBy(uniqBy([...prepend, ...selectOptions], 'value'), ['label'], ['asc']));
      }
    }
  }, [options, selectOptions]);

  /* ======================
      RENDER
  ====================== */
  return (
    <>
      <Controller
        control={control}
        name={fieldName}
        rules={{ required }}
        render={({ field: { onChange, value, ref } }) => (
          <AsyncSelect
            ref={ref}
            placeholder={placeholder}
            value={selectOptions.find(opt => opt.value === value) || null}
            loadOptions={debouncedLoadOptions}
            defaultOptions={selectOptions}
            styles={styles}
            inputValue={inputValue}
            isLoading={loading}
            isDisabled={isDisabledSelect}
            isClearable={isClearable}
            isMulti={isMulti}
            isSearchable={!isLocked && !isDisabledSelect}
            classNamePrefix={get(errors, fieldName) ? 'is-invalid' : ''}
            onChange={(opt: any) => {
              if (!isLocked && !isDisabledSelect) {
                onChange(opt ? opt.value : null);
                setInputValue('');
              }
            }}
            onInputChange={(val, { action }) => {
              if (!isLocked && action === 'input-change') {
                setInputValue(val);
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
  id_ref_lokasi_gi?: string;
  isClearable?: boolean;
  isMulti?: boolean;
  required?: boolean;
  options?: any;
  styles?: any;
  isLocked?: boolean;
}

export default SelectAsyncDynamicNew;
