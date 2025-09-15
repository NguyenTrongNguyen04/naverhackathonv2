import React from 'react';
import LoadingSpinner from './LoadingSpinner';

const PageLoader = ({ isLoading, children }) => {
  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-white dark:bg-slate-900 flex items-center justify-center z-50">
        <div className="text-center">
          <LoadingSpinner size="xl" className="mb-4" />
          <p className="text-gray-600 dark:text-gray-400 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return children;
};

export default PageLoader;
