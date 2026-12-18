import { Pencil, Plus, Trash2 } from 'lucide-react';
import type { RevisionLogEntry } from '../../../types/revisionLog';
import { formatDate, formatDateTime } from '../../../lib/format';
import { DocumentLink } from '../../ui/DocumentLink';
import { RemarksEditor } from './RemarksEditor';

interface RevisionLogRowProps {
  entry: RevisionLogEntry;
  editing: boolean;
  onEditRemarks: () => void;
  onCancelEdit: () => void;
  onSaveRemarks: (remarks: string) => Promise<void>;
  onEditEntry: () => void;
  onDelete: () => void;
}

/** Sized by the list's own width (`@container` on its wrapper), not the screen's: the sidebar takes a varying share of it. */
export const ROW_GRID = '@3xl:grid @3xl:grid-cols-[6.5rem_6rem_minmax(0,1.15fr)_minmax(0,1fr)] @3xl:gap-x-4';

const iconButton = 'inline-flex h-11 w-11 items-center justify-center rounded-sm text-slate-400 @3xl:h-9 @3xl:w-9 hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]';

/** One log entry: a stacked block in a narrow list, a table row in a wide one. */
export function RevisionLogRow({ entry, editing, onEditRemarks, onCancelEdit, onSaveRemarks, onEditEntry, onDelete }: RevisionLogRowProps) {
  const isManual = entry.kind === 'MANUAL';
  const isOutcome = entry.kind === 'OUTCOME';
  const canEdit = isManual ? entry.editable.versionLabel || entry.editable.date : entry.editable.remarks && Boolean(entry.remarks);
  const showActions = !editing && (canEdit || entry.editable.deletable);
  return (
    <li className={`px-4 py-4 ${ROW_GRID}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 @3xl:contents">
        <p className="min-w-0 break-words text-sm font-semibold text-slate-900">{entry.versionLabel || <span className="font-normal text-slate-400">—</span>}</p>
        <p className="text-xs text-slate-500 @3xl:text-sm">{entry.date ? formatDate(entry.date) : '—'}</p>
      </div>

      <div className="mt-2 min-w-0 space-y-1.5 @3xl:mt-0">
        <p className={`flex flex-wrap items-center gap-2 text-sm ${isOutcome ? 'font-medium text-slate-600' : 'font-semibold text-slate-800'}`}>
          <span className="min-w-0 break-words">{entry.title}</span>
          {isManual && <span className="rounded-sm border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">Manual</span>}
        </p>
        {entry.details.map((line, index) => (
          <p key={index} className={`break-words text-xs ${line.startsWith('Returned for correction') ? 'text-amber-700' : 'text-slate-500'}`}>{line}</p>
        ))}
        {entry.files.length > 0 && (
          <div className="grid gap-2 pt-1 @md:grid-cols-2 @3xl:grid-cols-1">
            {entry.files.map((file, index) => <DocumentLink key={`${index}-${file.label}`} href={file.url} label={file.label} muted fill />)}
          </div>
        )}
      </div>

      <div className="mt-3 grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-x-3 border-t border-slate-100 pt-3 @3xl:mt-0 @3xl:content-start @3xl:border-t-0 @3xl:pt-0">
        <p className="self-center text-[11px] font-semibold uppercase tracking-wide text-slate-400 @3xl:hidden">RPDU remarks</p>

        {showActions && (
          <div className="-my-2 -mr-3 flex items-center @3xl:col-start-2 @3xl:row-start-1 @3xl:-mr-2 @3xl:self-start">
            {canEdit && <button type="button" onClick={isManual ? onEditEntry : onEditRemarks} aria-label={isManual ? 'Edit entry' : 'Edit remarks'} className={iconButton}><Pencil className="h-4 w-4" /></button>}
            {entry.editable.deletable && <button type="button" onClick={onDelete} aria-label="Delete entry" className={`${iconButton} hover:text-red-600`}><Trash2 className="h-4 w-4" /></button>}
          </div>
        )}

        {editing ? (
          <div className="col-span-2 mt-2 @3xl:mt-0">
            <RemarksEditor key={entry.key} initial={entry.remarks} required={isManual} onSave={onSaveRemarks} onCancel={onCancelEdit} />
          </div>
        ) : entry.remarks ? (
          <div className="col-span-2 mt-1.5 min-w-0 @3xl:col-span-1 @3xl:col-start-1 @3xl:row-start-1 @3xl:mt-0">
            <p className="whitespace-pre-wrap break-words text-sm text-slate-700">{entry.remarks}</p>
            {entry.remarksAt && <p className="mt-1 text-xs text-slate-400">Edited by {entry.remarksBy || 'RPDU'} · {formatDateTime(entry.remarksAt)}</p>}
          </div>
        ) : entry.editable.remarks && !isManual ? (
          <button type="button" onClick={onEditRemarks} className="-my-2 inline-flex min-h-11 items-center gap-1.5 justify-self-end rounded-sm text-xs font-semibold text-slate-600 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] @3xl:col-start-1 @3xl:min-h-9 @3xl:justify-self-start"><Plus className="h-4 w-4" />Add remark</button>
        ) : <span className="text-sm text-slate-400 @3xl:col-start-1 @3xl:row-start-1">—</span>}
      </div>
    </li>
  );
}
