"use client";
import { useState } from "react";
export type ValueProps<T> = {
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  className?: string;
  label?: string;
  name?: string;
  disabled?: boolean;
};
export function useValue<T>(
  props: ValueProps<T>,
  fallback: T,
): [T, (v: T) => void] {
  const [local, setLocal] = useState<T>(
    props.defaultValue === undefined ? fallback : props.defaultValue,
  );
  return [
    props.value === undefined ? local : props.value,
    (v: T) => {
      if (props.value === undefined) setLocal(v);
      props.onValueChange?.(v);
    },
  ];
}
