import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/solid';
import PropTypes from 'prop-types';
import { usePagination, DOTS } from '../hooks/usePagination';
import 'tailwindcss/tailwind.css';

interface PaginationProps {
  onPageChange: (page: number) => void;
  totalCount: number;
  siblingCount?: number;
  currentPage: number;
  pageSize: number;
}

const Pagination: React.FC<PaginationProps> = ({
  onPageChange,
  totalCount,
  siblingCount = 1,
  currentPage,
  pageSize
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  return (
    <ul className="flex list-none justify-center">
      <li
        className={`flex items-center cursor-pointer ${currentPage === 1 ? 'opacity-50' : ''}`}
        onClick={onPrevious}
        aria-disabled={currentPage === 1}
        aria-label="Previous Page"
      >
        <ChevronLeftIcon className="h-5 w-5" />
      </li>
      {paginationRange.map((pageNumber, index) => {
        if (pageNumber === DOTS) {
          return <li key={index} className="flex items-center">...</li>;
        }

        return (
          <li
            key={index}
            className={`flex items-center cursor-pointer ${pageNumber === currentPage ? 'font-bold' : ''}`}
            onClick={() => onPageChange(pageNumber)}
            aria-current={pageNumber === currentPage ? 'page' : undefined}
            aria-label={`Page ${pageNumber}`}
          >
            {pageNumber}
          </li>
        );
      })}
      <li
        className={`flex items-center cursor-pointer ${currentPage === Math.ceil(totalCount / pageSize) ? 'opacity-50' : ''}`}
        onClick={onNext}
        aria-disabled={currentPage === Math.ceil(totalCount / pageSize)}
        aria-label="Next Page"
      >
        <ChevronRightIcon className="h-5 w-5" />
      </li>
    </ul>
  );
};

Pagination.propTypes = {
  onPageChange: PropTypes.func.isRequired,
  totalCount: PropTypes.number.isRequired,
  siblingCount: PropTypes.number,
  currentPage: PropTypes.number.isRequired,
  pageSize: PropTypes.number.isRequired
};

export default Pagination;
