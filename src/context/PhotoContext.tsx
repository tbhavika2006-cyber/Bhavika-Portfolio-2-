import React, { createContext, useContext, useState, useEffect } from 'react';

interface PhotoContextType {
  photoSrc: string;
  isCustomPhoto: boolean;
  photoName: string | null;
  overlayOpacity: number;
  portraitZoom: number;
  setOverlayOpacity: (opacity: number) => void;
  setPortraitZoom: (zoom: number) => void;
  setCustomPhotoFromFile: (file: File) => Promise<boolean>;
  resetToDefaultPhoto: () => void;
  openPhotoPicker: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
}

const DEFAULT_PHOTO = '/images/bhavika_portrait.jpg';
const DB_NAME = 'bhavika_portfolio_db';
const STORE_NAME = 'photos';
const STORAGE_KEY_PHOTO = 'bhavika_custom_photo_backup';

const PhotoContext = createContext<PhotoContextType | undefined>(undefined);

// Helper to open IndexedDB
const getDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

const savePhotoToDB = async (dataUrl: string, name: string): Promise<void> => {
  try {
    const db = await getDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(dataUrl, 'active_photo');
    store.put(name, 'photo_name');
  } catch {
    try {
      localStorage.setItem(STORAGE_KEY_PHOTO, dataUrl);
    } catch {
      // quota fallback
    }
  }
};

const loadPhotoFromDB = async (): Promise<{ photo: string; name: string } | null> => {
  try {
    const db = await getDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const reqPhoto = store.get('active_photo');
      const reqName = store.get('photo_name');

      tx.oncomplete = () => {
        if (reqPhoto.result) {
          resolve({ photo: reqPhoto.result, name: reqName.result || 'Uploaded Photo' });
        } else {
          resolve(null);
        }
      };
      tx.onerror = () => resolve(null);
    });
  } catch {
    const fallback = localStorage.getItem(STORAGE_KEY_PHOTO);
    if (fallback) {
      return { photo: fallback, name: 'Uploaded Photo' };
    }
    return null;
  }
};

export const PhotoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [photoSrc, setPhotoSrc] = useState<string>(DEFAULT_PHOTO);
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [isCustomPhoto, setIsCustomPhoto] = useState<boolean>(false);
  const [overlayOpacity, setOverlayOpacity] = useState<number>(0.72);
  const [portraitZoom, setPortraitZoom] = useState<number>(1.0);

  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    // Load persisted photo from IndexedDB on startup
    loadPhotoFromDB().then((res) => {
      if (res && res.photo) {
        setPhotoSrc(res.photo);
        setPhotoName(res.name);
        setIsCustomPhoto(true);
      }
    });
  }, []);

  const openPhotoPicker = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const setCustomPhotoFromFile = async (file: File): Promise<boolean> => {
    if (!file.type.startsWith('image/')) {
      return false;
    }

    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const rawDataUrl = e.target?.result as string;
        if (!rawDataUrl) {
          resolve(false);
          return;
        }

        // Optimize image via HTML Canvas so it stays under 2MB while retaining high resolution
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const maxDim = 1600;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const optimizedDataUrl = canvas.toDataURL('image/jpeg', 0.92);
            setPhotoSrc(optimizedDataUrl);
            setPhotoName(file.name);
            setIsCustomPhoto(true);
            savePhotoToDB(optimizedDataUrl, file.name);
            resolve(true);
          } else {
            setPhotoSrc(rawDataUrl);
            setPhotoName(file.name);
            setIsCustomPhoto(true);
            savePhotoToDB(rawDataUrl, file.name);
            resolve(true);
          }
        };
        img.onerror = () => {
          setPhotoSrc(rawDataUrl);
          setPhotoName(file.name);
          setIsCustomPhoto(true);
          savePhotoToDB(rawDataUrl, file.name);
          resolve(true);
        };
        img.src = rawDataUrl;
      };
      reader.onerror = () => resolve(false);
      reader.readAsDataURL(file);
    });
  };

  const resetToDefaultPhoto = async () => {
    setPhotoSrc(DEFAULT_PHOTO);
    setPhotoName(null);
    setIsCustomPhoto(false);
    try {
      const db = await getDB();
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
    } catch {
      localStorage.removeItem(STORAGE_KEY_PHOTO);
    }
  };

  return (
    <PhotoContext.Provider
      value={{
        photoSrc,
        isCustomPhoto,
        photoName,
        overlayOpacity,
        portraitZoom,
        setOverlayOpacity,
        setPortraitZoom,
        setCustomPhotoFromFile,
        resetToDefaultPhoto,
        openPhotoPicker,
        fileInputRef,
      }}
    >
      {/* Hidden Global File Input accessible from anywhere */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            setCustomPhotoFromFile(file);
          }
        }}
        accept="image/jpeg,image/png,image/webp,image/jpg"
        className="hidden"
        aria-label="Upload personal photo"
      />
      {children}
    </PhotoContext.Provider>
  );
};

export const usePhoto = () => {
  const context = useContext(PhotoContext);
  if (!context) {
    throw new Error('usePhoto must be used within a PhotoProvider');
  }
  return context;
};
