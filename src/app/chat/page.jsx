"use client"
import { useState } from "react";

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [tone, setTone] = useState("");

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    setFile(uploadedFile);
    setPreview(URL.createObjectURL(uploadedFile)); // แสดง preview
  };

  const handleSubmit = async () => {
    if (!file || !tone) {
      alert("กรุณาอัปโหลดรูปและเลือกโทนสี");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("tone", tone);

    await fetch("/api/process", {
      method: "POST",
      body: formData,
    });
  };

  return (
    <div className="p-6">
      <input type="file" onChange={handleFileChange} />

      {preview && <img src={preview} alt="Preview" width="300" className="mt-4 rounded-lg shadow"/>}

      <div className="mt-4">
        <button onClick={() => setTone("งานแต่ง")}>งานแต่ง</button>
        <button onClick={() => setTone("งานบวช")}>งานบวช</button>
        <button onClick={() => setTone("พอร์ต-รับปริญญา")}>พอร์ต-รับปริญญา</button>
      </div>

      <button onClick={handleSubmit} className="mt-4 bg-blue-500 text-white p-2 rounded">Submit</button>
    </div>
  );
}
