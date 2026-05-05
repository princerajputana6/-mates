export default function Brand({ size = 'md', gradient = false, className = '' }) {
  const sizes = {
    sm: 'text-xl md:text-2xl',
    md: 'text-2xl md:text-3xl',
    lg: 'text-4xl md:text-5xl',
    xl: 'text-6xl md:text-7xl',
  };
  return (
    <span className={`inline-flex items-baseline leading-none ${sizes[size]} ${className}`}>
      <span
        className={`font-deva italic font-bold tracking-tight ${
          gradient ? 'gradient-text' : 'text-sand'
        }`}
        style={{ marginRight: '0.05em' }}
      >
        सफ़र
      </span>
      <span className="font-display tracking-tight text-sand">mates</span>
    </span>
  );
}

export const BRAND_TEXT = 'सफ़रmates';
