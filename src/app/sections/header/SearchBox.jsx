import { FiSearch } from "react-icons/fi";

export default function SearchBox({
  placeholder,
  wrapperClassName = "",
  inputClassName = "",
}) {
  return (
    <div className={`relative flex items-center ${wrapperClassName}`}>
      <input
        type="text"
        placeholder={placeholder}
        className={`bg-white font-gray-2 text-xs font-semibold ltr:pl-9 ltr:pr-4 rtl:pr-9 rtl:pl-4 rounded-lg border border-gray-200 focus:outline-none ltr:text-left rtl:text-right placeholder:font-gray-2 ${inputClassName}`}
      />
      <FiSearch className="absolute ltr:left-3 rtl:right-3 text-gray-500 text-base pointer-events-none" />
    </div>
  );
}
