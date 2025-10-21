
import React, { useState, useCallback, useRef } from 'react';
import type { AppStatus } from '../types';
import { UploadIcon } from './icons';

interface ImageUploaderProps {
  onAnalyze: (file: File) => void;
  status: AppStatus;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onAnalyze, status }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyzeClick = useCallback(() => {
    if (imageFile) {
      onAnalyze(imageFile);
    }
  }, [imageFile, onAnalyze]);
  
  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0];
     if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const triggerFileSelect = () => fileInputRef.current?.click();

  return (
    <div className="w-full max-w-2xl mx-auto text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Upload a Photo of Your Fridge</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-6">Let's see what we're working with!</p>
      
      <div
        className="relative border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 cursor-pointer hover:border-indigo-500 dark:hover:border-indigo-400 transition-colors duration-300"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={triggerFileSelect}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          ref={fileInputRef}
        />
        {imagePreview ? (
          <img src={imagePreview} alt="Fridge preview" className="mx-auto rounded-lg max-h-64" />
        ) : (
          <div className="flex flex-col items-center justify-center space-y-4 text-gray-500 dark:text-gray-400">
            <UploadIcon className="w-12 h-12"/>
            <p>Drag & drop an image here, or click to select a file</p>
          </div>
        )}
      </div>

      {imageFile && (
        <button
          onClick={handleAnalyzeClick}
          disabled={status === 'analyzing' || status === 'generating'}
          className="mt-6 w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
        >
          {status === 'analyzing' || status === 'generating' ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {status === 'analyzing' ? 'Analyzing Ingredients...' : 'Generating Recipes...'}
            </>
          ) : (
            'Find Recipes'
          )}
        </button>
      )}
    </div>
  );
};

export default ImageUploader;
