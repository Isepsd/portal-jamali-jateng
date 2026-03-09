import React, { FC } from 'react';
import { Form } from 'react-bootstrap';
// import { useFormContext } from 'react-hook-form';

type Props = {
  errors: any;
  register: any;
  setValue: any;
  type?: string;
  fieldName?: string;
  disabled?: boolean;
  step?: number;
};

const InputDate: FC<Props> = ({
  errors,
  register,
  // setValue,
  type = 'date',
  fieldName = 'date',
  disabled = false,
  step = 0
}) => {
  // const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const value = e.target.value;
  //   setValue(fieldName, value === '' ? null : value);
  // };

  return (
    <div className="icheck-primary">
      <Form.Control
        {...register} // ini sudah hasil dari register di atas
        isInvalid={!!errors[fieldName]}
        type={type}
        disabled={disabled}
        step={step}
      />
      <Form.Control.Feedback type="invalid">
        {errors[fieldName]?.message}
      </Form.Control.Feedback>
    </div>
  );
};

export default InputDate;
