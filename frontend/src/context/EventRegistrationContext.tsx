import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

interface EventRegistrationContextValue {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const EventRegistrationContext = createContext<EventRegistrationContextValue | null>(null);

export function EventRegistrationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  return (
    <EventRegistrationContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </EventRegistrationContext.Provider>
  );
}

export function useEventRegistration() {
  const context = useContext(EventRegistrationContext);
  if (!context) {
    throw new Error("useEventRegistration doit être utilisé à l'intérieur de EventRegistrationProvider.");
  }
  return context;
}
