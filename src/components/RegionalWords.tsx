'use client';

import { useEffect } from 'react';
import { browserRegion, regional, regionTag } from '@/lib/regional';

const ATTRIBUTES = ['alt', 'aria-label', 'placeholder', 'title'];

/** Puts the words of the visitor's country in the page, once React has taken it over. */
export function RegionalWords({ locale }: { locale: string }) {
  useEffect(() => {
    const region = browserRegion(locale);
    if (!region) return;
    const text = (n: Node) => {
      if (n.parentElement?.closest('script,style,textarea,[contenteditable]')) return;
      const to = regional(n.nodeValue ?? '', region);
      if (to !== n.nodeValue) n.nodeValue = to;
    };
    const attributes = (e: Element) => {
      for (const a of ATTRIBUTES) {
        const from = e.getAttribute(a);
        const to = from && regional(from, region);
        if (to && to !== from) e.setAttribute(a, to);
      }
    };
    const all = (root: Node) => {
      if (root.nodeType === Node.TEXT_NODE) return text(root);
      if (!(root instanceof Element)) return;
      attributes(root);
      const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      while (walk.nextNode()) (walk.currentNode instanceof Element ? attributes : text)(walk.currentNode as Element);
    };
    const observer = new MutationObserver((list) => {
      for (const m of list) {
        if (m.type === 'childList') m.addedNodes.forEach(all);
        else if (m.type === 'attributes') attributes(m.target as Element);
        else text(m.target);
      }
    });
    const start = () => {
      document.documentElement.lang = regionTag(region);
      all(document.body);
      observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES });
    };
    // Parts of the page that React has yet to take over must still match the server's text.
    const timer = setTimeout(start, 0);
    return () => { clearTimeout(timer); observer.disconnect(); };
  }, [locale]);
  return null;
}
