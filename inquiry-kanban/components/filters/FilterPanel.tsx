'use client';

import { useState, useEffect, useCallback } from 'react';
import debounce from 'debounce';
import { useInquiryStore } from '../../store/inquiryStore';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { formatCurrency } from '../../lib/utils';

export function FilterPanel() {
  const { filters, setFilters, clearFilters } = useInquiryStore();
  const [localClientName, setLocalClientName] = useState(filters.clientName);
  const [localMinValue, setLocalMinValue] = useState(filters.minValue);

  // Debounced client name filter
  const debouncedSetClientName = useCallback(
    debounce((value: string) => {
      setFilters({ clientName: value });
    }, 300),
    [setFilters]
  );

  useEffect(() => {
    debouncedSetClientName(localClientName);
  }, [localClientName, debouncedSetClientName]);

  const handleDateChange = (type: 'start' | 'end', value: string) => {
    const date = value ? new Date(value) : null;
    setFilters({
      dateRange: {
        ...filters.dateRange,
        [type]: date,
      },
    });
  };

  const handleMinValueChange = (value: number) => {
    setLocalMinValue(value);
    setFilters({ minValue: value });
  };

  const activeFilterCount = [
    filters.clientName ? 1 : 0,
    filters.minValue > 0 ? 1 : 0,
    filters.dateRange.start ? 1 : 0,
    filters.dateRange.end ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  return (
    <Card className="mb-6">
      <CardContent className="p-4">
        <div className="flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
            <div className="flex items-center space-x-2">
              {activeFilterCount > 0 && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {activeFilterCount} active
                </span>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                disabled={activeFilterCount === 0}
              >
                Clear All
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Client Name Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Client Name
              </label>
              <input
                type="text"
                value={localClientName}
                onChange={(e) => setLocalClientName(e.target.value)}
                placeholder="Search clients..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Date Range Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Event Date Range
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={filters.dateRange.start?.toISOString().split('T')[0] || ''}
                  onChange={(e) => handleDateChange('start', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
                <input
                  type="date"
                  value={filters.dateRange.end?.toISOString().split('T')[0] || ''}
                  onChange={(e) => handleDateChange('end', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Minimum Value Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Minimum Value: {formatCurrency(localMinValue)}
              </label>
              <input
                type="range"
                min="0"
                max="100000"
                step="1000"
                value={localMinValue}
                onChange={(e) => handleMinValueChange(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>CHF 0</span>
                <span>CHF 100k</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}