'use client';

import React, { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterGroup {
  title: string;
  key: string;
  options: FilterOption[];
  type: 'checkbox' | 'radio' | 'range';
}

interface ProductFiltersProps {
  filters: FilterGroup[];
  onFilterChange: (key: string, value: string | string[], type: string) => void;
  onClearFilters: () => void;
  activeFilters: Record<string, string | string[]>;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onFilterChange,
  onClearFilters,
  activeFilters
}) => {
  const [openFilters, setOpenFilters] = useState<string[]>([]);

  const toggleFilter = (key: string) => {
    setOpenFilters(prev => 
      prev.includes(key) 
        ? prev.filter(f => f !== key)
        : [...prev, key]
    );
  };

  const handleFilterChange = (key: string, value: string, type: string) => {
    if (type === 'radio') {
      onFilterChange(key, value, type);
    } else {
      const currentValues = (activeFilters[key] as string[]) || [];
      const newValues = currentValues.includes(value)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value];
      onFilterChange(key, newValues, type);
    }
  };

  const isFilterActive = (key: string, value: string) => {
    const activeValues = activeFilters[key];
    if (Array.isArray(activeValues)) {
      return activeValues.includes(value);
    }
    return activeValues === value;
  };

  const hasActiveFilters = Object.keys(activeFilters).length > 0;

  return (
    <div className="bg-background border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Filters</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      {/* Filter Groups */}
      <div className="space-y-4">
        {filters.map((filter) => (
          <div key={filter.key} className="border-b border-border pb-4 last:border-b-0 last:pb-0">
            <button
              onClick={() => toggleFilter(filter.key)}
              className="flex items-center justify-between w-full text-left"
            >
              <span className="font-medium text-foreground">{filter.title}</span>
              <ChevronDown
                className={`h-4 w-4 text-muted-foreground transition-transform ${
                  openFilters.includes(filter.key) ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openFilters.includes(filter.key) && (
              <div className="mt-3 space-y-2">
                {filter.type === 'range' ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        className="w-full px-3 py-2 border border-border rounded-lg text-sm"
                      />
                      <span className="text-muted-foreground">to</span>
                      <input
                        type="number"
                        placeholder="Max"
                        className="w-full px-3 py-2 border border-border rounded-lg text-sm"
                      />
                    </div>
                  </div>
                ) : (
                  filter.options.map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center justify-between cursor-pointer hover:bg-muted/50 rounded-lg p-2"
                    >
                      <div className="flex items-center">
                        <input
                          type={filter.type === 'radio' ? 'radio' : 'checkbox'}
                          name={filter.key}
                          value={option.value}
                          checked={isFilterActive(filter.key, option.value)}
                          onChange={() => handleFilterChange(filter.key, option.value, filter.type)}
                          className="mr-3"
                        />
                        <span className="text-sm text-foreground">{option.label}</span>
                      </div>
                      {option.count !== undefined && (
                        <span className="text-xs text-muted-foreground">
                          ({option.count})
                        </span>
                      )}
                    </label>
                  ))
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-6 pt-4 border-t border-border">
          <h4 className="text-sm font-medium text-foreground mb-3">Active Filters:</h4>
          <div className="flex flex-wrap gap-2">
            {Object.entries(activeFilters).map(([key, values]) => {
              const filter = filters.find(f => f.key === key);
              if (!filter) return null;

              const displayValues = Array.isArray(values) ? values : [values];
              
              return displayValues.map((value) => (
                <span
                  key={`${key}-${value}`}
                  className="inline-flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-full text-xs"
                >
                  {filter.title}: {value}
                  <button
                    onClick={() => handleFilterChange(key, value, filter.type)}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ));
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductFilters;
