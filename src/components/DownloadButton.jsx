function DownloadButton() {
  return (
    <div className="p-8 flex justify-center border-t border-gray-200">
      <button
        onClick={() => window.print()}
        className="bg-[#0d1b5e] text-white px-10 py-3 text-sm tracking-widest hover:bg-blue-900"
      >
        DOWNLOAD INVOICE
      </button>
    </div>
  );
}

export default DownloadButton;
