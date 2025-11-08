import Link from 'next/link';
import { PaginationMeta } from '@/lib/types';

interface PaginationProps {
  meta: PaginationMeta;
  basePath: string;
}

export default function Pagination({ meta, basePath }: PaginationProps) {
  const { current_page, last_page } = meta;

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (last_page <= maxVisible) {
      for (let i = 1; i <= last_page; i++) {
        pages.push(i);
      }
    } else {
      if (current_page <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(last_page);
      } else if (current_page >= last_page - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = last_page - 3; i <= last_page; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = current_page - 1; i <= current_page + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(last_page);
      }
    }

    return pages;
  };

  if (last_page <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-2 mt-8">
      {current_page > 1 && (
        <Link
          href={`${basePath}?page=${current_page - 1}`}
          className="px-4 py-2 border rounded-lg hover:bg-gray-50"
        >
          Previous
        </Link>
      )}

      {getPageNumbers().map((page, index) =>
        page === '...' ? (
          <span key={`ellipsis-${index}`} className="px-4 py-2">
            ...
          </span>
        ) : (
          <Link
            key={page}
            href={`${basePath}?page=${page}`}
            className={`px-4 py-2 border rounded-lg ${
              current_page === page
                ? 'bg-blue-600 text-white'
                : 'hover:bg-gray-50'
            }`}
          >
            {page}
          </Link>
        )
      )}

      {current_page < last_page && (
        <Link
          href={`${basePath}?page=${current_page + 1}`}
          className="px-4 py-2 border rounded-lg hover:bg-gray-50"
        >
          Next
        </Link>
      )}
    </div>
  );
}