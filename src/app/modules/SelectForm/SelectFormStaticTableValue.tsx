import { ReactSelectStyle } from '@app/configs/react-select.config';
import React from 'react';
import { Controller } from 'react-hook-form';
import Select from 'react-select';

export default function SelectFormStatic({
  control,
  errors,
  fieldName,
  placeholder = 'Pilih...',
  options,
  defaultValue = '',
  disabled,
  isClearable = true,
  onChange, // Tambahkan prop onChange
  value, // Tambahkan prop value untuk mengambil nilai dari luar
}: SelectFormStaticTableValue) {

  return (
    <>
      <Controller
        control={control}
        defaultValue={defaultValue}
        name={fieldName}
        rules={{
          required: true,
        }}
        // render={({ field: { onChange: fieldOnChange, value, ref } }) => (
          render={({ field: { onChange: fieldOnChange, ref } }) => (
          <Select
            placeholder={placeholder}
            styles={ReactSelectStyle}
            classNamePrefix={`${errors[fieldName] ? 'is-invalid' : ''}`}
            inputRef={ref}
            isDisabled={disabled}
            isClearable={isClearable}
            value={options.find((c: any) => c.value === value)} // Gunakan find untuk mendapatkan nilai yang sesuai
            onChange={(val: any) => {
              fieldOnChange(val?.value); // Mengubah nilai pada React Hook Form
              if (onChange) {
                onChange({ [fieldName]: val?.value }); // Mengirimkan fieldName=isi ke onChange handler
              }
            }}
            options={options}
          />
        )}
      />
      {errors[fieldName] && (
        <div className='invalid-feedback d-block'>
          {errors[fieldName]?.message}
        </div>
      )}
    </>
  );
}

interface SelectFormStaticTableValue {
  control: any;
  errors: any;
  fieldName: string;
  placeholder?: string;
  options: any;
  defaultValue?: any;
  disabled?: boolean;
  isClearable?: boolean;
  value?: any; // Tambahkan prop value ke interface
  onChange?: (value: any) => void; // Tambahkan onChange ke interface
}
