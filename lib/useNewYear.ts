import { useSyncExternalStore } from 'react';

// Новогоднее оформление показываем до 10 января 2027 включительно (по Бишкеку), потом оно само исчезает.
const NEW_YEAR_END = Date.parse('2027-01-11T00:00:00+06:00');

const noop = () => () => {};
const isNewYear = () => Date.now() < NEW_YEAR_END;

/** Праздничный период. На сервере и при гидрации false, чтобы разметка совпадала. */
export function useNewYear(): boolean {
  return useSyncExternalStore(noop, isNewYear, () => false);
}
