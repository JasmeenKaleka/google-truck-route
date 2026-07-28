import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
  "h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 caret-slate-900 outline-none transition",
  "focus:border-orange-500 focus:ring-2 focus:ring-orange-200",
  className
)}
     
    {...props}
  />
));

Input.displayName = "Input";

export default Input;