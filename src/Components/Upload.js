import React, { useRef, useState } from "react";
import "../Stylingfiles/UploadInput.css";

const UploadInput = () => {
  const fileRef = useRef(null);
  const [fileName, setFileName] = useState("");

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) setFileName(file.name);
  };

  return (
    <div className="upload-wrapper">
      
      <p
        className="upload-btn"
        onClick={() => fileRef.current.click()}
      >
        Click here to Upload file, photo or video
      </p>

      <input
        type="file"
        ref={fileRef}
        accept="image/*,video/*,.pdf,.doc,.docx,.txt"
        onChange={handleFileSelect}
        hidden
      />

      {fileName && <p className="file-name">Selected: {fileName}</p>}
    </div>
  );
};

export default UploadInput;
