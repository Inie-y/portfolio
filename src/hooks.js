import { useState } from "react";

// touch/pen pointers do not "hover", so only mouse pointers drive the focus effect
export const isMouse = (e) => !e || !e.pointerType || e.pointerType === "mouse";

/**
 * "One item in focus, the rest dimmed" for a group of hoverable items.
 *   cls(key)      -> '' | '--focused' | '--dimmed'
 *   pointer(key)  -> { onPointerEnter, onPointerLeave }
 *   focus(key)    -> { onFocus, onBlur }  (keyboard focus; `visibleOnly` ignores mouse-click focus)
 */
export function useFocusGroup({ visibleOnly = false } = {}) {
  const [cur, setCur] = useState(null);

  return {
    cur,
    set: setCur,
    cls: (key) => (cur ? (cur === key ? "--focused" : "--dimmed") : ""),
    pointer: (key) => ({
      onPointerEnter: (e) => {
        if (isMouse(e)) setCur(key);
      },
      onPointerLeave: (e) => {
        if (isMouse(e)) setCur((c) => (c === key ? null : c));
      },
    }),
    focus: (key) => ({
      onFocus: (e) => {
        try {
          if (
            visibleOnly &&
            e.target.matches &&
            !e.target.matches(":focus-visible")
          )
            return;
        } catch {
          /* old browsers */
        }
        setCur(key);
      },
      onBlur: () => setCur((c) => (c === key ? null : c)),
    }),
  };
}
