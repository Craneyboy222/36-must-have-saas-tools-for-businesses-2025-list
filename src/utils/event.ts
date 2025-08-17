type EventHandler = (event: Event) => void;

export const addEvent = (element: HTMLElement, event: string, handler: EventHandler): void => {
  element.addEventListener(event, handler);
};

export const removeEvent = (element: HTMLElement, event: string, handler: EventHandler): void => {
  element.removeEventListener(event, handler);
};
