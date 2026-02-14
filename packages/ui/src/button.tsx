import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
};

export function Button({ children, variant = 'primary', ...props }: PropsWithChildren<ButtonProps>) {
  const base = 'rounded-md px-4 py-2 font-medium';
  const palette =
    variant === 'primary' ? 'bg-emerald-700 text-white' : 'bg-stone-200 text-stone-900';
  return (
    <button className={`${base} ${palette}`} {...props}>
      {children}
    </button>
  );
}
