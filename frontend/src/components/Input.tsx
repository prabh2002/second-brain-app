interface InputProps {
  placeholder: string;
  reference?: any;
}

export function Input({
  placeholder,
  reference
}: InputProps) {
  return (
    <div>
      <input
      ref={reference}
        placeholder={placeholder}
        type="text"
        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl shadow-sm outline-none 
        focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
        hover:shadow-md transition-all duration-200 placeholder:text-gray-400"
        
      />
    </div>
  );
}