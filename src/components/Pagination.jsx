import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ page, pages, onPage }) {
  if (pages <= 1) return null;
  const nums = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || (i >= page - 1 && i <= page + 1)) nums.push(i);
    else if (nums[nums.length - 1] !== '...') nums.push('...');
  }
  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => onPage(page - 1)}><ChevronLeft size={14} /></button>
      {nums.map((n, i) =>
        n === '...'
          ? <span key={i} style={{ color: 'var(--gray-400)', padding: '0 4px' }}>…</span>
          : <button key={n} className={page === n ? 'active' : ''} onClick={() => onPage(n)}>{n}</button>
      )}
      <button disabled={page === pages} onClick={() => onPage(page + 1)}><ChevronRight size={14} /></button>
    </div>
  );
}
