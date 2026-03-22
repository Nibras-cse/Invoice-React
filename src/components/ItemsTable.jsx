function ItemsTable({
  item,
  amount,
  gst_rate,
  gst_amount,
  total,
  handleChange,
}) {
  return (
    <div className="p-8">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#0d1b5e] text-white">
            <th className="p-3 text-left tracking-wider">Item Description</th>
            <th className="p-3 text-left tracking-wider">Amount</th>
            <th className="p-3 text-left tracking-wider">GST Rate</th>
            <th className="p-3 text-left tracking-wider">GST Amount</th>
            <th className="p-3 text-left tracking-wider">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-gray-200">
            <td className="p-3">
              <input
                type="text"
                name="item"
                value={item}
                onChange={handleChange}
                placeholder="Item name"
                className="border-b border-gray-300 outline-none w-full"
              />
            </td>
            <td className="p-3">
              <input
                type="number"
                name="amount"
                value={amount}
                onChange={handleChange}
                placeholder="0"
                className="border-b border-gray-300 outline-none w-20"
              />
            </td>
            <td className="p-3">
              <select
                name="gst_rate"
                value={gst_rate}
                onChange={handleChange}
                className="outline-none"
              >
                <option value="5">5%</option>
                <option value="12">12%</option>
                <option value="18">18%</option>
                <option value="28">28%</option>
              </select>
            </td>
            <td className="p-3">
              Rs{isNaN(gst_amount) ? "0" : gst_amount.toFixed(2)}
            </td>
            <td className="p-3">Rs{isNaN(total) ? "0" : total.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default ItemsTable;
