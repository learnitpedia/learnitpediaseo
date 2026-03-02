
import React from 'react';
import { FieldType } from '../types';
import { Icons } from '../constants';

interface InputGroupProps {
  label: string;
  name: string;
  value: string;
  placeholder: string;
  type?: FieldType;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onAction?: () => void;
  isActionLoading?: boolean;
  actionIcon?: React.ReactNode;
  actionLabel?: string;
  disabledCondition?: boolean;
  onCopy?: () => void;
}

const InputGroup: React.FC<InputGroupProps> = ({ 
  label, 
  name, 
  value, 
  placeholder, 
  type = FieldType.TEXT,
  onChange,
  onAction,
  isActionLoading,
  actionIcon,
  actionLabel = 'SUGGEST',
  disabledCondition,
  onCopy
}) => {
  const [isCopied, setIsCopied] = React.useState(false);
  const commonClasses = "w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all";
  const isDisabled = disabledCondition !== undefined ? disabledCondition : !value;

  const handleCopy = () => {
    if (onCopy) {
      onCopy();
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col gap-2 mb-6">
      <div className="flex justify-between items-center">
        <label htmlFor={name} className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
          {label}
        </label>
        <div className="flex items-center gap-2">
          {onCopy && (
            <button
              type="button"
              onClick={handleCopy}
              disabled={!value}
              className={`flex items-center gap-1.5 text-xs font-bold px-2 py-1 rounded transition-all ${
                !value
                  ? 'text-slate-600 opacity-50 cursor-not-allowed' 
                  : isCopied 
                    ? 'text-emerald-400 bg-emerald-500/10'
                    : 'text-slate-400 hover:bg-slate-500/10 hover:text-slate-300'
              }`}
            >
              {isCopied ? <Icons.Check /> : <Icons.Copy />}
              {isCopied ? 'COPIED' : 'COPY'}
            </button>
          )}
          {onAction && (
            <button
              type="button"
              onClick={onAction}
              disabled={isActionLoading || isDisabled}
              className={`flex items-center gap-1.5 text-xs font-bold px-2 py-1 rounded transition-all ${
                isActionLoading || isDisabled
                  ? 'text-slate-600 opacity-50 cursor-not-allowed' 
                  : 'text-indigo-400 hover:bg-indigo-500/10 hover:text-indigo-300'
              }`}
            >
              {isActionLoading ? <Icons.Loader /> : (actionIcon || <Icons.Wand />)}
              {isActionLoading ? 'THINKING...' : actionLabel}
            </button>
          )}
        </div>
      </div>
      
      <div className="relative">
        {type === FieldType.TEXTAREA ? (
          <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={4}
            className={commonClasses}
          />
        ) : (
          <input
            id={name}
            name={name}
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={commonClasses}
          />
        )}
      </div>
    </div>
  );
};

export default InputGroup;
