export default function StatCard({
  label,
  value,
  description,
}) {
  return (
    <div className="border border-[#8D4503]/10 bg-white p-5 transition duration-300 hover:border-[#C98A3D]/30 hover:shadow-[0_12px_35px_rgba(84,37,5,0.06)] sm:p-6">

      <p className="font-poppins text-[9px] font-semibold uppercase tracking-[0.18em] text-[#AA5605]">
        {label}
      </p>

      <p className="mt-3 font-playfair text-3xl font-medium text-[#542505] sm:text-4xl">
        {value}
      </p>

      {description && (
        <p className="mt-2 font-poppins text-[10px] leading-5 text-[#542505]/45">
          {description}
        </p>
      )}

    </div>
  );
}