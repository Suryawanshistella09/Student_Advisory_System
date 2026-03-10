export function LoadingSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded-lg" />
      <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-lg" />
      <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-lg" />
    </div>
  );
}
