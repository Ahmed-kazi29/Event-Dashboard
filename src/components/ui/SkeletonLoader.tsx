import { memo } from "react";

interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
}

export const Skeleton = memo(
  ({ className = "", width, height }: SkeletonProps) => (
    <div
      className={`animate-pulse bg-gray-800 rounded ${className}`}
      style={{ width, height }}
    />
  )
);
Skeleton.displayName = "Skeleton";

export const EventCardSkeleton = memo(() => (
  <div className="border border-gray-700 rounded-lg p-6 space-y-4">
    <div className="flex justify-between items-start">
      <div className="space-y-2 flex-1">
        <Skeleton height="24px" width="70%" />
        <Skeleton height="16px" width="50%" />
      </div>
      <Skeleton height="20px" width="80px" />
    </div>
    <div className="space-y-2">
      <Skeleton height="16px" width="40%" />
      <Skeleton height="16px" width="60%" />
      <Skeleton height="16px" width="30%" />
    </div>
    <div className="flex justify-end space-x-2">
      <Skeleton height="36px" width="80px" />
      <Skeleton height="36px" width="80px" />
    </div>
  </div>
));
EventCardSkeleton.displayName = "EventCardSkeleton";

export const EventListSkeleton = memo(() => (
  <div className="space-y-4">
    {Array.from({ length: 6 }, (_, i) => (
      <EventCardSkeleton key={i} />
    ))}
  </div>
));
EventListSkeleton.displayName = "EventListSkeleton";

export const SearchBarSkeleton = memo(() => (
  <div className="flex flex-col sm:flex-row gap-4 mb-6">
    <div className="flex-1">
      <Skeleton height="40px" width="100%" />
    </div>
    <Skeleton height="40px" width="120px" />
  </div>
));
SearchBarSkeleton.displayName = "SearchBarSkeleton";

export const ControlsSkeleton = memo(() => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
    <div className="space-y-2">
      <Skeleton height="20px" width="80px" />
      <Skeleton height="40px" width="100%" />
    </div>
    <div className="space-y-2">
      <Skeleton height="20px" width="100px" />
      <Skeleton height="40px" width="100%" />
    </div>
    <div className="space-y-2">
      <Skeleton height="20px" width="90px" />
      <Skeleton height="40px" width="100%" />
    </div>
  </div>
));
ControlsSkeleton.displayName = "ControlsSkeleton";

export const EventHeaderSkeleton = memo(() => (
  <div className="flex justify-between items-center mb-6">
    <Skeleton height="24px" width="200px" />
    <Skeleton height="36px" width="120px" />
  </div>
));
EventHeaderSkeleton.displayName = "EventHeaderSkeleton";

export const DashboardSkeleton = memo(() => (
  <div className="min-h-screen bg-black text-white">
    <div className="container mx-auto p-4">
      <div className="w-full max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <Skeleton height="36px" width="280px" className="mx-auto" />
        </header>

        <SearchBarSkeleton />

        <main className="space-y-6">
          <ControlsSkeleton />
          <EventHeaderSkeleton />
          <EventListSkeleton />
        </main>
      </div>
    </div>
  </div>
));
DashboardSkeleton.displayName = "DashboardSkeleton";
