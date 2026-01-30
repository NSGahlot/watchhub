const AnimeDetails = ({ anime }) => {
  if (!anime) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <img
        src={anime?.images?.jpg?.large_image_url}
        alt={anime?.title}
        className="w-full rounded-2xl object-cover"
      />
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">{anime?.title}</h1>
          <p className="text-sm text-white/60">{anime?.title_japanese}</p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-white/70">
          <span>Score: {anime?.score ?? "N/A"}</span>
          <span>Episodes: {anime?.episodes ?? "N/A"}</span>
          <span>Status: {anime?.status ?? "N/A"}</span>
        </div>
        <p className="text-sm leading-relaxed text-white/70">
          {anime?.synopsis}
        </p>
      </div>
    </div>
  );
};

export default AnimeDetails;
