export const useToast = () => {
  const toastState = useState('toastState', () => ({
    isVisible: false,
    message: '',
    type: 'success',
  }));

  const showToast = (message: string, type: 'success' | 'error' | 'warning' | 'info' = 'success', duration: number = 3000) => {
    toastState.value = {
      isVisible: true,
      message,
      type,
    };

    setTimeout(() => {
      toastState.value.isVisible = false;
    }, duration);
  };

  return {
    showToast,
  };
};
