
import React from 'react';

interface ImageDisplayProps {
  originalImage: string | null;
  generatedImage: string | null;
  isLoading: boolean;
}

const ImageBox: React.FC<{ title: string; imageUrl: string | null; children?: React.ReactNode }> = ({ title, imageUrl, children }) => (
    <div className="flex flex-col w-full">
        <h3 className="text-md font-semibold text-gray-400 mb-2 text-center">{title}</h3>
        <div className="aspect-video w-full bg-gray-900/50 rounded-lg border border-gray-700 flex items-center justify-center overflow-hidden">
            {imageUrl ? (
                <img src={imageUrl} alt={title} className="object-contain h-full w-full" />
            ) : (
                children
            )}
        </div>
    </div>
);

const SkeletonLoader: React.FC = () => (
    <div className="animate-pulse w-full h-full bg-gray-700" />
);


export const ImageDisplay: React.FC<ImageDisplayProps> = ({ originalImage, generatedImage, isLoading }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
      <ImageBox title="Original">
        {!originalImage && <p className="text-gray-500 text-sm">Original image will appear here</p>}
        {originalImage && <img src={originalImage} alt="Original" className="object-contain h-full w-full" />}
      </ImageBox>
      <ImageBox title="Redesigned">
        {isLoading ? (
            <SkeletonLoader/>
        ) : generatedImage ? (
            <img src={generatedImage} alt="Generated Design" className="object-contain h-full w-full" />
        ) : (
            <p className="text-gray-500 text-sm">Your new design will appear here</p>
        )}
      </ImageBox>
    </div>
  );
};
