function Header() {
  return (
    <div className="bg-[#0d1b5e] text-white p-8 flex justify-between items-start">
      <div>
        <h1 className="text-2xl font-bold tracking-widest">
          YOUR COMPANY NAME
        </h1>
        <p className="text-sm mt-2 opacity-80">Chennai, Tamil Nadu</p>
        <p className="text-sm mt-1 opacity-80">GSTIN: 33AABCN1234A1Z5</p>
      </div>
      <div className="text-right">
        <h2 className="text-xl font-bold tracking-widest">TAX INVOICE</h2>
        <p className="text-sm mt-2 opacity-80">Invoice No: INV-2026-001</p>
        <p className="text-sm mt-1 opacity-80">Date: 20 March 2026</p>
      </div>
    </div>
  );
}

export default Header;
