import { useState } from "react";
import CustomerSection from "./components/CustomerSection";
import DownloadButton from "./components/DownloadButton";
import Header from "./components/Header";
import ItemsTable from "./components/ItemsTable";
import Totals from "./components/Totals";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    item: "",
    amount: "",
    gst_rate: "",
  });

  const gst_amount =
    (parseFloat(formData.amount) * parseFloat(formData.gst_rate)) / 100;
  const total = parseFloat(formData.amount) + gst_amount;

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }
  return (
    <div className="bg-gray-100 min-h-screen p-10">
      <div className="bg-white max-w-3xl mx-auto shadow-lg">
        <Header />
        <CustomerSection name={formData.name} handleChange={handleChange} />
        <ItemsTable
          item={formData.item}
          amount={formData.amount}
          gst_amount={gst_amount}
          total={total}
          handleChange={handleChange}
        />
        <Totals
          amount={formData.amount}
          gst_rate={formData.gst_rate}
          gst_amount={gst_amount}
          total={total}
        />
        <DownloadButton />
      </div>
    </div>
  );
}

export default App;
