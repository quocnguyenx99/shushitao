import React from "react";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = "", id, ...props }, ref) => {
    const textareaId = id || Math.random().toString(36).substring(2, 9);
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label htmlFor={textareaId} className="font-heading text-sm text-nori ml-1">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={`px-4 py-3 rounded-2xl border-2 border-nori bg-white text-nori placeholder:text-nori/40 focus:outline-none focus:ring-2 focus:ring-taco focus:border-nori transition-all font-body min-h-[100px] resize-y ${
            error ? "border-chili focus:ring-chili/50" : ""
          } ${className}`}
          {...props}
        />
        {error && (
          <span className="text-chili text-xs font-heading ml-1 mt-0.5">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
