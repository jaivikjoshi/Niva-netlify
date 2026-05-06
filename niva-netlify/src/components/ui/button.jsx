import * as React from "react";

export const Button = React.forwardRef(
  ({ className, type = "button", ...props }, ref) => (
    <button ref={ref} type={type} className={className} {...props} />
  )
);
Button.displayName = "Button";
