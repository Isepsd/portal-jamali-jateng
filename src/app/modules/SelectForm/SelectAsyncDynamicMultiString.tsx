import React, { useEffect, useState } from 'react';
import { Controller } from 'react-hook-form';
import axios from 'axios';
import { debounce, get, orderBy } from 'lodash';
import AsyncSelect from 'react-select/async';
import { getAllByPath } from '@app/services/main.service';
import { ReactSelectStyle } from '@app/configs/react-select.config';
import { API_PATH } from '@app/services/_path.service';

interface IOption {
  readonly value: string;
  readonly label: string;
  readonly color?: string;
  readonly isFixed?: boolean;
  readonly isDisabled?: boolean;
}

function SelectAsyncDynamicMultiString({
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
  isDisabled = false,
  isClearable = true,
  isMulti = false,
  styles = ReactSelectStyle,
  options,
}: ISelectAsyncDynamicMultiString) {
  const source = axios.CancelToken.source();
  const [selectOptions, setSelectOptions] = useState<any>();
  const [selectOptionsTemp, setSelectOptionsTemp] = useState<any>();
  const [loading, setLoading] = useState(false);
  const [idParent, setIdParent] = useState();
  const [pathService] = useState<string>(
    path ? path : get(API_PATH(), pathServiceName)
  );

  /** Fungsi utama fetch + search */
  const getSelectOptions = (
    inputVal: any,
    callback?: (options: IOption[]) => void
  ) => {
    setLoading(true);

    try {
      const parentField = fieldNameParent
        ? { [fieldNameParent]: watchParent ? watchParent : null }
        : {};

      // search pakai labelField
      const searchParam = inputVal ? { [labelField]: inputVal } : {};

      const params = {
        page: 1,
        limit: 30,
        ...parentField,
        ...queryParams,
        ...searchParam,
        sort_by: labelField,
      };

      if (isDisabled) {
        setLoading(false);
        return false;
      }

      getAllByPath(pathService, params, source.token)
        .then((response: any) => {
          let data = response?.results.map((d: any) => {
            let label: any = d[labelField];
            if (d?.jabatan?.nama) {
              label = `${d[labelField]} - ${d?.jabatan?.nama}`;
            }
            return {
              label: label,
              value: d[valueField],
            };
          });

          setLoading(false);
          if (callback && data) callback(data);

          setSelectOptions(data);
          setSelectOptionsTemp(data);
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

  /** Debounce untuk search */
  const debouncedSearchHandler:any = debounce(getSelectOptions, 800);

  /** Reset jika parent berubah */
  useEffect(() => {
    if (idParent && watchParent && idParent !== watchParent) {
      if (setValue) setValue(fieldName, null);
    }
    setIdParent(watchParent);
    getSelectOptions(undefined);
  }, [watchParent]);

  /** Cleanup axios cancel */
  useEffect(() => {
    return () => {
      source.cancel();
      setSelectOptions(undefined);
    };
  }, []);

  /** Inject default option jika belum ada */
  useEffect(() => {
    if (options && selectOptionsTemp) {
      const checkOptionExist = get(
        selectOptionsTemp.filter((f: any) => f?.value === options[valueField]),
        '0'
      );
      if (!checkOptionExist) {
        const prependOptions = [
          { label: options[labelField], value: options[valueField] },
        ];
        const merged = orderBy(
          [...prependOptions, ...(selectOptions || [])],
          ['label'],
          ['asc']
        );
        setSelectOptions(merged);
      }
    }
  }, [options, selectOptionsTemp]);

  return (
    <>
      <Controller
        control={control}
        defaultValue=''  // pastikan awal string kosong
        name={fieldName}
        rules={{ required: required }}
        render={({ field: { onChange, value, ref } }) => {
          // Force value jadi string, kalau array gabungkan dengan koma
          const safeValue = Array.isArray(value) 
            ? value.join(',') 
            : (typeof value === 'string' ? value : (value ?? ''));

          // Debug sementara (hapus nanti)
          // console.log(`Safe value for ${fieldName}:`, typeof safeValue, safeValue);

          return (
            <>
              {isMulti ? (
                <AsyncSelect
                  placeholder={placeholder}
                  ref={ref}
                  value={
                    safeValue
                      ? safeValue.split(',').map((v:any) => v.trim()).filter(Boolean).map((v: string) =>
                          selectOptions?.find((opt: any) => opt.value === v) || { label: v, value: v }
                        )
                      : []
                  }
                  onChange={(val: any) => {
                    // val = array object pilihan
                    const selectedValues = val ? val.map((x: any) => x.value) : [];
                    onChange(selectedValues.join(',')); // selalu string
                  }}
                  classNamePrefix={`${get(errors, fieldName) ? 'is-invalid' : ''}`}
                  loadOptions={debouncedSearchHandler}
                  defaultOptions={selectOptions}
                  styles={styles}
                  isLoading={loading}
                  isDisabled={isDisabled}
                  isClearable={isClearable}
                  isMulti={true}
                />
              ) : (
                <AsyncSelect
                  placeholder={placeholder}
                  ref={ref}
                  value={selectOptions?.find((c: any) => c.value === safeValue) || null}
                  onChange={(val: any) => onChange(val?.value ? val.value : null)}
                  classNamePrefix={`${get(errors, fieldName) ? 'is-invalid' : ''}`}
                  loadOptions={debouncedSearchHandler}
                  defaultOptions={selectOptions}
                  styles={styles}
                  isLoading={loading}
                  isDisabled={isDisabled}
                  isClearable={isClearable}
                />
              )}
            </>
          );
        }}
      />
      {get(errors, fieldName) && (
        <div className='invalid-feedback d-block'>
          {get(errors, fieldName)?.message}
        </div>
      )}
    </>
  );
}

interface ISelectAsyncDynamicMultiString {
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
  isDisabled?: boolean;
  isClearable?: boolean;
  isSearchable?: boolean;
  isMulti?: boolean;
  required?: boolean;
  options?: any;
  defaultValue?: any;
  styles?: any;
}

export default SelectAsyncDynamicMultiString;
