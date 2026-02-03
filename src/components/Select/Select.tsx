import { MutableRefObject, useEffect, useRef, useState } from "react";
import classes from "./Select.module.css";
import { Option } from "../../types";
import { useOutsideClick } from "../../hooks";
import clearIcon from "./clear.svg";
import closeIcon from "./close.svg";
import classNames from "classnames";
import { useMenuPosition } from "./useMenuPosition";
import { useMenuNavigation } from "./useMenuNavigation";

interface Props {
  onSelect: (value: string) => void;
  items: Option[];
}

export const Select = ({ items, onSelect }: Props) => {
  const [showMenu, setShowMenu] = useState(false);
  const [menuDown, setMenuDown] = useState(true);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const menuRef = useRef() as MutableRefObject<HTMLDivElement>;
  const inputRef = useRef() as MutableRefObject<HTMLInputElement>;

  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [itemsToShow, setItemsToShow] = useState(items);
  const [focusedOption, setFocusedOption] = useState("");
  const [selectedOption, setSelectedOption] = useState("");
  const [text, setText] = useState("");

  useEffect(() => {
    !text.trim()
      ? setItemsToShow(items)
      : setItemsToShow(items.filter((i) => i.name.includes(text.trim())));
  }, [text, items]);

  useOutsideClick(inputRef, () => {
    setShowMenu(false);
  });

  const { topMargin } = useMenuPosition({ inputRef, menuDown, menuRef, showMenu, setMenuDown })

  useMenuNavigation({ focusedOption, itemsToShow, showMenu, setFocusedOption })

  useEffect(() => {
    if (!showMenu) {
      setFocusedOption("");
    }
  }, [showMenu]);

  useEffect(() => {
    if (!focusedOption) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        selectOption(e, focusedOption);
      }
    };

    window.addEventListener("keydown", handler);

    return () => {
      window.removeEventListener("keydown", handler);
    };
  }, [focusedOption]);

  useEffect(() => {
    if (!isInputFocused) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        setShowMenu(true);
      }
    };

    window.addEventListener("keydown", handler);

    return () => {
      window.removeEventListener("keydown", handler);
    };
  }, [isInputFocused]);

 
  const selectOption = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent> | KeyboardEvent,
    value: string,
  ) => {
    e.stopPropagation();
    setShowMenu(false);

    setSelectedOption(value);
    const item = items.find((i) => i.value == value);
    setText(item?.name || "");
    onSelect(value);
  };

  const clearInput = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.stopPropagation();
    e.preventDefault();
    setText("");
    setSelectedOption("");
  };

  const closeMenu = (e?: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e?.stopPropagation();
    setShowMenu(false);
  };

  useEffect(() => {
    const activeIndex = itemsToShow.findIndex((i) => i.value === focusedOption);
    const el = itemRefs.current[activeIndex];
    el?.scrollIntoView({
      block: "nearest",
    });
  }, [focusedOption]);

  return (
    <div className={classes.root}>
      <div
        className={classes.selectWrapper}
        onClick={() => inputRef.current.focus()}
      >
        <input
          className={classes.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          name="select"
          style={{ ...(showMenu && { borderBottom: "2px solid #0066cc" }) }}
          onClick={() => setShowMenu(true)}
          onFocus={() => setIsInputFocused(true)}
          onBlur={() => {
            setIsInputFocused(false);
            closeMenu();
          }}
          ref={inputRef}
        />
        {showMenu && (
          <>
            <img
              className={classes.clear}
              onMouseDown={(e) => clearInput(e)}
              src={clearIcon}
              alt="clear"
            />
            <img
              className={classes.close}
              onMouseDown={(e) => closeMenu(e)}
              src={closeIcon}
              alt="close"
            />
          </>
        )}
      </div>

      {showMenu && (
        <div
          className={classes.menu}
          tabIndex={-1}
          ref={menuRef}
          style={{...(menuDown ? { top: "44px" } : { top: topMargin })}}
        >
          {/* Тут в целом можно и виртуализацию сделать, но на 1000 элементах лагов нет */}
          {itemsToShow.map(({ name, value }, index) => (
            <div
              key={value}
              ref={(el) => (itemRefs.current[index] = el)}
              className={classNames(
                classes.option,
                focusedOption == value && classes.focusedOption,
                selectedOption == value && classes.selectedOption
              )}
              onMouseDown={(e) => selectOption(e, value)}
            >
              {name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
