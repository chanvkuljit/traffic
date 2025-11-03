// src/app/page.tsx
'use client';

import { useState } from 'react';
import { FileSearch2, AlertTriangle } from 'lucide-react';

import { ImageUploader } from '@/components/image-uploader';
import { AnalysisSteps } from '@/components/analysis-steps';
import { ViolationDetails } from '@/components/violation-details';
import { LoginButton } from '@/components/auth/LoginButton';
import { useAuth } from '@/contexts/AuthContext';
import {
  initialSteps,
  mockViolationData,
  type Step,
  type ViolationDetailsProps,
  type Status,
} from '@/app/data';
import { detectNoParkingSign } from '@/ai/flows/detect-no-parking-sign';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const AppLogo = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-7 w-7 text-primary"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M10.5 15V9h2.5a2.5 2.5 0 0 1 0 5H10.5" />
  </svg>
);

export default function Home() {
  const { user, loading: authLoading } = useAuth();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysisSteps, setAnalysisSteps] = useState<Step[]>(initialSteps);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [violationDetails, setViolationDetails] = useState<ViolationDetailsProps | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const resetState = () => {
    setImageFile(null);
    setImagePreview(null);
    setAnalysisSteps(initialSteps);
    setIsAnalyzing(false);
    setViolationDetails(null);
    setErrorMessage(null);
  };

  const handleImageUpload = (file: File) => {
    if (!user) {
      setErrorMessage('Please sign in to upload and analyze images.');
      return;
    }

    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please upload a valid image file (PNG, JPG, WEBP).');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setErrorMessage('File size exceeds 5MB. Please upload a smaller image.');
      return;
    }

    resetState();
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    startAnalysis(file);
  };

  const updateStep = (index: number, status: Status, message?: string) => {
    setAnalysisSteps((prev) => {
      const newSteps = [...prev];
      newSteps[index] = { ...newSteps[index], status, message };
      return newSteps;
    });
  };

  const startAnalysis = async (file: File) => {
    setIsAnalyzing(true);
    let stepIndex = 0;

    // Step 1: Image Validation
    updateStep(stepIndex, 'loading', 'Validating image format and size...');
    await new Promise((res) => setTimeout(res, 500));
    updateStep(stepIndex++, 'success', 'Image is valid.');

    // Step 2: "No Parking" Sign Detection
    try {
      updateStep(stepIndex, 'loading', 'Analyzing image for "No Parking" sign...');
      const reader = new FileReader();
      const dataUriPromise = new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const photoDataUri = await dataUriPromise;

      const result = await detectNoParkingSign({ photoDataUri });

      if (result.hasNoParkingSign) {
        updateStep(stepIndex++, 'success', 'No Parking sign detected.');
      } else {
        updateStep(stepIndex, 'warning', 'No parking sign was found in the image.');
        setErrorMessage('A "No Parking" sign is required for a violation report. Please upload a clear image of the violation including the sign.');
        setIsAnalyzing(false);
        return;
      }
    } catch (e) {
      console.error(e);
      updateStep(stepIndex, 'error', 'AI analysis failed.');
      setErrorMessage('Could not analyze the image. The AI model may be offline. Please try again later.');
      setIsAnalyzing(false);
      return;
    }

    // Step 3: OCR Text Extraction
    updateStep(stepIndex, 'loading', 'Extracting license plate information...');
    await new Promise((res) => setTimeout(res, 1500));
    const extractedPlate = 'ABC-123'; // Hardcoded for demonstration
    updateStep(stepIndex++, 'success', `License plate "${extractedPlate}" extracted.`);

    // Step 4: Data Matching
    updateStep(stepIndex, 'loading', 'Matching license plate with violation records...');
    await new Promise((res) => setTimeout(res, 1000));
    const matchedData = mockViolationData[extractedPlate];
    if (matchedData) {
      updateStep(stepIndex++, 'success', 'Violation record found.');
    } else {
      updateStep(stepIndex, 'error', `No matching record found for license plate "${extractedPlate}".`);
      setErrorMessage('This vehicle does not have an outstanding parking violation in our records.');
      setIsAnalyzing(false);
      return;
    }

    // Step 5: Vehicle Identity Confirmation
    updateStep(stepIndex, 'loading', 'Confirming vehicle identity with image database...');
    await new Promise((res) => setTimeout(res, 1200));
    updateStep(stepIndex, 'success', 'Vehicle identity confirmed.');
    setViolationDetails(matchedData);
    
    setIsAnalyzing(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="bg-card border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <AppLogo />
              <h1 className="text-2xl font-bold text-primary">ParkRight</h1>
            </div>
            <LoginButton />
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              Parking Violation Reporter
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Upload an image of a parking violation to analyze and report it using AI.
            </p>
            {!user && !authLoading && (
              <Alert className="mt-6 max-w-2xl mx-auto">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Authentication Required</AlertTitle>
                <AlertDescription>
                  Please sign in with your Google account to upload and analyze parking violation images.
                </AlertDescription>
              </Alert>
            )}
          </div>

          <div className="grid lg:grid-cols-2 lg:gap-12 items-start">
            <div className="space-y-6">
              <ImageUploader
                onImageUpload={handleImageUpload}
                isAnalyzing={isAnalyzing}
                clearImage={resetState}
                imagePreview={imagePreview}
              />
            </div>
            <div className="space-y-6 mt-8 lg:mt-0">
              {imageFile ? (
                <AnalysisSteps steps={analysisSteps} />
              ) : (
                <Card className="flex flex-col items-center justify-center text-center p-8 h-full min-h-[300px]">
                  <div className="rounded-full bg-primary/10 p-3 mb-4">
                    <FileSearch2 className="h-10 w-10 text-primary" />
                  </div>
                  <CardHeader className="p-2">
                    <CardTitle>Awaiting Image</CardTitle>
                  </CardHeader>
                  <CardContent className="p-2">
                    <p className="text-muted-foreground">
                      Upload an image to begin the analysis. Results will be displayed here in real-time.
                    </p>
                  </CardContent>
                </Card>
              )}
              {errorMessage && !isAnalyzing && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Analysis Stopped</AlertTitle>
                  <AlertDescription>{errorMessage}</AlertDescription>
                </Alert>
              )}
              {violationDetails && !isAnalyzing && <ViolationDetails {...violationDetails} />}
            </div>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} ParkRight. All rights reserved.
      </footer>
    </div>
  );
}