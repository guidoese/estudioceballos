export default function PortraitPlaceholder({
  variant = "hero",
  src,
  alt,
  loading = "lazy",
  fetchPriority,
}) {
  return (
    <div className={`portrait-placeholder portrait-placeholder--${variant}`}>
      <img
        className="portrait-placeholder__image"
        src={src}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
      />
    </div>
  );
}
