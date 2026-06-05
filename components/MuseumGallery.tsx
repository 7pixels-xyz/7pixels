'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dentalWebsites } from '@/data/dentalWebsites';
import { tattooWebsites } from '@/data/tattooWebsites';
import './MuseumGallery.css';

interface FrameItem {
  id: number;
  title: string;
  color: string;
}

const galleryItems: FrameItem[] = [
  { id: 1, title: 'Dentist', color: 'from-amber-50 to-orange-100' },
  { id: 2, title: 'Creator', color: 'from-rose-50 to-red-100' },
  { id: 3, title: 'Tattoo', color: 'from-purple-50 to-violet-100' },
  { id: 4, title: 'Restaurant', color: 'from-green-50 to-emerald-100' },
  { id: 5, title: 'Portfolio', color: 'from-blue-50 to-cyan-100' },
  { id: 6, title: 'Agency', color: 'from-slate-50 to-slate-200' },
];

export default function MuseumGallery() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section className="museum-gallery-section">
      <div className="museum-gallery-header">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="museum-header-content"
        >
          <h2 className="museum-gallery-title">
            <span className="heading-elegant-mixed">Hello! The </span>
            <span className="heading-elegant-italic">Museum Wall</span>
          </h2>
          <p className="museum-gallery-subtitle">
            Imagine entering our gallery. Every niche is framed. Step into a world where each project tells a unique story.
          </p>
        </motion.div>
      </div>

      <div className="museum-gallery-container" onMouseMove={handleMouseMove}>
        <motion.div
          className="museum-frames-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
          viewport={{ once: true }}
        >
          {galleryItems.map((item, index) => (
            <FrameCard
              key={item.id}
              item={item}
              index={index}
              isSelected={selectedId === item.id}
              onSelect={() => setSelectedId(item.id)}
              mousePos={mousePos}
            />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedId && (
          <FrameFullscreen
            item={galleryItems.find(i => i.id === selectedId)!}
            onClose={() => setSelectedId(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

interface FrameCardProps {
  item: FrameItem;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  mousePos: { x: number; y: number };
}

function FrameCard({ item, index, isSelected, onSelect, mousePos }: FrameCardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!frameRef.current) return;

    const rect = frameRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const rotateX = (e.clientY - centerY) / 12;
    const rotateY = (centerX - e.clientX) / 12;

    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={frameRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.7, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-100px' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onSelect}
      className="frame-card-wrapper"
      whileHover={{ y: -12, transition: { duration: 0.3 } }}
    >
      <motion.div
        className="museum-frame"
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        style={{ perspective: 1500 }}
      >
        {/* Frame Border */}
        <div className="frame-border">
          {/* Frame Content */}
          <motion.div
            className={`frame-content bg-gradient-to-br ${item.color}`}
            animate={{ opacity: isHovered ? 0.9 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="frame-label"
              animate={{ scale: isHovered ? 1.05 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <span className="frame-label-text">{item.title}</span>
            </motion.div>

            {/* Magnifying Glass Icon */}
            <motion.div
              className="magnifying-glass"
              animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.6 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Cursor Magnifying Glass */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="cursor-magnifier"
            animate={{
              left: mousePos.x,
              top: mousePos.y,
            }}
            initial={{ opacity: 0 }}
            exit={{ opacity: 0 }}
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1A3D5C"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

interface FrameFullscreenProps {
  item: FrameItem;
  onClose: () => void;
}

function FrameFullscreen({ item, onClose }: FrameFullscreenProps) {
  const [currentWebsiteIndex, setCurrentWebsiteIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const isDentist = item.id === 1;
  const isTattoo = item.id === 3;
  const websites = isDentist ? dentalWebsites : isTattoo ? tattooWebsites : [];
  const currentWebsite = websites[currentWebsiteIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const handlePrevious = () => {
    setDirection(-1);
    setCurrentWebsiteIndex((prev) => (prev - 1 + websites.length) % websites.length);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentWebsiteIndex((prev) => (prev + 1) % websites.length);
  };

  return (
    <motion.div
      className="frame-fullscreen-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="frame-fullscreen-container"
        initial={{ scale: 0.85, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 20 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28, duration: 0.6 }}
        onClick={(e) => e.stopPropagation()}
      >
        <motion.button
          className="close-button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </motion.button>

        {(isDentist || isTattoo) && websites.length > 0 ? (
          <div className="frame-fullscreen-dental-content">
            {/* Website Carousel */}
            <div className="dental-carousel-wrapper">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentWebsiteIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: 'spring', stiffness: 300, damping: 30 },
                    opacity: { duration: 0.4 },
                  }}
                  className="dental-website-preview"
                >
                  <iframe
                    src={currentWebsite.url}
                    title={currentWebsite.name}
                    className="website-iframe"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Navigation Buttons */}
              <motion.button
                className="carousel-nav-button carousel-prev"
                onClick={handlePrevious}
                whileHover={{ scale: 1.1, x: -4 }}
                whileTap={{ scale: 0.95 }}
                disabled={websites.length <= 1}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </motion.button>

              <motion.button
                className="carousel-nav-button carousel-next"
                onClick={handleNext}
                whileHover={{ scale: 1.1, x: 4 }}
                whileTap={{ scale: 0.95 }}
                disabled={websites.length <= 1}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </motion.button>
            </div>

            {/* Website Info */}
            <motion.div
              className="dental-website-info"
              key={currentWebsiteIndex}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <div className="website-info-content">
                <h4 className="website-title">{currentWebsite.name}</h4>
                <p className="website-description">{currentWebsite.description}</p>
              </div>
              <motion.a
                href={currentWebsite.url}
                target="_blank"
                rel="noopener noreferrer"
                className="website-visit-link"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.95 }}
              >
                Visit Website
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </motion.a>
            </motion.div>

            {/* Page Indicators */}
            <div className="carousel-indicators">
              {websites.map((_, index) => (
                <motion.button
                  key={index}
                  className={`indicator-dot ${index === currentWebsiteIndex ? 'active' : ''}`}
                  onClick={() => {
                    setDirection(index > currentWebsiteIndex ? 1 : -1);
                    setCurrentWebsiteIndex(index);
                  }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={`Go to website ${index + 1}`}
                />
              ))}
            </div>
          </div>
        ) : (
          <motion.div
            className="frame-fullscreen-content"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className="frame-fullscreen-title">{item.title}</h3>
            <p className="frame-fullscreen-description">
              Coming soon. Step into the world of {item.title.toLowerCase()}.
            </p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
