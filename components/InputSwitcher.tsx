import React from 'react';
import type { InputType } from '../types';
import CameraCapture from './CameraCapture';

interface InputSwitcherProps {
  inputType: InputType;
  setInputType: (type: InputType) => void;
  imageFile: File | null;
  setImageFile: (file: File | null) => void;
  imagePreview: string | null;
}

const InputSwitcher: React.FC<InputSwitcherProps> = ({
  inputType,
  setInputType,
  imageFile,
  setImageFile,
  imagePreview,
}) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    } else {
      setImageFile(null);
    }
  };

  const getButtonClass = (type: InputType) => {
    const baseClass = 'w-1/2 py-2.5 px-4 font-semibold transition-all duration-300 rounded-lg';
    if (inputType === type) {
      return `${baseClass} bg-blue-600 text-white shadow-md`;
    }
    return `${baseClass} bg-white/10 text-slate-300 hover:bg-white/20`;
  };

  const handleSetInputType = (type: InputType) => {
    if (type !== inputType) {
        setImageFile(null);
    }
    setInputType(type);
  }

  return (
    <div className="w-full">
      <div className="flex gap-2 bg-black/20 p-1.5 rounded-xl mb-4">
        <button
          onClick={() => handleSetInputType('camera')}
          className={getButtonClass('camera')}
        >
          Take Photo
        </button>
        <button
          onClick={() => handleSetInputType('image')}
          className={getButtonClass('image')}
        >
          Upload Photo
        </button>
      </div>

      {inputType === 'camera' && (
        <CameraCapture setImageFile={setImageFile} imagePreview={imagePreview} />
      )}

      {inputType === 'image' && (
        <div className="w-full">
          <label
            htmlFor="file-upload"
            className="flex flex-col items-center justify-center w-full h-48 border-2 border-white/20 border-dashed rounded-lg cursor-pointer bg-black/20 hover:bg-black/30 transition"
          >
            {imagePreview ? (
              <img src={imagePreview} alt="Parking sign preview" className="h-full w-full object-contain rounded-lg" />
            ) : (
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-8 h-8 mb-4 text-slate-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                </svg>
                <p className="mb-2 text-sm text-slate-400"><span className="font-semibold text-slate-300">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-slate-500">PNG, JPG, or WEBP</p>
              </div>
            )}
            <input id="file-upload" type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} />
          </label>
        </div>
      )}
    </div>
  );
};

export default InputSwitcher;