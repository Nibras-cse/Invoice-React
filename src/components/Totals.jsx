function Totals({ amount, gst_rate, gst_amount, total }) {
  return (
    <div className="p-8 border-t border-gray-200">
      <div className="flex flex-col items-end">
        <p className="text-sm text-gray-500 mb-2">
          Subtotal:
          {isNaN(amount) || amount === "" ? "0" : parseFloat(amount).toFixed(2)}
        </p>
        <p className="text-sm text-gray-500 mb-2">
          GST {gst_rate}%:
          {isNaN(gst_amount) ? "0" : gst_amount}
        </p>
        <div className="border-t-2 border-[#0d1b5e] pt-3 mt-2">
          <p className="text-lg font-bold text-[#0d1b5e]">
            Total: {isNaN(total) ? "0" : total.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Totals;
