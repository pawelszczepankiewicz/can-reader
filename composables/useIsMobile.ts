export const useIsMobile = () => {
  const isMobile = ref(false);

  const updateIsMobile = () => {
    isMobile.value = window.innerWidth <= 768; // You can adjust the threshold as needed
  };

  onMounted(() => {
    updateIsMobile();
    window.addEventListener('resize', updateIsMobile);
  });

  onUnmounted(() => {
    window.removeEventListener('resize', updateIsMobile);
  });

  return isMobile;
};
