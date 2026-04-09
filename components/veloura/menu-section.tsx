"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { type MenuItem, menuCategories } from "@/lib/site-data";

type SelectedProduct = {
  item: MenuItem;
  category: string;
};

type AddOn = {
  id: string;
  label: string;
  price: number;
};

type CartLine = {
  id: string;
  name: string;
  category: string;
  image: string;
  quantity: number;
  unitPrice: number;
  addOns: AddOn[];
};

const addOnCatalog: Record<string, AddOn[]> = {
  Espresso: [
    { id: "extra-shot", label: "Extra espresso shot", price: 1.2 },
    { id: "alt-milk", label: "Oat or almond milk", price: 0.6 },
    { id: "vanilla", label: "Madagascar vanilla", price: 0.8 },
  ],
  "Signature Drinks": [
    { id: "cold-foam", label: "Velvet cold foam", price: 1.0 },
    { id: "caramel", label: "Salted caramel drizzle", price: 0.7 },
    { id: "protein", label: "Protein milk blend", price: 1.5 },
  ],
  Pastries: [
    { id: "berry-jam", label: "House berry jam", price: 0.9 },
    { id: "double-butter", label: "Double butter glaze", price: 0.6 },
    { id: "ice-cream", label: "Vanilla gelato scoop", price: 1.8 },
  ],
};

const euroFormatter = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
});

function parsePrice(value: string) {
  const match = value.match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : 0;
}

export function MenuSection() {
  const [activeCategoryTitle, setActiveCategoryTitle] = useState(menuCategories[0]?.title ?? "");
  const [selectedProduct, setSelectedProduct] = useState<SelectedProduct | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [cartItems, setCartItems] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const activeCategory = useMemo(() => {
    return (
      menuCategories.find((category) => category.title === activeCategoryTitle) ??
      menuCategories[0]
    );
  }, [activeCategoryTitle]);

  const featuredItem = activeCategory?.items[0];

  const closeModal = () => {
    setSelectedProduct(null);
    setSelectedAddOns([]);
    setQuantity(1);
  };

  const openModal = (item: MenuItem, category: string) => {
    setSelectedProduct({ item, category });
    setSelectedAddOns([]);
    setQuantity(1);
  };

  useEffect(() => {
    if (!selectedProduct && !cartOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }

      if (selectedProduct) {
        setSelectedProduct(null);
        setSelectedAddOns([]);
        setQuantity(1);
        return;
      }

      if (cartOpen) {
        setCartOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedProduct, cartOpen]);

  const activeAddOns = selectedProduct ? addOnCatalog[selectedProduct.category] ?? [] : [];
  const basePrice = selectedProduct ? parsePrice(selectedProduct.item.price) : 0;
  const addOnTotal = activeAddOns
    .filter((addOn) => selectedAddOns.includes(addOn.id))
    .reduce((sum, addOn) => sum + addOn.price, 0);
  const modalTotal = (basePrice + addOnTotal) * quantity;

  const cartCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  }, [cartItems]);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const addToCart = () => {
    if (!selectedProduct) {
      return;
    }

    const chosenAddOns = activeAddOns.filter((addOn) => selectedAddOns.includes(addOn.id));
    const optionsKey = chosenAddOns
      .map((addOn) => addOn.id)
      .sort()
      .join("-");
    const lineId = `${selectedProduct.category}__${selectedProduct.item.name}__${optionsKey || "base"}`;
    const unitPrice = basePrice + chosenAddOns.reduce((sum, addOn) => sum + addOn.price, 0);

    setCartItems((current) => {
      const existingIndex = current.findIndex((line) => line.id === lineId);

      if (existingIndex >= 0) {
        const next = [...current];
        const existing = next[existingIndex];
        if (!existing) {
          return current;
        }

        next[existingIndex] = {
          ...existing,
          quantity: existing.quantity + quantity,
        };
        return next;
      }

      return [
        ...current,
        {
          id: lineId,
          name: selectedProduct.item.name,
          category: selectedProduct.category,
          image: selectedProduct.item.image,
          quantity,
          unitPrice,
          addOns: chosenAddOns,
        },
      ];
    });

    closeModal();
    setCartOpen(true);
  };

  const updateCartItemQuantity = (lineId: string, delta: number) => {
    setCartItems((current) =>
      current
        .map((line) =>
          line.id === lineId
            ? {
                ...line,
                quantity: line.quantity + delta,
              }
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  };

  const removeCartItem = (lineId: string) => {
    setCartItems((current) => current.filter((line) => line.id !== lineId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <section id="menu" className="section-shell section-gap">
      <Reveal>
        <SectionHeading
          eyebrow="Product Menu"
          title="A menu designed for cravings, not just browsing."
          description="Switch categories, explore flavor notes, and discover pairings crafted by Veloura baristas."
        />
      </Reveal>

      <Reveal delay={0.05} className="mt-7">
        <div className="no-scrollbar -mx-2 flex gap-2 overflow-x-auto px-2 pb-1">
          {menuCategories.map((category) => {
            const isActive = category.title === activeCategory?.title;

            return (
              <button
                key={category.title}
                type="button"
                onClick={() => setActiveCategoryTitle(category.title)}
                className={`rounded-2xl border px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "border-[color:var(--accent)]/70 bg-[color:var(--accent)]/15 text-[color:var(--text-strong)]"
                    : "border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-soft)] hover:border-[color:var(--accent)]/50"
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        {activeCategory && featuredItem ? (
          <motion.div
            key={activeCategory.title}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]"
          >
            <article className="glass-card overflow-hidden rounded-3xl p-3 sm:p-4">
              <div className="relative h-[280px] overflow-hidden rounded-2xl sm:h-[340px]">
                <Image
                  src={featuredItem.image}
                  alt={featuredItem.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/25 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-white/90">
                    <Sparkles className="h-3 w-3 text-[color:var(--accent)]" /> Featured in {activeCategory.title}
                  </p>
                  <h3 className="mt-2 font-display text-3xl text-white sm:text-4xl">{featuredItem.name}</h3>
                </div>
              </div>

              <div className="px-2 pb-2 pt-4 sm:px-3">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm uppercase tracking-[0.2em] text-[color:var(--text-soft)]">Barista Pick</p>
                  <p className="text-base font-semibold text-[color:var(--accent)]">{featuredItem.price}</p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--text-soft)] sm:text-base">
                  {featuredItem.description}
                </p>

                {featuredItem.notes?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {featuredItem.notes.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-1 text-xs text-[color:var(--text-soft)]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  {featuredItem.pairing ? (
                    <p className="text-sm text-[color:var(--text-soft)]">
                      Pairing: <span className="text-[color:var(--text-strong)]">{featuredItem.pairing}</span>
                    </p>
                  ) : (
                    <span className="text-sm text-[color:var(--text-soft)]">Seasonal recommendation</span>
                  )}

                  <button
                    type="button"
                    onClick={() => openModal(featuredItem, activeCategory.title)}
                    className="inline-flex items-center gap-1 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-2 text-xs font-medium text-[color:var(--text-strong)] transition hover:border-[color:var(--accent)]/70 hover:text-[color:var(--accent)]"
                  >
                    Customize <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>

            <div className="grid gap-4 sm:grid-cols-2">
              {activeCategory.items.map((item, index) => (
                <motion.article
                  key={item.name}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -6 }}
                  className="glass-card group rounded-2xl p-3"
                >
                  <div className="relative h-36 overflow-hidden rounded-xl">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-3">
                    <h4 className="text-base font-semibold text-[color:var(--text-strong)]">{item.name}</h4>
                    <p className="shrink-0 text-sm font-semibold text-[color:var(--accent)]">{item.price}</p>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-soft)]">{item.description}</p>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    {item.badge ? (
                      <span className="rounded-full border border-[color:var(--accent)]/45 bg-[color:var(--accent)]/12 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[color:var(--text-strong)]">
                        {item.badge}
                      </span>
                    ) : (
                      <span className="text-xs text-[color:var(--text-soft)]">Veloura selection</span>
                    )}
                    <button
                      type="button"
                      onClick={() => openModal(item, activeCategory.title)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[color:var(--text-strong)] transition hover:text-[color:var(--accent)]"
                    >
                      Details <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setCartOpen(true)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="fixed bottom-5 right-5 z-[75] inline-flex items-center gap-2 rounded-2xl border border-[color:var(--border)] bg-[color:var(--primary)] px-4 py-3 text-[color:var(--secondary)] shadow-[var(--deep-shadow)]"
      >
        <ShoppingBag className="h-4 w-4" />
        <span className="text-sm font-medium">Cart</span>
        <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-[color:var(--accent)] px-2 py-0.5 text-xs font-semibold text-[color:var(--primary)]">
          {cartCount}
        </span>
        {cartCount > 0 ? (
          <span className="text-xs text-[color:var(--secondary)]/85">{euroFormatter.format(cartTotal)}</span>
        ) : null}
      </motion.button>

      <AnimatePresence>
        {selectedProduct ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] p-4"
          >
            <button
              type="button"
              aria-label="Close product details"
              onClick={closeModal}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />

            <motion.article
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card relative z-10 mx-auto flex h-full max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
            >
              <div className="flex items-center justify-between border-b border-[color:var(--border)] px-4 py-3 sm:px-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--accent)]">
                    {selectedProduct.category}
                  </p>
                  <h3 className="mt-1 font-display text-2xl text-[color:var(--text-strong)] sm:text-3xl">
                    {selectedProduct.item.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-strong)] transition hover:border-[color:var(--accent)]/65"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="no-scrollbar grid gap-5 overflow-y-auto p-4 sm:grid-cols-[1.05fr_0.95fr] sm:p-6">
                <div>
                  <div className="relative h-56 overflow-hidden rounded-2xl border border-[color:var(--border)] sm:h-[320px]">
                    <Image
                      src={selectedProduct.item.image}
                      alt={selectedProduct.item.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[color:var(--text-soft)] sm:text-base">
                    {selectedProduct.item.description}
                  </p>

                  {selectedProduct.item.notes?.length ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {selectedProduct.item.notes.map((note) => (
                        <span
                          key={note}
                          className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-1 text-xs text-[color:var(--text-soft)]"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  {selectedProduct.item.pairing ? (
                    <p className="mt-4 text-sm text-[color:var(--text-soft)]">
                      Pairing: <span className="text-[color:var(--text-strong)]">{selectedProduct.item.pairing}</span>
                    </p>
                  ) : null}
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--accent)]">Customize</p>

                  <div className="mt-3 space-y-2">
                    {activeAddOns.map((addOn) => {
                      const checked = selectedAddOns.includes(addOn.id);

                      return (
                        <button
                          key={addOn.id}
                          type="button"
                          onClick={() => toggleAddOn(addOn.id)}
                          className={`flex w-full items-center justify-between rounded-2xl border px-3 py-2 text-left transition ${
                            checked
                              ? "border-[color:var(--accent)]/70 bg-[color:var(--accent)]/12"
                              : "border-[color:var(--border)] bg-[color:var(--surface)] hover:border-[color:var(--accent)]/55"
                          }`}
                        >
                          <span className="inline-flex items-center gap-2 text-sm text-[color:var(--text-strong)]">
                            <span
                              className={`inline-flex h-4 w-4 items-center justify-center rounded-full border ${
                                checked
                                  ? "border-[color:var(--accent)] bg-[color:var(--accent)] text-white"
                                  : "border-[color:var(--border)]"
                              }`}
                            >
                              {checked ? <Check className="h-3 w-3" /> : null}
                            </span>
                            {addOn.label}
                          </span>
                          <span className="text-sm font-medium text-[color:var(--accent)]">
                            + {euroFormatter.format(addOn.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-[color:var(--text-soft)]">Quantity</p>
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[color:var(--border)] text-[color:var(--text-strong)] transition hover:border-[color:var(--accent)]/60"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-medium text-[color:var(--text-strong)]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity((current) => current + 1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[color:var(--border)] text-[color:var(--text-strong)] transition hover:border-[color:var(--accent)]/60"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm text-[color:var(--text-soft)]">Total</p>
                      <p className="text-lg font-semibold text-[color:var(--text-strong)]">
                        {euroFormatter.format(modalTotal)}
                      </p>
                    </div>

                    <button type="button" onClick={addToCart} className="btn-primary mt-4 w-full justify-center">
                      Add to Cart
                    </button>
                    <p className="mt-2 text-center text-[11px] text-[color:var(--text-soft)]">
                      Demo interaction. Connect this to your ordering backend anytime.
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95]"
          >
            <button
              type="button"
              aria-label="Close cart"
              onClick={() => setCartOpen(false)}
              className="absolute inset-0 bg-black/45 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: 420 }}
              animate={{ x: 0 }}
              exit={{ x: 420 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card no-scrollbar absolute right-0 top-0 flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-[color:var(--border)] bg-[color:var(--surface)]/95 p-4 sm:p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--accent)]">Mini Cart</p>
                  <h3 className="mt-1 font-display text-3xl text-[color:var(--text-strong)]">Your Order</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-strong)] transition hover:border-[color:var(--accent)]/65"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {cartItems.length === 0 ? (
                <div className="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg)] p-5 text-center">
                  <p className="font-medium text-[color:var(--text-strong)]">Your cart is empty</p>
                  <p className="mt-2 text-sm text-[color:var(--text-soft)]">
                    Open any product and tap Add to Cart.
                  </p>
                </div>
              ) : (
                <>
                  <ul className="mt-5 space-y-3">
                    {cartItems.map((line) => (
                      <li
                        key={line.id}
                        className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg)] p-3"
                      >
                        <div className="flex gap-3">
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                            <Image
                              src={line.image}
                              alt={line.name}
                              fill
                              className="object-cover"
                              sizes="56px"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-sm font-semibold text-[color:var(--text-strong)]">{line.name}</p>
                                <p className="text-xs text-[color:var(--text-soft)]">{line.category}</p>
                              </div>
                              <p className="text-sm font-semibold text-[color:var(--accent)]">
                                {euroFormatter.format(line.unitPrice * line.quantity)}
                              </p>
                            </div>

                            {line.addOns.length ? (
                              <p className="mt-1 text-xs text-[color:var(--text-soft)]">
                                + {line.addOns.map((addOn) => addOn.label).join(", ")}
                              </p>
                            ) : null}

                            <div className="mt-2 flex items-center justify-between">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => updateCartItemQuantity(line.id, -1)}
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[color:var(--border)] text-[color:var(--text-strong)] transition hover:border-[color:var(--accent)]/60"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="w-5 text-center text-sm text-[color:var(--text-strong)]">
                                  {line.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateCartItemQuantity(line.id, 1)}
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[color:var(--border)] text-[color:var(--text-strong)] transition hover:border-[color:var(--accent)]/60"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeCartItem(line.id)}
                                className="inline-flex items-center gap-1 text-xs text-[color:var(--text-soft)] transition hover:text-red-500"
                              >
                                <Trash2 className="h-3.5 w-3.5" /> Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg)] p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[color:var(--text-soft)]">Items</span>
                      <span className="text-[color:var(--text-strong)]">{cartCount}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-sm">
                      <span className="text-[color:var(--text-soft)]">Subtotal</span>
                      <span className="font-semibold text-[color:var(--text-strong)]">
                        {euroFormatter.format(cartTotal)}
                      </span>
                    </div>

                    <button type="button" className="btn-primary mt-4 w-full justify-center">
                      Continue to Checkout
                    </button>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="mt-2 w-full rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-2 text-sm text-[color:var(--text-soft)] transition hover:border-red-400 hover:text-red-500"
                    >
                      Clear Cart
                    </button>
                  </div>
                </>
              )}
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
