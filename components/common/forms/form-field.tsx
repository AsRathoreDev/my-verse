import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface BaseProps {
  label: string;
  id: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  helpText?: string;
}

interface InputFieldProps extends BaseProps {
  as?: "input";
  type?: "text" | "email" | "password";
  defaultValue?: string;
}

interface TextareaFieldProps extends BaseProps {
  as: "textarea";
  rows?: number;
  defaultValue?: string;
}

type FormFieldProps = InputFieldProps | TextareaFieldProps;

export default function FormField(props: FormFieldProps) {
  const { label, id, name, placeholder, required, error, helpText } = props;

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>

      {props.as === "textarea" ? (
        <Textarea
          id={id}
          name={name}
          placeholder={placeholder}
          required={required}
          rows={props.rows ?? 6}
          defaultValue={props.defaultValue}
          className={cn(error && "border-destructive focus-visible:ring-destructive")}
        />
      ) : (
        <Input
          id={id}
          name={name}
          type={props.type ?? "text"}
          placeholder={placeholder}
          required={required}
          defaultValue={props.defaultValue}
          className={cn(error && "border-destructive focus-visible:ring-destructive")}
        />
      )}

      {helpText && !error && (
        <p className="text-sm text-muted-foreground">{helpText}</p>
      )}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}