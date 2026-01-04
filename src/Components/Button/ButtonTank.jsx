const ButtonTank = ({
  onClick,
  children,
  className = "",
  disabled = false,
}) => {
  const baseClasses =
    "relative inline-flex items-center px-6 py-3 bg-[#3b2a1a] text-[#f4ecd8] font-bold tracking-wider border-2 border-[#7a4a1d] rounded group hover:bg-[#4a331f] transition-all duration-300 hover:translate-y-[0.5] hover:shadow-[0_8px_16px_rgba(122,74,29,0.3)] active:translate-y-0";

  const disabledClasses = disabled
    ? "opacity-50 cursor-not-allowed hover:translate-y-0 hover:shadow-none"
    : "";

  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`${baseClasses} ${disabledClasses} ${className}`}
    >
      <span className="flex items-center justify-center gap-3">
        <span className="relative">
          {children || "BACA SELANJUTNYA"}
          <span className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-0.5 bg-[#e2a65c] transition-all duration-300"></span>
        </span>
      </span>
      <div className="absolute top-1 left-1 right-1 h-1 bg-linear-to-r from-transparent via-[#e2a65c]/30 to-transparent opacity-50"></div>
    </button>
  );
};
export default ButtonTank;
