"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { track } from "@vercel/analytics";
import type { DirectoryCategory, DirectoryListing } from "@/lib/directory";

type DirectoryBrowserProps = {
  listings: DirectoryListing[];
  initialQuery: string;
  initialCategory: string;
  categories: Array<DirectoryCategory & { description: string; keywords: string }>;
};

const ITEN_MAP_URL =
  "https://www.openstreetmap.org/export/embed.html?bbox=35.485%2C0.645%2C35.535%2C0.695&layer=mapnik&marker=0.67%2C35.51";

export default function DirectoryBrowser({
  listings,
  initialQuery,
  initialCategory,
  categories
}: DirectoryBrowserProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const filteredListings = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return listings.filter((listing) => {
      const categoryMatch =
        !selectedCategory || listing.categories.slug === selectedCategory;
      const searchable = [
        listing.name,
        listing.short_description,
        listing.description,
        listing.area ?? "",
        listing.address ?? "",
        listing.categories.name
      ].join(" ").toLocaleLowerCase();
      return categoryMatch && (!term || searchable.includes(term));
    });
  }, [listings, query, selectedCategory]);

  const activeCategory = categories.find((item) => item.slug === selectedCategory);

  return (
    <>
      <section className="directory-tools" aria-label="Directory filters">
        <div className="directory-tools-top">
          <div>
            <p className="eyebrow section-kicker">FIND WHAT YOU NEED</p>
            <h2>Explore by category</h2>
          </div>
          <button
            className="filter-reset"
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("");
              track("directory_filters_cleared");
            }}
            disabled={!query && !selectedCategory}
          >
            Clear filters
          </button>
        </div>
        <label className="directory-filter-search">
          <span className="sr-only">Search published places</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => { if (event.key === "Enter" && query.trim()) track("directory_search", { query: query.trim() }); }}
            placeholder="Search places, services or areas..."
          />
        </label>
        <div className="category-filter-list" aria-label="Filter by category">
          <button
            type="button"
            className={!selectedCategory ? "category-filter active" : "category-filter"}
            aria-pressed={!selectedCategory}
            onClick={() => { setSelectedCategory(""); track("directory_category_filter", { category: "all" }); }}
          >
            All categories
          </button>
          {categories.map((category) => (
            <button
              type="button"
              key={category.slug}
              className={selectedCategory === category.slug ? "category-filter active" : "category-filter"}
              aria-pressed={selectedCategory === category.slug}
              onClick={() => { setSelectedCategory(category.slug); track("directory_category_filter", { category: category.slug }); }}
            >
              {category.name}
            </button>
          ))}
        </div>
        {activeCategory ? (
          <p className="active-filter-description">{activeCategory.description}</p>
        ) : null}
      </section>

      <section className="directory-map-section" aria-labelledby="iten-map-heading">
        <div className="directory-map-copy">
          <p className="eyebrow section-kicker">GET YOUR BEARINGS</p>
          <h2 id="iten-map-heading">Find your way around <em>Iten.</em></h2>
          <p>
            Use the map to explore the town and orient yourself before heading out.
            Individual business pins will only be added when their locations have
            been checked.
          </p>
          <a
            className="underlined-link"
            href="https://www.openstreetmap.org/?mlat=0.67&mlon=35.51#map=14/0.67/35.51"
            target="_blank"
            rel="noreferrer"
            onClick={() => track("directory_map_open")}
          >
            Open larger map <span>↗</span>
          </a>
        </div>
        <div className="directory-map-frame">
          <iframe
            title="OpenStreetMap map centred on Iten, Kenya"
            src={ITEN_MAP_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <span className="map-attribution">
            Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>
          </span>
        </div>
      </section>

      <div className="directory-heading listing-results-heading">
        <div>
          <p className="eyebrow section-kicker">LOCAL PROFILES</p>
          <h2>
            {filteredListings.length
              ? filteredListings.length + (filteredListings.length === 1 ? " place to discover" : " places to discover")
              : "Verified places will appear here"}
          </h2>
        </div>
        <span className="directory-count">PUBLISHED PROFILES ONLY</span>
      </div>

      {filteredListings.length > 0 ? (
        <div className="listing-grid">
          {filteredListings.map((listing) => (
            <article className="listing-card" key={listing.id}>
              {listing.cover_image_url ? (
                <img src={listing.cover_image_url} alt="" loading="lazy" />
              ) : (
                <div className="listing-image-placeholder" aria-hidden="true">ITEN</div>
              )}
              <div className="listing-card-content">
                <div className="listing-card-meta">
                  <span>{listing.categories.name}</span>
                  {listing.is_verified ? <span className="verified-label">Information checked</span> : null}
                </div>
                <h3><Link href={"/explore/" + listing.slug} onClick={() => track("business_profile_open", { business: listing.slug })}>{listing.name}</Link></h3>
                <p>{listing.short_description}</p>
                {listing.area || listing.address ? (
                  <span className="listing-location">{listing.area ?? listing.address}</span>
                ) : null}
                <Link className="underlined-link" href={"/explore/" + listing.slug} onClick={() => track("business_profile_open", { business: listing.slug })}>
                  View details <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state listing-empty-state">
          <strong>
            {query || selectedCategory
              ? "No published profiles match these filters."
              : "We’re checking local business information."}
          </strong>
          <p>
            {query || selectedCategory
              ? "Try another search or clear the filters. Only reviewed and published profiles are shown."
              : "Only profiles that have been reviewed and published will appear here. We will not fill the directory with invented businesses, ratings or contact details."}
          </p>
          {query || selectedCategory ? (
            <button
              className="underlined-link filter-clear-link"
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("");
              }}
            >
              Clear filters <span>→</span>
            </button>
          ) : null}
        </div>
      )}
      <div className="directory-note">
        <span className="note-mark">i</span>
        <div>
          <strong>Accuracy comes before volume.</strong>
          <p>
            Business details are checked before publication. If something is out
            of date, it should be corrected rather than left online.
          </p>
        </div>
      </div>
    </>
  );
}
