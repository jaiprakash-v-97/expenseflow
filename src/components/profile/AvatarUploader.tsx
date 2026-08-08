import React, { useRef, useState } from 'react';
import { Camera, Trash2 } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

interface AvatarUploaderProps {
  avatarUrl: string | undefined;
  onAvatarChange: (newAvatarBase64: string | undefined) => void;
  name: string;
}

export const AvatarUploader: React.FC<AvatarUploaderProps> = ({ avatarUrl, onAvatarChange, name }) => {
  const { success, error: toastError } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toastError('Please upload a valid image file');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toastError('Image must be less than 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        onAvatarChange(event.target.result as string);
        success('Avatar updated successfully');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAvatarChange(undefined);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    success('Avatar removed');
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div 
        className="relative group cursor-pointer"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className={`h-24 w-24 rounded-full flex items-center justify-center overflow-hidden border-4 border-slate-100 dark:border-slate-800 bg-slate-200 dark:bg-slate-700 transition-all duration-200 ${isHovering ? 'brightness-75' : ''}`}>
          {avatarUrl ? (
            <img src={avatarUrl} alt={name} className="h-full w-full object-cover" />
          ) : (
            <span className="text-3xl font-bold text-slate-600 dark:text-slate-300">{getInitials(name)}</span>
          )}
        </div>
        
        <div className={`absolute inset-0 rounded-full flex items-center justify-center bg-black/50 transition-opacity duration-200 ${isHovering ? 'opacity-100' : 'opacity-0'}`}>
          <Camera className="w-8 h-8 text-white" />
        </div>
      </div>
      
      <div className="flex gap-2">
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="text-sm font-medium text-accent hover:text-accent/80 transition-colors"
        >
          Change Photo
        </button>
        {avatarUrl && (
          <>
            <span className="text-slate-400 dark:text-slate-600">•</span>
            <button 
              onClick={handleRemove}
              className="text-sm font-medium text-red-500 hover:text-red-400 transition-colors flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" />
              Remove
            </button>
          </>
        )}
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
      
      <p className="text-xs text-slate-500 text-center max-w-[200px]">
        Allowed formats: JPG, PNG, GIF. Max size: 2MB.
      </p>
    </div>
  );
};
