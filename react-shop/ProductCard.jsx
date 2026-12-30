import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCurrency } from './CurrencyContext';
import { useCart } from './CartContext';

export default function ProductCard({ product }) {
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();

  const [hovered,setHovered]=React.useState(false);
  if (!product) return null;

  const primaryImage =
    product.featuredImage ||
    product.images?.[0] ||
    '/look-0.svg';
  const secondaryImage = product.images?.[1] || primaryImage;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant = product.variants?.find(v=>v.price===product.price) || product.variants?.[0] || {
      id: `${product.id}-v1`,
      sku: `${product.handle}-001`,
      title: 'Standard Edition',
      price: product.price
    };
    addToCart(product, defaultVariant, 1);
  };

  const hasDiscount = Number(product.compareAtPrice) > Number(product.price);
  const discountPercent = hasDiscount
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <div onMouseEnter={()=>setHovered(true)} className="shop-card group relative bg-white overflow-hidden rounded-[5px] transition-all duration-300 flex flex-col">
      {/* Product Image & Badges */}
      <div className="relative block aspect-[4/5] overflow-hidden bg-stone-100"><Link to={`/product/${product.handle || product.id}`} aria-label={product.title} className="block h-full">
        <img
          src={primaryImage}
          alt={product.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
          onError={(e) => {
            if(e.currentTarget.getAttribute('src')!==primaryImage)e.currentTarget.src=primaryImage;
            else e.currentTarget.hidden=true;
          }}
        />

        {/* Hover image fade */}
        {hovered && product.images?.length > 1 && (
          <img
            src={secondaryImage}
            alt={product.title}
            className="hidden sm:block absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
            onError={e=>{e.currentTarget.style.display="none"}}
          />
        )}

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start z-10">
          {hasDiscount && (
            <span className="bg-stone-900/90 backdrop-blur-sm text-gold-400 text-[9px] sm:text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full border border-gold-500/30">
              Save {discountPercent}%
            </span>
          )}
        </div>

        </Link>{/* Quick Add button (always accessible on mobile touch screens, smooth hover reveal on desktop) */}
        <button
          onClick={handleQuickAdd}
          className="absolute bottom-2.5 right-2.5 p-2.5 sm:p-3 bg-stone-900/90 hover:bg-gold-500 text-white hover:text-stone-950 rounded-full shadow-lg opacity-100 lg:opacity-90 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-300 z-10"
          title="Quick Add to Bag"
          aria-label="Quick Add to Bag"
        >
          <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>

      {/* Product Details */}
      <div className="py-3 sm:py-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[10px] sm:text-xs text-stone-500 mb-1 gap-1">
            <span className="uppercase tracking-wider font-medium text-stone-400 truncate">
              {product.type || 'Edition'}
            </span>
            <span className="text-stone-500 flex-shrink-0">Hairplug</span>
          </div>

          <Link to={`/product/${product.handle || product.id}`}>
            <h3 className="font-serif text-sm sm:text-base font-semibold text-stone-900 line-clamp-2 group-hover:text-gold-600 transition-colors leading-snug">
              {product.title}
            </h3>
          </Link>
        </div>

        <div className="mt-2.5 pt-2.5 border-t border-stone-100 flex flex-wrap items-baseline justify-between gap-1">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm sm:text-lg font-bold font-serif text-stone-950">
              {product.maxPrice > product.price && <small className="font-sans text-xs font-normal">From </small>}{formatPrice(product.price)}
            </span>
            {hasDiscount && (
              <span className="text-[10px] sm:text-xs text-stone-400 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}
