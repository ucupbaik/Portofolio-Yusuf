"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { GalleryItem } from "@/types/portfolio";
import { UI_ICONS } from "@/lib/icons";

interface ImageAutoSliderProps {
  items: GalleryItem[];
  onSelect?: (item: GalleryItem) => void;
}

export function ImageAutoSlider({ items, onSelect }: ImageAutoSliderProps) {
  if (!items || items.length === 0) return null;

  // Duplikasi item agar animasi infinite scroll berjalan mulus tanpa jeda
  const loopItems =
    items.length < 4
      ? [...items, ...items, ...items, ...items]
      : [...items, ...items];

  return (
    <div className="auto-slider-wrap">
      <div className="auto-slider-mask">
        <div className="auto-slider-track">
          {loopItems.map((tile, index) => (
            <div
              key={`${tile.id}-${index}`}
              className="auto-slider-item"
              role={tile.imageUrl ? "button" : undefined}
              tabIndex={tile.imageUrl ? 0 : undefined}
              onClick={() => tile.imageUrl && onSelect?.(tile)}
              onKeyDown={(e) => {
                if (
                  tile.imageUrl &&
                  (e.key === "Enter" || e.key === " ")
                ) {
                  e.preventDefault();
                  onSelect?.(tile);
                }
              }}
            >
              {tile.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={tile.imageUrl}
                  alt={tile.alt || tile.caption}
                  loading="lazy"
                />
              ) : (
                <div className="auto-slider-placeholder">
                  <FontAwesomeIcon icon={UI_ICONS.camera} />
                </div>
              )}
              <div className="tile-caption">{tile.caption}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

