import React, { useMemo, useState } from 'react';
import { Search, Pencil, Check, RotateCcw, X } from 'lucide-react';
import {
  MenuCategory,
  MenuItem,
  MENU_CATEGORIES,
} from '../data/restaurant';
import { FoodImage, PureVegMark } from '../components/PureVegMark';

interface MenuPageProps {
  menuItems: MenuItem[];
  initialCategory?: string;
  onUpdatePrice: (id: string, newPrice: number) => void;
  onResetPrices: () => void;
}

type FilterTab = 'All' | MenuCategory;

export function MenuPage({
  menuItems,
  initialCategory,
  onUpdatePrice,
  onResetPrices,
}: MenuPageProps) {
  const validInitial =
    initialCategory && MENU_CATEGORIES.includes(initialCategory as MenuCategory)
      ? (initialCategory as FilterTab)
      : 'All';

  const [activeTab, setActiveTab] = useState<FilterTab>(validInitial);
  const [searchQuery, setSearchQuery] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftPrice, setDraftPrice] = useState('');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const tabs: FilterTab[] = ['All', ...MENU_CATEGORIES];

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCat = activeTab === 'All' || item.category === activeTab;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [menuItems, activeTab, searchQuery]);

  const startEdit = (item: MenuItem) => {
    setEditingId(item.id);
    setDraftPrice(String(item.price));
  };

  const commitEdit = (item: MenuItem) => {
    const parsed = parseInt(draftPrice, 10);
    if (!Number.isNaN(parsed) && parsed > 0 && parsed <= 9999) {
      onUpdatePrice(item.id, parsed);
      setSavedNotice(`Updated ${item.name} to ₹${parsed}`);
      window.setTimeout(() => setSavedNotice(null), 2600);
    }
    setEditingId(null);
    setDraftPrice('');
  };

  const handleReset = () => {
    onResetPrices();
    setEditingId(null);
    setSavedNotice('All menu prices reset to defaults.');
    window.setTimeout(() => setSavedNotice(null), 2600);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Page Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#8F6008] dark:text-[#E8AF38]">
            100% Pure Vegetarian Kitchen
          </p>
          <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-[#1D231E] sm:text-5xl dark:text-[#F4EFE6]">
            Our Menu
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#545E55] dark:text-[#B2BBB3]">
            Freshly ground Udupi breakfasts, midday banana-leaf thalis, North Indian vegetarian
            mains, evening chats, and brass-decocted filter coffee. Prices are listed in ₹ and
            can be edited right in place for quick updates.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setEditMode((prev) => !prev);
              setEditingId(null);
            }}
            aria-pressed={editMode}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              editMode
                ? 'border-[#1E5631] bg-[#1E5631] text-[#FAF6EE] dark:border-[#E8AF38] dark:bg-[#E8AF38] dark:text-[#121613]'
                : 'border-[#D4CAB2] bg-[#FAF6EE] text-[#1D231E] hover:border-[#1E5631] dark:border-[#3A433C] dark:bg-[#1A201B] dark:text-[#F4EFE6] dark:hover:border-[#E8AF38]'
            }`}
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            {editMode ? 'Done Editing Prices' : 'Edit Prices (₹)'}
          </button>

          {editMode && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#D4CAB2] bg-transparent px-4 py-2 text-xs font-semibold text-[#545E55] hover:border-[#1D231E] hover:text-[#1D231E] dark:border-[#3A433C] dark:text-[#B2BBB3] dark:hover:border-[#F4EFE6] dark:hover:text-[#F4EFE6] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Defaults
            </button>
          )}
        </div>
      </div>

      {/* Live Save Notice */}
      {savedNotice && (
        <div
          role="status"
          className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#1E5631]/30 bg-[#E6EFE8] px-4 py-2 text-xs font-medium text-[#1E5631] dark:border-[#4BA868]/35 dark:bg-[#1B2B20] dark:text-[#A4DFB5]"
        >
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{savedNotice} (saved locally in browser)</span>
        </div>
      )}

      {/* Search & Category Filter Controls */}
      <div className="mt-8 space-y-4">
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#545E55] dark:text-[#B2BBB3]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dosas, thali, paneer, coffee..."
            aria-label="Search menu items"
            className="min-h-[44px] w-full rounded-lg border border-[#D4CAB2] bg-white py-2.5 pr-4 pl-10 text-sm text-[#1D231E] placeholder:text-[#7A8279] focus:border-[#1E5631] focus:outline-none dark:border-[#3A433C] dark:bg-[#1A201B] dark:text-[#F4EFE6] dark:placeholder:text-[#7F8A81] dark:focus:border-[#E8AF38]"
          />
        </div>

        <div
          role="tablist"
          aria-label="Menu Categories"
          className="flex flex-wrap gap-2 rounded-xl bg-[#F2ECE0] p-1.5 dark:bg-[#1A201B]"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#1E5631] text-[#FAF6EE] shadow-sm dark:bg-[#E8AF38] dark:text-[#121613]'
                    : 'text-[#4B554C] hover:bg-[#E7DFCD] hover:text-[#1D231E] dark:text-[#B2BBB3] dark:hover:bg-[#252E27] dark:hover:text-[#F4EFE6]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs text-[#545E55] dark:text-[#B2BBB3]">
        <p className="tabular-nums">
          Showing {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
          {activeTab !== 'All' ? ` in ${activeTab}` : ''}
        </p>
        {editMode && (
          <p className="text-[#8F6008] dark:text-[#E8AF38]">
            Click any price below to update it in ₹
          </p>
        )}
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#E2D9C5] bg-white px-6 py-14 text-center dark:border-[#2C352D] dark:bg-[#1A201B]">
          <p className="font-display text-xl font-medium text-[#1D231E] dark:text-[#F4EFE6]">
            No dishes matched “{searchQuery}”
          </p>
          <p className="mt-2 text-sm text-[#545E55] dark:text-[#B2BBB3]">
            Try clearing your search term or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveTab('All');
            }}
            className="mt-5 inline-flex min-h-[42px] items-center rounded-lg bg-[#1E5631] px-5 py-2.5 text-sm font-semibold text-[#FAF6EE] hover:bg-[#164225] dark:bg-[#2E7D47] cursor-pointer"
          >
            Show All Dishes
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const isEditing = editingId === item.id;
            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E2D9C5] bg-white dark:border-[#2C352D] dark:bg-[#1A201B]"
              >
                {item.image && (
                  <FoodImage
                    src={item.image}
                    alt={item.name}
                    title={item.name}
                    subtitle={item.category}
                    aspectClass="aspect-[4/3]"
                  />
                )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#545E55] dark:text-[#B2BBB3]">
                    <div className="flex items-center gap-2">
                      <PureVegMark size={13} />
                      <span>{item.category}</span>
                    </div>
                    {item.specialty && (
                      <span className="font-medium text-[#8F6008] dark:text-[#E8AF38]">
                        {item.specialty}
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-start justify-between gap-3">
                    <h2 className="font-display text-lg font-semibold leading-snug text-[#1D231E] dark:text-[#F4EFE6]">
                      {item.name}
                    </h2>

                    {isEditing ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          commitEdit(item);
                        }}
                        className="flex items-center gap-1 shrink-0"
                      >
                        <span className="text-sm font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
                          ₹
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={9999}
                          value={draftPrice}
                          onChange={(e) => setDraftPrice(e.target.value)}
                          autoFocus
                          aria-label={`Price in rupees for ${item.name}`}
                          className="w-16 rounded-md border border-[#1E5631] bg-[#FAF6EE] px-1.5 py-1 text-right text-sm font-semibold tabular-nums text-[#1D231E] focus:outline-none dark:border-[#E8AF38] dark:bg-[#121613] dark:text-[#F4EFE6]"
                        />
                        <button
                          type="submit"
                          aria-label={`Save price for ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#1E5631] text-[#FAF6EE] dark:bg-[#E8AF38] dark:text-[#121613] cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          aria-label="Cancel price edit"
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#D4CAB2] text-[#545E55] dark:border-[#3A433C] dark:text-[#B2BBB3] cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        title="Click to edit price in ₹"
                        aria-label={`Edit price of ${item.name}, currently ₹${item.price}`}
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-base font-semibold tabular-nums shrink-0 cursor-pointer ${
                          editMode
                            ? 'border border-dashed border-[#1E5631] bg-[#F2ECE0] text-[#1E5631] hover:bg-[#E6DEC9] dark:border-[#E8AF38] dark:bg-[#222B23] dark:text-[#E8AF38]'
                            : 'text-[#1E5631] hover:bg-[#F2ECE0] dark:text-[#E8AF38] dark:hover:bg-[#252E27]'
                        }`}
                      >
                        <span>₹{item.price}</span>
                        {editMode && <Pencil className="h-3 w-3" aria-hidden="true" />}
                      </button>
                    )}
                  </div>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#545E55] dark:text-[#B2BBB3]">
                    {item.description}
                  </p>

                  <p className="mt-4 border-t border-[#E2D9C5]/70 pt-3 text-xs text-[#545E55] dark:border-[#2C352D] dark:text-[#B2BBB3]">
                    {item.servingNote} · Pure Vegetarian
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
