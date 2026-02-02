import { MutableRefObject, useEffect, useMemo } from "react";

interface Props {
  showMenu: boolean;
  setMenuDown: React.Dispatch<React.SetStateAction<boolean>>;
  inputRef: MutableRefObject<HTMLInputElement>;
  menuRef: MutableRefObject<HTMLDivElement>;
  menuDown: boolean;
}

const paddingBottom = 2; // Отступ над Menu

export const useMenuPosition = ({
  setMenuDown,
  showMenu,
  inputRef,
  menuRef,
  menuDown,
}: Props) => {
  useEffect(() => {
    if (!showMenu) return;

    const handlePosition = () => {
      if (!inputRef.current) return;
      const rect = inputRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;

      if (spaceBelow < menuRef.current?.offsetHeight + paddingBottom) {
        setMenuDown(false);
      } else {
        setMenuDown(true);
      }
    };

    window.addEventListener("scroll", handlePosition);
    window.addEventListener("resize", handlePosition);

    handlePosition();

    return () => {
      window.removeEventListener("scroll", handlePosition);
      window.removeEventListener("resize", handlePosition);
    };
  }, [showMenu]);

  const topMargin = useMemo(() => {
    return `-${menuRef.current?.offsetHeight + paddingBottom}px`;
  }, [menuRef, menuDown]);

  return {
    topMargin,
  };
};
