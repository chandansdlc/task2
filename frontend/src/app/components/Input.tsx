interface InputProps {
  type?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

export default function Input({ type = "text", placeholder, value, onChange }: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border rounded p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}
