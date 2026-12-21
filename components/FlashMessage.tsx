import { useEffect } from "react";
import { useFlash } from "../context/FlashContext";

const FlashMessage = () => {
  const { flash, clearFlash } = useFlash();

  useEffect(() => {
    if (!flash) return;
    const timer = setTimeout(clearFlash, 3000);
    return () => clearTimeout(timer);
  }, [flash]);

  if (!flash) return null;

  return (
    <div className={`flash ${flash.type}`}>
      {flash.message}

      <style jsx>{`
        .flash {
          position: fixed;
          top: 100px;
          left: 50%;
          transform: translateX(-50%);
          padding: 12px 24px;
          border-radius: 6px;
          color: white;
          z-index: 3000;
        }
        .success { background-color: #2c7be5; }
        .error { background-color: #e55353; }
      `}</style>
    </div>
  );
};

export default FlashMessage;
