function CustomerSection({ name, handleChange }) {
  return (
    <div className="p-8 border-b border-gray-200">
      <h3 className="text-xs tracking-widest text-[#0d1b5e] font-bold mb-3">
        BILL TO
      </h3>
      <p className="text-sm font-semibold">
        <input
          name="name"
          value={name}
          onChange={handleChange}
          placeholder="Customer Name"
        />
      </p>
      <p className="text-sm text-gray-500 mt-1">Customer GSTIN: N/A</p>
    </div>
  );
}

export default CustomerSection;
