import React from 'react';
import { Form } from 'react-bootstrap';
import { UseFormRegisterReturn } from 'react-hook-form';
import styled from 'styled-components';
import RequiredInfo from '../Info/RequiredInfo';

const WarpInput = styled.div``;

const FormInputControlAngka: React.FC<{
  labelName?: string;
  required?: boolean;
  placeholder?: string;
  formGroupAs?: any;
  formGroup?: boolean;
  errorDiv?: boolean;
  as?: 'textarea' | any;
  rows?: any;
  isInvalid: boolean | undefined;
  message: any;
  maxlength?: number;
  register: UseFormRegisterReturn;

  type?:
    | 'text'
    | 'text'
    | 'password'
    | 'number'
    | 'color'
    | 'email'
    | 'tel'
    | 'date'
    | 'time'
    | 'datetime-local'
    | 'month';

  /** BARU: inputMode biar keyboard HP muncul angka / email / dll di HP */
  inputMode?:
    | 'none'
    | 'text'
    | 'decimal'
    | 'numeric'
    | 'tel'
    | 'search'
    | 'email'
    | 'url';

  className?: string;
  classNameLabel?: string;
  classNameControl?: string;
  autoFocus?: boolean;
  readOnly?: any;
}> = ({
  labelName,
  required = false,
  placeholder,
  isInvalid,
  message,
  maxlength,
  register,
  type = 'text',
  inputMode,                     // <-- tambahan baru
  formGroup = true,
  errorDiv = true,
  formGroupAs = undefined,
  as = undefined,
  rows = undefined,
  className = 'mb-3',
  classNameLabel = '',
  classNameControl = '',
  autoFocus = false,
  ...props
}) => {
  if (formGroup)
    return (
      <Form.Group as={formGroupAs} className={className}>
        {labelName && (
          <Form.Label className={classNameLabel}>
            {labelName}
            {required && <RequiredInfo />}
          </Form.Label>
        )}
        <WarpInput className={classNameControl}>
          <Form.Control
            type={type ?? 'text'}
            inputMode={inputMode}           // ← ini yang ditambah
            {...register}
            as={as}
            rows={rows}
            isInvalid={isInvalid}
            maxLength={maxlength}
            placeholder={placeholder ?? ''}
            autoFocus={autoFocus}
            {...props}
          />
          {errorDiv && (
            <Form.Control.Feedback type="invalid">
              {message}
            </Form.Control.Feedback>
          )}
        </WarpInput>
      </Form.Group>
    );

  // versi tanpa Form.Group
  return (
    <>
      <Form.Control
        type={type ?? 'text'}
        inputMode={inputMode}               // ← ini juga
        {...register}
        as={as}
        rows={rows}
        isInvalid={isInvalid}
        placeholder={placeholder ?? ''}
        className={className}
        {...props}
      />
      {errorDiv && (
        <Form.Control.Feedback type="invalid">
          {message}
        </Form.Control.Feedback>
      )}
    </>
  );
};

export default FormInputControlAngka;