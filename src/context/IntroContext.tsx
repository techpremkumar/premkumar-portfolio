import { createContext, useContext } from "react";

interface IntroState {
  introDone: boolean;
}

export const IntroContext = createContext<IntroState>({ introDone: true });

export const useIntro = () => useContext(IntroContext);
