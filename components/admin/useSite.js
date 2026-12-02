'use client';
import { useEffect, useRef, useState } from 'react';
import { api, savedMessage } from './api';
import { useToast } from './Toast';
import { useEditorKeys } from './useEditor';

// Loads the site settings and saves only the groups that were edited.
export function useSite() {
  const toast = useToast();
  const [site, setSite] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const changed = useRef(new Set());

  useEffect(() => {
    api('/site').then(setSite).catch((e) => setError(e.message));
  }, []);

  const patch = (group, value) => {
    changed.current.add(group);
    setSite((s) => ({ ...s, [group]: typeof value === 'function' ? value(s[group]) : value }));
    setDirty(true);
  };
  const field = (group, key) => (v) => patch(group, (prev) => ({ ...prev, [key]: v }));

  const save = async () => {
    if (saving || !dirty) return;
    const groups = [...changed.current];
    changed.current = new Set();
    setSaving(true);
    try {
      const r = await api('/site', { method: 'PUT', body: Object.fromEntries(groups.map((g) => [g, site[g]])) });
      // Anything typed while saving is still unsaved.
      setDirty(changed.current.size > 0);
      toast(savedMessage(r));
    } catch (e) {
      groups.forEach((g) => changed.current.add(g));
      toast(e.message, 'error');
    } finally {
      setSaving(false);
    }
  };
  useEditorKeys({ dirty, onSave: save });

  return { site, error, saving, dirty, patch, field, save };
}
