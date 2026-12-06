import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { fetchProducts } from '../api/client';
import { ProductCard } from '../components/product/ProductCard';
import { useAuth } from '../context/AuthContext';
import { Product } from '../types';

export function WishlistPage() {
  const { user, guestWishlist } = useAuth();
  const wishlistIds = user ? user.wishlist : guestWishlist;
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchProducts({ limit: 48 })
      .then((res) => setAllProducts(res.products))
      .catch(() => setAllProducts([]));
  }, []);

  const savedProducts = allProducts.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-[75vh] bg-[#F7F3EA] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="border-b border-[#B39458]/35 pb-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
            Saved Curation
          </p>
          <h1 className="font-editorial mt-1 text-4xl font-medium text-[#17452F] sm:text-5xl">
            Your Wishlist ({savedProducts.length})
          </h1>
        </div>

        {savedProducts.length === 0 ? (
          <div className="mt-12 border border-[#B39458]/30 bg-[#F2ECE0] p-12 text-center">
            <Heart className="mx-auto h-9 w-9 text-[#B39458]" strokeWidth={1.4} />
            <h2 className="font-editorial mt-4 text-3xl text-[#17452F]">
              No saved pieces yet
            </h2>
            <p className="mt-2 text-xs text-[#17452F]/70">
              Tap the heart icon on any silhouette to save it for later.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-block bg-[#17452F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F7F3EA]"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:grid-cols-4">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
