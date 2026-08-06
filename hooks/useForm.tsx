"use client";

import { useState } from "react";

interface schemaObject {
  pattern: RegExp;
}

interface schemaParamObject {
  [key: string]: schemaObject;
}

interface schemaReturnObject {
  value: string;
  pattern: RegExp;
  isValid: boolean;
  isTouched: boolean;
}

const useForm = (
  schema: schemaParamObject,
): {
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  newSchema: { [key: string]: schemaReturnObject };
  clearForm: () => void;
} => {
  const generatedSchema: { [key: string]: schemaReturnObject } = {};

  for (const key in schema) {
    generatedSchema[key] = {
      ...schema[key],
      isValid: false,
      isTouched: false,
      value: "",
    };
  }

  const [newSchema, setNewSchema] = useState<{
    [key: string]: schemaReturnObject;
  }>(generatedSchema);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ): void => {
    const { value, name } = e.target;
    setNewSchema((prev) => ({
      ...prev,
      [name]: {
        ...prev[name],
        value: value.trim(),
        isTouched: true,
        isValid: Boolean(prev[name]?.pattern?.test(value)),
      },
    }));
  };

  const clearForm = (): void => {
    const clearFormState = (prev: { [key: string]: schemaReturnObject }) => {
      const clearedSchema: { [key: string]: schemaReturnObject } = { ...prev };
      for (const key in clearedSchema) {
        clearedSchema[key] = {
          ...clearedSchema[key],
          value: "",
          isTouched: false,
        };
      }
      return clearedSchema;
    };
    setNewSchema(clearFormState);
  };

  return { handleChange, newSchema, clearForm };
};

export default useForm;
