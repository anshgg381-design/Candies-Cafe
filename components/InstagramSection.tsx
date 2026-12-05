'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ExternalLink, Heart, Instagram, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_INFO, INSTAGRAM_POSTS, InstagramPost } from '@/lib/cafe-data';
import { CandiesEmblem } from './CafeIllustrations';

export default function InstagramSection() {
  const [posts, setPosts] = useState<InstagramPost[]>(INSTAGRAM_POSTS);
  const [activePost, setActivePost] = useState<InstagramPost | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/instagram')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.posts) && data.posts.length > 0) {
          setPosts(data.posts);
        }
      })
      .catch(() => {
        // Retain curated fallback posts seamlessly
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePost]);

  return (
    <section
      id="instagram"
      aria-labelledby="instagram-heading"
      className="bg-[#F2F2F2] text-[#67242B] pb-16 sm:pb-24 px-6 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1220px] rounded-[28px] bg-[#FFFFFF] p-6 sm:p-10 lg:p-14 shadow-[0_8px_36px_rgba(103,36,43,0.05)]">
        {/* Profile Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 mb-8 border-b border-[#67242B]/12"
        >
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-full bg-[#F2F2F2] ring-2 ring-[#FC3845] ring-offset-2 ring-offset-[#FFFFFF]">
              <CandiesEmblem variant="dark" className="h-9 sm:h-11 w-auto" />
            </div>
            <div>
              <p className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.07em] text-[#FC3845] mb-1">
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </p>
              <h2
                id="instagram-heading"
                className="font-serif font-normal text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[0.95] tracking-[-0.02em] text-[#67242B]"
              >
                Fresh from <em className="font-serif italic text-[#FC3845]">Instagram</em>
              </h2>
              <p className="mt-1.5 text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.02em] text-[#67242B]/75">
                Daily character cupcakes, leafy Bandra corners &amp; golden counter bakes
              </p>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 self-start md:self-center rounded-full border-[1.5px] border-[#FC3845] px-6 py-3 text-[12px] font-bold uppercase tracking-[0.06em] text-[#FC3845] transition-colors duration-200 hover:bg-[#FC3845] hover:text-[#FFFFFF] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FC3845]"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>FOLLOW {BUSINESS_INFO.instagramHandle}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </motion.div>

        {/* 6-Card Latest Instagram Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.slice(0, 6).map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-[22px] bg-[#F2F2F2] border border-[#67242B]/8"
            >
              <button
                type="button"
                onClick={() => setActivePost(post)}
                aria-label={`Open Instagram post: ${post.alt}`}
                className="relative aspect-square w-full overflow-hidden bg-[#67242B]/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FC3845]"
              >
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#3B1116]/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center gap-6 text-[#FFFFFF]"
                >
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold tabular-nums">
                    <Heart className="h-4 w-4 fill-current" />
                    {post.likes}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold tabular-nums">
                    <MessageCircle className="h-4 w-4 fill-current" />
                    {post.comments}
                  </span>
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <p className="text-[13px] leading-[1.55] text-[#67242B] line-clamp-2">
                  {post.caption}
                </p>

                <div className="mt-4 pt-3 border-t border-[#67242B]/10 flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.05em] text-[#67242B]/70">
                  <div className="flex items-center gap-3 tabular-nums">
                    <span className="inline-flex items-center gap-1 text-[#FC3845]">
                      <Heart className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.likes}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.comments}
                    </span>
                  </div>
                  <a
                    href={post.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#67242B] hover:text-[#FC3845] transition-colors"
                  >
                    {post.timestamp}
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Post Detail Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Instagram post details"
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0B0F]/85 backdrop-blur-sm p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="grid w-full max-w-3xl grid-cols-1 md:grid-cols-12 overflow-hidden rounded-[26px] bg-[#FFFFFF] text-[#67242B] shadow-2xl"
            >
              <div className="relative md:col-span-7 aspect-square bg-[#F2F2F2]">
                <Image
                  src={activePost.image}
                  alt={activePost.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 520px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>

              <div className="md:col-span-5 flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#67242B]/12">
                    <div className="flex items-center gap-2.5">
                      <Instagram className="h-4 w-4 text-[#FC3845]" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-[0.05em]">
                        {BUSINESS_INFO.instagramHandle}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePost(null)}
                      aria-label="Close Instagram post"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F2F2F2] text-[#67242B] hover:bg-[#FC3845] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-4 text-sm leading-[1.6] text-[#67242B]">{activePost.caption}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#67242B]/12 space-y-4">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.04em] text-[#67242B]/75 tabular-nums">
                    <span className="inline-flex items-center gap-1.5 text-[#FC3845]">
                      <Heart className="h-4 w-4" aria-hidden="true" />
                      {activePost.likes} LIKES
                    </span>
                    <span>{activePost.timestamp}</span>
                  </div>

                  <a
                    href={activePost.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#67242B] px-5 py-3 text-xs font-bold uppercase tracking-[0.06em] text-[#FFFFFF] hover:bg-[#FC3845] transition-colors"
                  >
                    <span>View on Instagram</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
