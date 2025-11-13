import React, { useState, useRef } from 'react';

const DocumentUploader = () => {
  // --- 1. Refs and State ---
  
  // Ref for the Uncontrolled File Input
  const fileInputRef = useRef(null); 
  
  // State for the Controlled Text Input
  const [fileDescription, setFileDescription] = useState('');
  
  // State for submission feedback/error
  const [uploadStatus, setUploadStatus] = useState({ 
    message: '', 
    isError: false 
  });

  // --- Controlled Input Change Handler ---
  const handleDescriptionChange = (e) => {
    setFileDescription(e.target.value);
    // Clear status when user starts typing
    setUploadStatus({ message: '', isError: false });
  };

  // --- Submission Logic ---
  const handleSubmit = (e) => {
    // Prevent default browser form submission
    e.preventDefault(); 
    
    // Access Uncontrolled Data: Get the file object from the ref
    const selectedFile = fileInputRef.current.files[0];

    // 2. Validation
    if (!selectedFile) {
      setUploadStatus({ 
        message: '🛑 Error: Please select a file before uploading.', 
        isError: true 
      });
      return;
    }

    // 3. Final Output (Simulating API Preparation)
    const dataPackage = {
      controlledData: {
        description: fileDescription
      },
      uncontrolledData: {
        fileName: selectedFile.name,
        fileType: selectedFile.type,
        fileSize: `${(selectedFile.size / 1024).toFixed(2)} KB`, // Display size in KB
        fileObject: selectedFile // The actual File object
      }
    };

    console.log("--- Submission Data Package Ready ---");
    console.log("Controlled Data (Description):", dataPackage.controlledData);
    console.log("Uncontrolled Data (File Details):", dataPackage.uncontrolledData);
    console.log("-------------------------------------");

    setUploadStatus({ 
      message: `✅ Success! File "${selectedFile.name}" and description are ready for API upload.`, 
      isError: false 
    });
    
    // Optionally: Reset fields after successful "upload" simulation
    setFileDescription('');
    fileInputRef.current.value = ''; // Reset the file input visually
  };

  const statusStyle = {
    padding: '10px',
    marginBottom: '15px',
    borderRadius: '4px',
    fontWeight: 'bold',
    backgroundColor: uploadStatus.isError ? '#f8d7da' : '#d4edda',
    color: uploadStatus.isError ? '#721c24' : '#155724',
    border: uploadStatus.isError ? '1px solid #f5c6cb' : '1px solid #c3e6cb'
  };

  return (
    <div style={{ maxWidth: '450px', margin: '30px auto', padding: '20px', border: '1px solid #e0e0e0', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
      <h2>🖼️ Profile Photo & Document Uploader</h2>

      {/* Conditional Rendering for Status/Error */}
      {uploadStatus.message && (
        <div style={statusStyle}>
          {uploadStatus.message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        
        {/* Controlled Text Input for Description */}
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="description" style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>
            File Description:
          </label>
          <input
            type="text"
            id="description"
            value={fileDescription}
            onChange={handleDescriptionChange}
            placeholder="e.g., Passport photo for ID verification"
            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }}
          />
        </div>

        {/* Uncontrolled File Input */}
        <div style={{ marginBottom: '30px' }}>
          <label htmlFor="file-upload" style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>
            Select File:
          </label>
          <input
            type="file"
            id="file-upload"
            ref={fileInputRef} // Uncontrolled input managed via ref
            style={{ padding: '8px 0' }}
          />
        </div>

        {/* Submission Button */}
        <button 
          type="submit"
          style={{ width: '100%', padding: '12px', backgroundColor: '#009688', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}
        >
          Prepare Data for Upload
        </button>
      </form>
    </div>
  );
};

export default DocumentUploader;