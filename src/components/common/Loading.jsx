const Loading = ({ label = "Loading..." }) => {
  return (
    <div className="flex items-center gap-3 text-sm text-white/70">
      <span className="h-2 w-2 animate-pulse rounded-full bg-hub-primary"></span>
      {label}
    </div>
  );
};

export default Loading;
