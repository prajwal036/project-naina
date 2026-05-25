"use client";

import React, { createContext, useContext, useState } from "react";
import LoginModal from "./LoginModal";

const LoginModalContext = createContext({
  openLoginModal: (callbackUrl) => {},
  closeLoginModal: () => {},
  isOpen: false,
});

export const useLoginModal = () => useContext(LoginModalContext);

export default function LoginModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [callbackUrl, setCallbackUrl] = useState("/book");

  const openLoginModal = (url = "/book") => {
    setCallbackUrl(url);
    setIsOpen(true);
  };

  const closeLoginModal = () => {
    setIsOpen(false);
  };

  return (
    <LoginModalContext.Provider value={{ openLoginModal, closeLoginModal, isOpen }}>
      {children}
      <LoginModal
        isOpen={isOpen}
        onClose={closeLoginModal}
        callbackUrl={callbackUrl}
      />
    </LoginModalContext.Provider>
  );
}
