import React, { useState } from 'react';
import { Expand, Info, Landmark, X } from 'lucide-react';
import { getImageAsset } from '../data/imageRegistry';
import { HistoricalMapSvg } from './HistoricalMapSvg';

interface HistoricalMediaProps {
  imageId: string;
  aspectClass?: string;
  showCaption?: boolean;
  showMetadataToggle?: boolean;
  allowZoom?: boolean;
  compactMap?: boolean;
  priority?: boolean;
  className?: string;
}

export function HistoricalMedia({
  imageId,
  aspectClass = 'aspect-[16/10]',
  showCaption = true,
  showMetadataToggle = true,
  allowZoom = true,
  compactMap = false,
  priority = false,
  className = '',
}: HistoricalMediaProps) {
  const asset = getImageAsset(imageId);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const [showMeta, setShowMeta] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const isMap = asset.kind === 'interactive_map' && asset.mapId;

  return (
    <figure className={`group relative overflow-hidden rounded-xl border border-[#806744]/35 bg-[#171C29] ${className}`}>
      <div className={`relative w-full overflow-hidden bg-[#0e1522] ${isMap ? '' : aspectClass}`}>
        {isMap && asset.mapId ? (
          <HistoricalMapSvg mapId={asset.mapId} compact={compactMap} />
        ) : !errored && asset.url ? (
          <>
            {!loaded && (
              <div className="absolute inset-0 bg-gradient-to-br from-[#171C29] via-[#1d2536] to-[#101827] animate-pulse" />
            )}
            <img
              src={asset.url}
              alt={asset.alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setLoaded(true)}
              onError={() => setErrored(true)}
              className={`w-full h-full object-cover transition-all duration-300 ${
                asset.cropBottom ? 'backdrop-crop-taskbar' : ''
              } ${loaded ? 'opacity-100' : 'opacity-0'}`}
            />
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#171C29] to-[#101827]">
            <Landmark className="w-8 h-8 text-[#C6A15B] mb-2" />
            <p className="font-museum text-base text-[#F4F0E7]">{asset.title}</p>
            <p className="text-xs text-[#F4F0E7]/65 mt-1">{asset.era}</p>
          </div>
        )}

        {/* Action controls in top-right corner */}
        {!isMap && (showMetadataToggle || allowZoom) && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            {showMetadataToggle && (
              <button
                type="button"
                onClick={() => setShowMeta((v) => !v)}
                aria-label="Xem thông tin tư liệu hình ảnh"
                className="p-2 rounded-lg bg-[#101827]/85 hover:bg-[#101827] text-[#F4F0E7] border border-[#806744]/50 transition-colors cursor-pointer"
                title="Nguồn & Hồ sơ hình ảnh"
              >
                <Info className="w-4 h-4 text-[#C6A15B]" />
              </button>
            )}
            {allowZoom && asset.url && !errored && (
              <button
                type="button"
                onClick={() => setZoomed(true)}
                aria-label="Phóng to hình ảnh"
                className="p-2 rounded-lg bg-[#101827]/85 hover:bg-[#101827] text-[#F4F0E7] border border-[#806744]/50 transition-colors cursor-pointer"
                title="Xem kích thước lớn"
              >
                <Expand className="w-4 h-4 text-[#C6A15B]" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Archival Metadata Drawer */}
      {showMeta && (
        <div className="px-4 py-3 border-t border-[#806744]/30 bg-[#101827] text-xs space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#C6A15B] font-mono">
            <span>{asset.image_id}</span>
            <span aria-hidden="true">·</span>
            <span>{asset.era}</span>
          </div>
          <p className="text-[#F4F0E7] font-medium">{asset.relatedEvent}</p>
          <p className="text-[#F4F0E7]/80">
            <span className="text-[#C6A15B]">Nguồn:</span> {asset.source}
          </p>
          <p className="text-[#F4F0E7]/75">
            <span className="text-[#C6A15B]">Ghi chú bản quyền:</span> {asset.attribution} · {asset.license}
          </p>
        </div>
      )}

      {/* Museum Figure Caption */}
      {showCaption && (
        <figcaption className="px-4 py-3 border-t border-[#806744]/25 bg-[#171C29]/95">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#F4F0E7] leading-snug">{asset.title}</p>
              <p className="text-xs text-[#F4F0E7]/75 mt-1 leading-relaxed">{asset.caption}</p>
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[#C6A15B]/85">
            <span>{asset.era}</span>
            <span aria-hidden="true">·</span>
            <span>{asset.isReconstruction ? 'Minh họa tái hiện lịch sử' : asset.kind === 'interactive_map' ? 'Bản đồ tương tác' : 'Tư liệu bảo tàng'}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#F4F0E7]/60">{asset.source}</span>
          </div>
        </figcaption>
      )}

      {/* Lightbox Modal */}
      {zoomed && asset.url && (
        <div
          className="fixed inset-0 z-50 bg-[#0b111d]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setZoomed(false)}
          role="dialog"
          aria-modal="true"
          aria-label={asset.title}
        >
          <div
            className="relative max-w-5xl w-full bg-[#171C29] border border-[#806744]/50 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#806744]/30">
              <div>
                <h4 className="font-museum text-lg text-[#F4F0E7]">{asset.title}</h4>
                <p className="text-xs text-[#C6A15B]">{asset.era} · {asset.image_id}</p>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                className="p-2 rounded-lg text-[#F4F0E7]/80 hover:text-[#F4F0E7] hover:bg-[#101827] cursor-pointer"
                aria-label="Đóng cửa sổ phóng to"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-hidden bg-[#0b111d] flex items-center justify-center">
              <img
                src={asset.url}
                alt={asset.alt}
                referrerPolicy="no-referrer"
                className={`max-h-[70vh] w-auto object-contain ${asset.cropBottom ? 'backdrop-crop-taskbar' : ''}`}
              />
            </div>
            <div className="px-5 py-3.5 bg-[#101827] border-t border-[#806744]/25 text-xs text-[#F4F0E7]/85 space-y-1">
              <p>{asset.caption}</p>
              <p className="text-[#C6A15B]/85">{asset.attribution} · {asset.source}</p>
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}
