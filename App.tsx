import React, { useState, useEffect, useCallback } from 'react';
import type { InputType, ParkingInfo } from './types';
import { interpretSign } from './services/geminiService';
import InputSwitcher from './components/InputSwitcher';
import ResultDisplay from './components/ResultDisplay';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [inputType, setInputType] = useState<InputType>('camera');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [parkingInfo, setParkingInfo] = useState<ParkingInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let objectUrl: string | null = null;
    if (imageFile) {
      objectUrl = URL.createObjectURL(imageFile);
      setImagePreview(objectUrl);
    } else {
      setImagePreview(null);
    }

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [imageFile]);
  
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        // remove data:image/jpeg;base64, prefix
        resolve(result.split(',')[1]);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleSubmit = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setParkingInfo(null);

    try {
      if (!imageFile) {
        setError('Please take or upload a photo of the parking sign.');
        setIsLoading(false);
        return;
      }
      const base64Data = await fileToBase64(imageFile);
      const result = await interpretSign({
        data: base64Data,
        mimeType: imageFile.type,
      });
      setParkingInfo(result);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [imageFile]);
  
  const isButtonDisabled = isLoading || !imageFile;

  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <main className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">ParkEase</h1>
          <p className="text-slate-300 mt-2 text-lg">Instant clarity on confusing parking signs.</p>
        </header>

        <div className="bg-black/20 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-lg border border-white/10">
          <InputSwitcher
            inputType={inputType}
            setInputType={setInputType}
            imageFile={imageFile}
            setImageFile={setImageFile}
            imagePreview={imagePreview}
          />
          <button
            onClick={handleSubmit}
            disabled={isButtonDisabled}
            className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-3 px-4 rounded-lg hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-blue-400/50 transition-all duration-300 disabled:bg-none disabled:bg-slate-600 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Checking...' : 'Check My Spot'}
          </button>
        </div>
        
        <div className="mt-8">
          {isLoading && <Spinner />}
          {error && (
            <div className="bg-red-500/80 backdrop-blur-md border border-red-400/50 text-white px-4 py-3 rounded-lg relative animate-fade-in" role="alert">
              <strong className="font-bold">Oh no! </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}
          {parkingInfo && <ResultDisplay info={parkingInfo} />}
        </div>
      </main>
      <footer className="text-center text-slate-400 mt-8 text-sm">
        <p>&copy; {new Date().getFullYear()} ParkEase. Park with confidence.</p>
      </footer>
    </div>
  );
};

export default App;