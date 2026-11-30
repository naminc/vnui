"use client";
import { useImperativeHandle, useLayoutEffect, useRef, type Ref } from "react";
/** Keep native form submission and a form library's focus ref in sync with validation. */
export function useValidity(
  message: string,
  forwarded?: Ref<HTMLInputElement>,
) {
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(forwarded, () => input.current!, []);
  useLayoutEffect(() => {
    input.current?.setCustomValidity(message);
  }, [message]);
  return input;
}
