import { ArrowUpRight, FileText } from 'lucide-react';
import { documentViewerHref } from '../../lib/documentPreview';

interface DocumentLinkProps { href: string | null | undefined; label: string; muted?: boolean; size?: 'sm' | 'md'; /** Fills its cell, label left and arrow right, for lists of files. */ fill?: boolean }

const safeUrl = (raw: string | null | undefined) => {
  if (!raw) return null;
  try { return new URL(raw).protocol === 'https:' ? raw : null; } catch { return null; }
};

export function DocumentLink({ href, label, muted = false, size = 'sm', fill = false }: DocumentLinkProps) {
  const url = safeUrl(href);
  const layout = fill ? 'flex w-full justify-start text-left' : 'inline-flex max-w-full justify-center';
  const sizing = fill ? 'min-h-11 gap-2 px-3 py-2 text-xs font-semibold' : size === 'md' ? 'min-h-12 gap-2 px-4 py-2.5 text-base font-semibold' : 'min-h-11 gap-1.5 px-4 py-2 text-sm font-semibold';
  const iconSize = size === 'md' ? 'h-5 w-5 shrink-0' : 'h-4 w-4 shrink-0';
  if (!url) return <span className={`${layout} items-center rounded-sm border border-slate-200 bg-slate-100 text-slate-500 ${sizing}`}><FileText className={iconSize} /><span className="min-w-0 break-words">{label} unavailable</span></span>;
  const fileName = decodeURIComponent(new URL(url).pathname.split('/').pop() || `${label}.docx`);
  return (
    <a
      href={documentViewerHref(url, fileName)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${layout} items-center rounded-sm transition-colors cursor-pointer shadow-2xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] ${sizing} ${muted ? 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900' : 'bg-[#C8102E] text-white hover:bg-[#A00D26]'}`}
    >
      <FileText className={iconSize} /><span className="min-w-0 break-words">{label}</span><ArrowUpRight className={`${iconSize} ${fill ? 'ml-auto text-slate-400' : ''}`} />
    </a>
  );
}
