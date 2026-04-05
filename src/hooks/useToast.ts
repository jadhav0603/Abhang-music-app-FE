import { useState } from 'react';

type ToastType = 'success' | 'error' | 'info';

let showToastGlobal: (msg: string, type?: ToastType) => void;

export const useToast = () => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [type, setType] = useState<ToastType>('info');

  const show = (msg: string, toastType: ToastType = 'info') => {
    setMessage(msg);
    setType(toastType);
    setVisible(true);

    setTimeout(() => {
      setVisible(false);
    }, 2500);
  };

  // register global function
  showToastGlobal = show;

  return {
    visible,
    message,
    type,
    show,
  };
};

// 🔥 Use this anywhere (NO HOOK NEEDED)
export const showToast = (msg: string, type: ToastType = 'info') => {
  if (showToastGlobal) {
    showToastGlobal(msg, type);
  }
};