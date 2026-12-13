import React from "react";

const Bar = ({ className = "" }) => (
  <div className={`h-4 rounded bg-[var(--bg-skeleton-bar)] shimmer ${className}`}></div>
);

const Card = () => (
  <div className="rounded-2xl bg-[var(--bg-skeleton-card)] shadow-sm p-4 space-y-3">
    <div className="h-5 w-28 bg-[var(--bg-skeleton-bar)] rounded shimmer"></div>
    <Bar className="w-3/4" />
    <Bar className="w-1/2" />
    <div className="h-8 w-24 bg-[var(--bg-skeleton-bar)] rounded shimmer"></div>
  </div>
);

const TableRow = () => (
  <div className="grid grid-cols-6 gap-3 py-2">
    <Bar className="col-span-2" />
    <Bar className="col-span-1" />
    <Bar className="col-span-1" />
    <Bar className="col-span-1" />
    <Bar className="col-span-1" />
  </div>
);

export default function GlobalSkeleton() {
  return (
    <div className="w-full h-full p-4 md:p-6 bg-[var(--bg-app)]">
      {/* Header skeleton */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-2">
          <div className="h-7 w-48 bg-[var(--bg-skeleton-bar)] rounded shimmer"></div>
          <div className="h-4 w-64 bg-[var(--bg-skeleton-bar)] rounded shimmer"></div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-10 w-40 bg-[var(--bg-skeleton-bar)] rounded shimmer"></div>
          <div className="h-10 w-28 bg-[var(--bg-skeleton-bar)] rounded shimmer"></div>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card /><Card /><Card /><Card />
      </div>

      {/* Mixed: filter bar + table */}
      <div className="rounded-2xl bg-[var(--bg-skeleton-surface)] shadow-sm p-4">
        <div className="mb-4 grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="h-10 bg-[var(--bg-skeleton-bar)] rounded shimmer"></div>
          <div className="h-10 bg-[var(--bg-skeleton-bar)] rounded shimmer"></div>
          <div className="h-10 bg-[var(--bg-skeleton-bar)] rounded shimmer"></div>
          <div className="h-10 bg-[var(--bg-skeleton-bar)] rounded shimmer"></div>
        </div>
        <div className="divide-y">
          {Array.from({ length: 8 }).map((_, i) => (
            <TableRow key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
