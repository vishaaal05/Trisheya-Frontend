import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { ImagePlus, Plus, Trash2, Upload, X } from 'lucide-react';
import {
  AdminProductPayload,
  createAdminProduct,
  updateAdminProduct,
  uploadAdminImage,
} from '../../api/admin';
import {
  AdminProduct,
  FitType,
  GenderCategory,
  ProductBadge,
  ProductCategory,
  SizeOption,
} from '../../types';

interface ProductFormModalProps {
  open: boolean;
  editingProduct: AdminProduct | null;
  onClose: () => void;
  onSaved: () => void;
}

const ALL_SIZES: SizeOption[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const STUDIO_IMAGE_PRESETS = [
  { label: 'Olive Oversized Tee', url: '/images/prod-olive-tee.jpg' },
  { label: 'Ivory Floral Tee', url: '/images/prod-ivory-floral.jpg' },
  { label: 'Classic Street Shirt', url: '/images/prod-street-shirt.jpg' },
  { label: 'Minimal Black Tee', url: '/images/prod-minimal-black.jpg' },
  { label: 'Zari Canvas Overshirt', url: '/images/prod-zari-jacket.jpg' },
  { label: 'Men Editorial Look', url: '/images/promo-men.jpg' },
  { label: 'Women Ivory Look', url: '/images/promo-women.jpg' },
  { label: 'Embroidery Close-Up', url: '/images/craft-embroidery.jpg' },
];

export function ProductFormModal({
  open,
  editingProduct,
  onClose,
  onSaved,
}: ProductFormModalProps) {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [craftStory, setCraftStory] = useState('');
  const [gender, setGender] = useState<GenderCategory>('men');
  const [category, setCategory] = useState<ProductCategory>('oversized-tees');
  const [fit, setFit] = useState<FitType>('Oversized');
  const [fabric, setFabric] = useState('100% Super Combed Cotton');
  const [gsm, setGsm] = useState(260);
  const [price, setPrice] = useState(1499);
  const [compareAtPrice, setCompareAtPrice] = useState<string>('1999');
  const [badge, setBadge] = useState<string>('NEW DROP');
  const [isFeatured, setIsFeatured] = useState(true);
  const [isNewArrival, setIsNewArrival] = useState(true);
  const [expressDelivery, setExpressDelivery] = useState(true);
  const [careText, setCareText] = useState(
    'Cold gentle hand wash inside out\nSteam press on reverse side'
  );
  const [tagsText, setTagsText] = useState('embroidery, oversized, handcrafted');

  const [colors, setColors] = useState<
    { name: string; hex: string; images: string[] }[]
  >([
    {
      name: 'Deep Forest',
      hex: '#17452F',
      images: ['/images/prod-zari-jacket.jpg', '/images/craft-embroidery.jpg'],
    },
  ]);

  const [sizeStock, setSizeStock] = useState<Record<SizeOption, { enabled: boolean; stock: number }>>({
    XS: { enabled: false, stock: 0 },
    S: { enabled: true, stock: 6 },
    M: { enabled: true, stock: 8 },
    L: { enabled: true, stock: 8 },
    XL: { enabled: true, stock: 5 },
    XXL: { enabled: false, stock: 0 },
  });

  const [uploadingIdx, setUploadingIdx] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    if (editingProduct) {
      setName(editingProduct.name);
      setSlug(editingProduct.slug);
      setSubtitle(editingProduct.subtitle);
      setDescription(editingProduct.description);
      setCraftStory(editingProduct.craftStory);
      setGender(editingProduct.gender);
      setCategory(editingProduct.category);
      setFit(editingProduct.fit);
      setFabric(editingProduct.fabric);
      setGsm(editingProduct.gsm);
      setPrice(editingProduct.price);
      setCompareAtPrice(
        editingProduct.compareAtPrice ? String(editingProduct.compareAtPrice) : ''
      );
      setBadge(editingProduct.badge || '');
      setIsFeatured(editingProduct.isFeatured);
      setIsNewArrival(editingProduct.isNewArrival);
      setExpressDelivery(editingProduct.expressDelivery);
      setCareText(editingProduct.careInstructions.join('\n'));
      setTagsText(editingProduct.tags.join(', '));
      setColors(
        editingProduct.colors.length > 0
          ? editingProduct.colors
          : [{ name: 'Warm Ivory', hex: '#F7F3EA', images: ['/images/prod-ivory-floral.jpg'] }]
      );

      const nextSizes: Record<SizeOption, { enabled: boolean; stock: number }> = {
        XS: { enabled: false, stock: 0 },
        S: { enabled: false, stock: 0 },
        M: { enabled: false, stock: 0 },
        L: { enabled: false, stock: 0 },
        XL: { enabled: false, stock: 0 },
        XXL: { enabled: false, stock: 0 },
      };
      for (const sz of ALL_SIZES) {
        const present = editingProduct.sizes.includes(sz);
        nextSizes[sz] = {
          enabled: present,
          stock: editingProduct.stockBySize[sz] ?? (present ? 5 : 0),
        };
      }
      setSizeStock(nextSizes);
    } else {
      setName('');
      setSlug('');
      setSubtitle('260 GSM Combed Cotton • Gold Hand Embroidery');
      setDescription('');
      setCraftStory('Hand-embroidered in small batches by our Jaipur artisan collective.');
      setGender('men');
      setCategory('oversized-tees');
      setFit('Oversized');
      setFabric('100% Super Combed Cotton');
      setGsm(260);
      setPrice(1499);
      setCompareAtPrice('1999');
      setBadge('NEW DROP');
      setIsFeatured(true);
      setIsNewArrival(true);
      setExpressDelivery(true);
      setCareText('Cold gentle hand wash inside out\nSteam press on reverse side');
      setTagsText('embroidery, oversized, small-batch');
      setColors([
        {
          name: 'Deep Forest',
          hex: '#17452F',
          images: ['/images/prod-zari-jacket.jpg', '/images/craft-embroidery.jpg'],
        },
      ]);
      setSizeStock({
        XS: { enabled: false, stock: 0 },
        S: { enabled: true, stock: 6 },
        M: { enabled: true, stock: 8 },
        L: { enabled: true, stock: 8 },
        XL: { enabled: true, stock: 5 },
        XXL: { enabled: false, stock: 0 },
      });
    }
  }, [open, editingProduct]);

  if (!open) return null;

  const handleFileUpload = async (colorIdx: number, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingIdx(colorIdx);
    setError(null);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const uploadedUrl = await uploadAdminImage(file.name, dataUrl);
      setColors((prev) =>
        prev.map((c, idx) =>
          idx === colorIdx ? { ...c, images: [uploadedUrl, ...c.images] } : c
        )
      );
    } catch {
      setError('Image upload failed. Please use a PNG/JPEG/WebP under 5 MB.');
    } finally {
      setUploadingIdx(null);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const enabledVariants = ALL_SIZES.filter((sz) => sizeStock[sz].enabled).map((sz) => ({
      size: sz,
      stock: Math.max(0, Number(sizeStock[sz].stock) || 0),
    }));

    if (enabledVariants.length === 0) {
      setError('Select at least one available size.');
      return;
    }

    const cleanedColors = colors
      .map((c) => ({
        name: c.name.trim(),
        hex: c.hex.trim(),
        images: c.images.map((i) => i.trim()).filter(Boolean),
      }))
      .filter((c) => c.name && c.images.length > 0);

    if (cleanedColors.length === 0) {
      setError('Add at least one color variant with an image.');
      return;
    }

    const payload: AdminProductPayload = {
      name: name.trim(),
      ...(slug.trim() ? { slug: slug.trim() } : {}),
      subtitle: subtitle.trim(),
      description: description.trim(),
      craftStory: craftStory.trim(),
      gender,
      category,
      fit,
      fabric: fabric.trim(),
      gsm: Number(gsm),
      price: Number(price),
      compareAtPrice: compareAtPrice.trim() ? Number(compareAtPrice) : null,
      badge: (badge || null) as ProductBadge | null,
      isFeatured,
      isNewArrival,
      expressDelivery,
      careInstructions: careText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean),
      tags: tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      colors: cleanedColors,
      variants: enabledVariants,
    };

    setSaving(true);
    try {
      if (editingProduct) {
        await updateAdminProduct(editingProduct.id, payload);
      } else {
        await createAdminProduct(payload);
      }
      onSaved();
      onClose();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Could not save product. Check all required fields.';
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col border border-[#B39458] bg-[#F7F3EA] text-[#17452F] shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#B39458]/35 bg-[#17452F] px-6 py-4 text-[#F7F3EA]">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
              Trisheya Catalog Studio
            </p>
            <h2 className="font-editorial text-2xl font-medium">
              {editingProduct ? `Edit: ${editingProduct.name}` : 'Add New Atelier Product'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 text-[#F7F3EA]/80 hover:text-[#B39458]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="flex-1 space-y-6 overflow-y-auto p-6">
          {/* Core Identity */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                Product Name *
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Emerald Zari Oversized Tee"
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] px-3.5 py-2.5 text-xs focus:border-[#17452F] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                URL Slug (auto if blank)
              </label>
              <input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="emerald-zari-oversized-tee"
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] px-3.5 py-2.5 text-xs focus:border-[#17452F] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                Subtitle *
              </label>
              <input
                required
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="260 GSM Combed Cotton • Antique Gold Crest"
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] px-3.5 py-2.5 text-xs focus:border-[#17452F] focus:outline-none"
              />
            </div>
          </div>

          {/* Classification & Pricing */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                Collection
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as GenderCategory)}
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] px-3 py-2.5 text-xs"
              >
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="unisex">Unisex</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                Silhouette
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] px-3 py-2.5 text-xs"
              >
                <option value="oversized-tees">Oversized Tees</option>
                <option value="embroidered-shirts">Embroidered Shirts</option>
                <option value="co-ords">Co-ord Sets</option>
                <option value="layers">Overshirts & Hoodies</option>
                <option value="bottoms">Tailored Bottoms</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                Fit
              </label>
              <select
                value={fit}
                onChange={(e) => setFit(e.target.value as FitType)}
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] px-3 py-2.5 text-xs"
              >
                <option value="Oversized">Oversized</option>
                <option value="Relaxed">Relaxed</option>
                <option value="Boxy">Boxy</option>
                <option value="Tailored">Tailored</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                Badge
              </label>
              <select
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] px-3 py-2.5 text-xs"
              >
                <option value="">None</option>
                <option value="NEW DROP">NEW DROP</option>
                <option value="BESTSELLER">BESTSELLER</option>
                <option value="LIMITED BATCH">LIMITED BATCH</option>
                <option value="ATELIER">ATELIER</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                Selling Price (₹) *
              </label>
              <input
                type="number"
                required
                min={100}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] px-3 py-2.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                MRP Strike Price (₹)
              </label>
              <input
                type="number"
                min={100}
                value={compareAtPrice}
                onChange={(e) => setCompareAtPrice(e.target.value)}
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] px-3 py-2.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                Fabric Weight (GSM)
              </label>
              <input
                type="number"
                required
                min={80}
                max={800}
                value={gsm}
                onChange={(e) => setGsm(Number(e.target.value))}
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] px-3 py-2.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                Fabric Spec *
              </label>
              <input
                required
                value={fabric}
                onChange={(e) => setFabric(e.target.value)}
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] px-3 py-2.5 text-xs"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap gap-6 border-y border-[#17452F]/12 py-3 text-xs font-medium">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="h-4 w-4 accent-[#17452F]"
              />
              Featured on Homepage
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={isNewArrival}
                onChange={(e) => setIsNewArrival(e.target.checked)}
                className="h-4 w-4 accent-[#17452F]"
              />
              New Arrival Drop
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={expressDelivery}
                onChange={(e) => setExpressDelivery(e.target.checked)}
                className="h-4 w-4 accent-[#17452F]"
              />
              Express Dispatch Eligible
            </label>
          </div>

          {/* Storytelling */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                Description *
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe silhouette, drape, and embroidery details..."
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] p-3 text-xs focus:border-[#17452F] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                Artisan Craft Story *
              </label>
              <textarea
                required
                rows={3}
                value={craftStory}
                onChange={(e) => setCraftStory(e.target.value)}
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] p-3 text-xs focus:border-[#17452F] focus:outline-none"
              />
            </div>
          </div>

          {/* Size & Stock Matrix */}
          <div className="border border-[#17452F]/15 bg-[#F2ECE0] p-4">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B39458]">
              Size & Inventory Matrix
            </p>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {ALL_SIZES.map((sz) => (
                <div
                  key={sz}
                  className={`border p-2.5 ${
                    sizeStock[sz].enabled
                      ? 'border-[#17452F] bg-[#F7F3EA]'
                      : 'border-[#17452F]/15 opacity-60'
                  }`}
                >
                  <label className="flex cursor-pointer items-center justify-between text-xs font-bold">
                    <span>{sz}</span>
                    <input
                      type="checkbox"
                      checked={sizeStock[sz].enabled}
                      onChange={(e) =>
                        setSizeStock((prev) => ({
                          ...prev,
                          [sz]: {
                            enabled: e.target.checked,
                            stock: e.target.checked ? Math.max(1, prev[sz].stock || 5) : 0,
                          },
                        }))
                      }
                      className="accent-[#17452F]"
                    />
                  </label>
                  <input
                    type="number"
                    min={0}
                    disabled={!sizeStock[sz].enabled}
                    value={sizeStock[sz].stock}
                    onChange={(e) =>
                      setSizeStock((prev) => ({
                        ...prev,
                        [sz]: { ...prev[sz], stock: Number(e.target.value) },
                      }))
                    }
                    className="mt-2 w-full border border-[#17452F]/20 bg-white px-2 py-1 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Color Variants & Image Upload */}
          <div className="space-y-3 border border-[#17452F]/15 bg-[#F2ECE0] p-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B39458]">
                Color Variants & Imagery
              </p>
              <button
                type="button"
                onClick={() =>
                  setColors((prev) => [
                    ...prev,
                    {
                      name: 'Warm Ivory',
                      hex: '#F7F3EA',
                      images: ['/images/prod-ivory-floral.jpg'],
                    },
                  ])
                }
                className="inline-flex items-center gap-1 border border-[#17452F] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
              >
                <Plus className="h-3 w-3" /> Add Color
              </button>
            </div>

            {colors.map((color, idx) => (
              <div
                key={idx}
                className="space-y-3 border border-[#17452F]/15 bg-[#F7F3EA] p-3.5"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    required
                    value={color.name}
                    onChange={(e) =>
                      setColors((prev) =>
                        prev.map((c, i) => (i === idx ? { ...c, name: e.target.value } : c))
                      )
                    }
                    placeholder="Color Name"
                    className="flex-1 border border-[#17452F]/20 px-3 py-2 text-xs"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={color.hex}
                      onChange={(e) =>
                        setColors((prev) =>
                          prev.map((c, i) => (i === idx ? { ...c, hex: e.target.value } : c))
                        )
                      }
                      className="h-8 w-9 cursor-pointer border border-[#17452F]/25"
                    />
                    <input
                      value={color.hex}
                      onChange={(e) =>
                        setColors((prev) =>
                          prev.map((c, i) => (i === idx ? { ...c, hex: e.target.value } : c))
                        )
                      }
                      className="w-24 border border-[#17452F]/20 px-2 py-2 font-mono text-xs"
                    />
                  </div>
                  {colors.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setColors((prev) => prev.filter((_, i) => i !== idx))}
                      className="p-1.5 text-red-700 hover:bg-red-50"
                      aria-label="Remove color"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Image Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 bg-[#17452F] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#F7F3EA]">
                    <Upload className="h-3.5 w-3.5 text-[#B39458]" />
                    <span>{uploadingIdx === idx ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={(e) => handleFileUpload(idx, e)}
                      className="hidden"
                    />
                  </label>

                  <select
                    value=""
                    onChange={(e) => {
                      if (!e.target.value) return;
                      setColors((prev) =>
                        prev.map((c, i) =>
                          i === idx ? { ...c, images: [e.target.value, ...c.images] } : c
                        )
                      );
                    }}
                    className="border border-[#17452F]/25 bg-white px-2.5 py-1.5 text-[11px]"
                  >
                    <option value="">+ Pick Studio Preset Image</option>
                    {STUDIO_IMAGE_PRESETS.map((preset) => (
                      <option key={preset.url} value={preset.url}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#17452F]/70">
                    <ImagePlus className="h-3 w-3 text-[#B39458]" /> Image URLs (one per line)
                  </label>
                  <textarea
                    rows={2}
                    value={color.images.join('\n')}
                    onChange={(e) =>
                      setColors((prev) =>
                        prev.map((c, i) =>
                          i === idx
                            ? { ...c, images: e.target.value.split('\n') }
                            : c
                        )
                      )
                    }
                    className="w-full border border-[#17452F]/20 bg-white p-2 font-mono text-[11px]"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Care & Tags */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                Care Instructions (one per line)
              </label>
              <textarea
                rows={2}
                value={careText}
                onChange={(e) => setCareText(e.target.value)}
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] p-2.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
                Search Tags (comma separated)
              </label>
              <textarea
                rows={2}
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                className="w-full border border-[#17452F]/25 bg-[#F2ECE0] p-2.5 text-xs"
              />
            </div>
          </div>

          {error && (
            <p className="border border-red-300 bg-red-50 p-3 text-xs text-red-800">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-[#17452F]/15 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="border border-[#17452F]/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-[#17452F] px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F7F3EA] hover:bg-[#103222] disabled:opacity-60"
            >
              {saving
                ? 'Saving...'
                : editingProduct
                ? 'Update Product'
                : 'Publish Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
