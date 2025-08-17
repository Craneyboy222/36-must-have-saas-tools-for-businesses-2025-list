import React, { useState } from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onUpload: (files: FileList) => void;
  multiple?: boolean;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, multiple = false, className }) => {
  const [error, setError] = useState<string | null>(null);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      onUpload(files);
      setError(null);
    } else {
      setError('Failed to upload files.');
    }
  };

  return (
    <div className={className} aria-label="File upload">
      <input type="file" multiple={multiple} onChange={handleChange} />
      {error && <div role="alert" className="text-red-500">{error}</div>}
    </div>
  );
};

FileUpload.propTypes = {
  onUpload: PropTypes.func.isRequired,
  multiple: PropTypes.bool,
  className: PropTypes.string,
};

export default FileUpload;
