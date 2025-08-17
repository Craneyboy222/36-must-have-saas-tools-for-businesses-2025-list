export const showLoader = (): void => {
  const loader = document.createElement('div');
  loader.className = 'loader';
  document.body.appendChild(loader);
};

export const hideLoader = (): void => {
  const loader = document.querySelector('.loader');
  if (loader) {
    document.body.removeChild(loader);
  }
};
