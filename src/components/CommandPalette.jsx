import { useState, useEffect, useRef } from 'react';
import { siteConfig } from '../data/portfolio';

const defaultResume = siteConfig.resumes.find((r) => r.isDefault) ?? siteConfig.resumes[0];

const ACTIONS = [
  { id: 'nairochat', group: 'Case Studies', label: 'NairoChat — Flagship SaaS Case Study', shortcut: 'N', href: '/projects/nairochat' },
  { id: 'askmydocs', group: 'Case Studies', label: 'AskMyDocs — Hybrid RAG Case Study', href: '/projects/askmydocs' },
  { id: 'hmp', group: 'Case Studies', label: 'Hospital Management Portal Case Study', href: '/projects/hospital-management-portal' },
  { id: 'projects', group: 'Navigation', label: 'Browse All Projects (12)', shortcut: 'P', href: '/projects' },
  { id: 'experience', group: 'Navigation', label: 'Professional Experience', href: '/#experience' },
  { id: 'skills', group: 'Navigation', label: 'Technical Stack Matrix', href: '/#skills' },
  { id: 'research', group: 'Navigation', label: 'Research & Undergraduate Thesis', href: '/research' },
  { id: 'resume', group: 'Quick Actions', label: 'Preview & Download Resume (PDF)', shortcut: 'R', href: '/resume' },
  { id: 'copy-email', group: 'Quick Actions', label: `Copy Email (${siteConfig.email})`, shortcut: 'E', action: 'copy-email' },
  { id: 'github', group: 'Links', label: 'Open GitHub Profile ↗', href: siteConfig.githubUrl, external: true },
  { id: 'linkedin', group: 'Links', label: 'Open LinkedIn Profile ↗', href: siteConfig.linkedinUrl, external: true },
  { id: 'nairochat-web', group: 'Links', label: 'Visit nairochat.com ↗', href: siteConfig.nairoChatUrl, external: true },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const filtered = ACTIONS.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q);
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const execute = async (item) => {
    if (!item) return;
    if (item.action === 'copy-email') {
      try {
        await navigator.clipboard.writeText(siteConfig.email);
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          setOpen(false);
        }, 900);
      } catch {
        window.location.href = `mailto:${siteConfig.email}`;
        setOpen(false);
      }
      return;
    }

    setOpen(false);
    if (item.external) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = item.href;
    }
  };

  const handleInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      execute(filtered[selectedIndex]);
    }
  };

  return (
    <>
      <button
        type="button"
        className="cmd-trigger"
        onClick={() => setOpen(true)}
        aria-label="Open quick navigation menu (Command K)"
        title="Quick Navigation (⌘K)"
      >
        <span>Search</span>
        <kbd>⌘K</kbd>
      </button>

      {open && (
        <div
          className="cmd-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          onClick={() => setOpen(false)}
        >
          <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cmd-header">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                className="cmd-input"
                placeholder="Jump to project, section, resume, or copy email..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
              />
              <button type="button" className="cmd-esc" onClick={() => setOpen(false)}>
                ESC
              </button>
            </div>

            <div className="cmd-list" role="listbox">
              {filtered.length === 0 ? (
                <div className="cmd-empty">No matching actions found.</div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={idx === selectedIndex}
                    className={`cmd-item ${idx === selectedIndex ? 'is-selected' : ''}`}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => execute(item)}
                  >
                    <span className="cmd-item-left">
                      <span className="cmd-item-group">{item.group}</span>
                      <span className="cmd-item-label">
                        {item.action === 'copy-email' && copied ? 'Email copied to clipboard ✓' : item.label}
                      </span>
                    </span>
                    {item.shortcut && <kbd className="cmd-kbd">{item.shortcut}</kbd>}
                  </button>
                ))
              )}
            </div>

            <div className="cmd-footer">
              <span>↑↓ Navigate</span>
              <span>↵ Select</span>
              <a
                href={defaultResume.url}
                download={defaultResume.filename}
                target="_blank"
                rel="noreferrer"
                className="cmd-footer-link"
              >
                Direct CV PDF ↓
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

