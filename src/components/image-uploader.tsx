'use client';

import { useState } from 'react';
import Image from 'next/image';
import { UploadCloud, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  isAnalyzing: boolean;
  clearImage: () => void;
  imagePreview: string | null;
}

export function ImageUploader({ onImageUpload, isAnalyzing, clearImage, imagePreview }: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageUpload(e.dataTransfer.files[0]);
    }
  };

  if (imagePreview) {
    return (
      <Card>
        <CardContent className="p-4 relative">
          <Image
            src={imagePreview}
            alt="Uploaded parking violation"
            width={600}
            height={400}
            className="rounded-lg w-full h-auto aspect-[3/2] object-cover"
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-6 right-6 rounded-full h-8 w-8"
            onClick={clearImage}
            disabled={isAnalyzing}
            aria-label="Clear image"
          >
            <X className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Violation Image</CardTitle>
        <CardDescription>Select an image to start the analysis process.</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={cn(
            'border-2 border-dashed rounded-lg p-8 text-center space-y-3 transition-colors',
            dragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'
          )}
        >
          <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
          <p className="font-semibold text-foreground">Drag & drop or click to upload</p>
          <p className="text-sm text-muted-foreground">PNG, JPG, or WEBP. Max size 5MB.</p>
          <Input
            id="image-upload"
            type="file"
            className="sr-only"
            accept="image/png, image/jpeg, image/webp"
            onChange={handleFileChange}
            disabled={isAnalyzing}
          />
          <Button asChild variant="outline" className="cursor-pointer">
            <label htmlFor="image-upload">Browse Image</label>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
