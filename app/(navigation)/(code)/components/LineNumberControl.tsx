import { useAtom, useAtomValue, useSetAtom } from "jotai";
import React, { useCallback } from "react";
import useHotkeys from "../../../../utils/useHotkeys";
import ControlContainer from "./ControlContainer";
import { Switch } from "@/components/switch";
import { showLineNumbersAtom } from "../store";
import { themeAtom, themeLineNumbersAtom, THEMES } from "../store/themes";

const LineNumberControl: React.FC = () => {
  const theme = useAtomValue(themeAtom);
  const showLineNumbers = useAtomValue(themeLineNumbersAtom);
  const setShowLineNumbers = useSetAtom(showLineNumbersAtom);
  const isToggleable = !theme.partner || theme.id === THEMES.kernl.id;
  const toggleShowLineNumbers = useCallback(() => {
    if (!isToggleable) return;
    setShowLineNumbers((old) => !old);
  }, [setShowLineNumbers, isToggleable]);

  useHotkeys("n", toggleShowLineNumbers);

  return (
    <ControlContainer title="Line numbers">
      <Switch checked={showLineNumbers} onCheckedChange={setShowLineNumbers} disabled={!isToggleable} />
    </ControlContainer>
  );
};

export default LineNumberControl;
