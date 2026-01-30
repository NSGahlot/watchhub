const Card = ({ title, subtitle, image, children, onClick }) => {
  return (
    <div
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-hub-panel/70 transition hover:border-hub-primary/60"
      onClick={onClick}
      role={onClick ? "button" : undefined}
    >
      {image && (
        <img
          src={image}
          alt={title}
          className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <p className="text-sm font-semibold text-white">{title}</p>
          {subtitle && <p className="text-xs text-white/60">{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  );
};

export default Card;
