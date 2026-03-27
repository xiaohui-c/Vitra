type ButtonType = 'primary' | 'success' | 'warning' | 'danger' | 'info';
type ButtonSize = 'small' | 'medium' | 'large';
type NativeType = 'button' | 'submit' | 'reset';

export interface ButtonInstance {
  ref: HTMLButtonElement | null;
}
export interface ButtonProps {
  type?: ButtonType;
  size?: ButtonSize;
  plain?: boolean;
  round?: boolean;
  circle?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  nativeType?: NativeType;
  autofocus?: boolean;
}
