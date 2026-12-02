'use client';
import { useEffect, useRef } from 'react';

// Warns before leaving with unsaved changes, and saves on Cmd/Ctrl + S.
export function useEditorKeys({ dirty, onSave }) {
  const saveRef = useRef(onSave);
  saveRef.current = onSave;

  useEffect(() => {
    const before = (e) => {
      if (!dirty) return;
      e.preventDefault();
      e.returnValue = '';
    };
    const keys = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveRef.current?.();
      }
    };
    window.addEventListener('beforeunload', before);
    window.addEventListener('keydown', keys);
    return () => {
      window.removeEventListener('beforeunload', before);
      window.removeEventListener('keydown', keys);
    };
  }, [dirty]);
}
