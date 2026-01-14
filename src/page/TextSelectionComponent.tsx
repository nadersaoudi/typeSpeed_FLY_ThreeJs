import React, { useEffect } from "react";
import { Button } from "../components/ui/button";
import { Underline } from "lucide-react";

interface TextSelectEvent {
  selectedText: string;
}

const TextSelectionComponent: React.FC = () => {
  const [textEditor, setTextEditor] = React.useState<string>("");
  const [selectedText, setSelectedText] = React.useState<string>("");
  useEffect(() => {
    const handleSelectionChange = () => {
      if (textEditor === "") {
        setTextEditor("");
      }
      if (textEditor !== "") {
        const selection = window.getSelection()?.toString();

        if (selection) {
          const textSelectEvent: TextSelectEvent = { selectedText: selection };
          document.dispatchEvent(
            new CustomEvent<TextSelectEvent>("textSelect", {
              detail: textSelectEvent,
            })
          );
        }
      }
    };

    document.addEventListener("selectionchange", handleSelectionChange);

    return () => {
      document.removeEventListener("selectionchange", handleSelectionChange);
    };
  }, [textEditor]);

  useEffect(() => {
    const handleTextSelect: EventListener = (event) => {
      const customEvent = event as CustomEvent<TextSelectEvent>;
      setSelectedText(customEvent.detail.selectedText);
    };

    document.addEventListener("textSelect", handleTextSelect);

    return () => {
      document.removeEventListener("textSelect", handleTextSelect);
    };
  }, []);

  const [bold, setBold] = React.useState<boolean>(false);
  const [underline, setUnderline] = React.useState<boolean>(false);

  const changeFont = () => {
    setBold(!bold);
  };

  return (
    <div className="container w-full h-[50%] justify-center items-center">
      <textarea
        value={textEditor}
        onChange={(event) => setTextEditor(event.target.value)}
        className={`w-full h-full outline-none border rounded-md p-2 text-black`}
      />

      {
        <p>
          Selected text:{" "}
          <span
            className={` ${bold ? "font-bold" : "font-medium"} ${
              underline ? "underline" : ""
            } p-2 text-black`}
          >
            {selectedText}
          </span>
        </p>
      }
      <div className="flex gap-3">
        <Button onClick={() => setSelectedText("")}>Reset</Button>
        <Button onClick={() => changeFont()}>B</Button>
        <Button onClick={() => setUnderline(!underline)}>U</Button>
      </div>
    </div>
  );
};

export default TextSelectionComponent;
