import { Moon, Sun } from 'lucide-react';

const DarkModeToggle = ({ enabled, onToggle }) => (
  <button className="btn btn-secondary h-10 w-10 p-0" type="button" onClick={onToggle} aria-label="Toggle dark mode">
    {enabled ? <Sun size={18} /> : <Moon size={18} />}
  </button>
);

export default DarkModeToggle;
