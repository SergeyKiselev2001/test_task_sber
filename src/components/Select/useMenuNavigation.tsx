import { useEffect } from "react";
import { Option } from "../../types";

interface Props {
showMenu: boolean;
focusedOption: string;
itemsToShow: Option[];
setFocusedOption: React.Dispatch<React.SetStateAction<string>>;
}

export const useMenuNavigation = ({ showMenu, focusedOption, itemsToShow, setFocusedOption }: Props) => {
 const onUp = () => {
    if (!focusedOption) {
      return;
    } else {
      const nextIndex =
        itemsToShow.findIndex((e) => e.value == focusedOption) - 1;
      nextIndex >= 0 && setFocusedOption(itemsToShow[nextIndex].value);
    }
  };

  const onDown = () => {
    if (!focusedOption) {
      setFocusedOption(itemsToShow[0].value);
    } else {
      const nextIndex =
        itemsToShow.findIndex((e) => e.value == focusedOption) + 1;
      nextIndex < itemsToShow.length &&
        setFocusedOption(itemsToShow[nextIndex].value);
    }
  };

  useEffect(() => {
    if (!showMenu) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        onUp();
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        onDown();
      }
    };

    window.addEventListener("keydown", handler);

    return () => {
      window.removeEventListener("keydown", handler);
    };
  }, [showMenu, onUp, onDown]);
}