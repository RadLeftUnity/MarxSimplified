import React, { useState } from 'react';

interface PageJumpControlProps {
  currentPage: number;
  totalPages: number;
  onJump: (page: number) => void;
  idPrefix?: string;
}

export const PageJumpControl: React.FC<PageJumpControlProps> = ({
  currentPage,
  totalPages,
  onJump,
  idPrefix = 'page-jump',
}) => {
  const [inputValue, setInputValue] = useState('');

  if (totalPages <= 1) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(inputValue.trim(), 10);
    if (Number.isNaN(parsed)) return;
    const clamped = Math.max(1, Math.min(totalPages, parsed));
    onJump(clamped);
    setInputValue('');
  };

  return (
    <form className="page-jump-form" onSubmit={handleSubmit}>
      <label htmlFor={`${idPrefix}-input`} className="page-jump-label">
        Page
      </label>
      <input
        id={`${idPrefix}-input`}
        type="number"
        min={1}
        max={totalPages}
        inputMode="numeric"
        className="page-jump-input"
        placeholder={String(currentPage)}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        aria-label={`Jump to page (1 to ${totalPages})`}
      />
      <button type="submit" className="page-jump-btn">
        Go
      </button>
    </form>
  );
};
