import { createContext, useContext, useState, ReactNode } from "react";

type FlashType = "success" | "error";

interface Flash {
  message: string;
  type: FlashType;
}

interface FlashContextType {
  flash: Flash | null;
  setFlash: (message: string, type?: FlashType) => void;
  clearFlash: () => void;
}

const FlashContext = createContext<FlashContextType | undefined>(undefined);

export const FlashProvider = ({ children }: { children: ReactNode }) => {
  const [flash, setFlashState] = useState<Flash | null>(null);

  const setFlash = (message: string, type: FlashType = "success") => {
    setFlashState({ message, type });
  };

  const clearFlash = () => setFlashState(null);

  return (
    <FlashContext.Provider value={{ flash, setFlash, clearFlash }}>
      {children}
    </FlashContext.Provider>
  );
};

export const useFlash = () => {
  const context = useContext(FlashContext);
  if (!context) {
    throw new Error("useFlash must be used within FlashProvider");
  }
  return context;
};
