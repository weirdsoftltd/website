---
title: Core Web Vitals in plain English, and the fixes that actually move them
description: What LCP, INP and CLS measure, the numbers Google wants, and the handful of fixes that make the biggest difference on real websites.
date: "2026-11-18"
tag: Performance
---

Core Web Vitals are three numbers Google uses to judge how a page feels to
use. They're part of how Google ranks pages, but that's not the best reason
to care. The best reason is that a slow, jumpy site loses people before they
read a word.

Here's what each one means, the target, and what we fix first.

## LCP: how long until the main thing shows up

**Largest Contentful Paint** is the time until the biggest element in view
has loaded. Usually that's the hero image or the main heading.

Good is **2.5 seconds or less**.

What usually fixes it:

- **Don't lazy-load the hero image.** Lazy loading is great for images further
  down the page and terrible for the first one. Load it straight away, and
  give it a high fetch priority.
- **Serve the right size.** A 4000-pixel photo shown at 800 pixels wide is
  wasted time. Use modern formats like AVIF or WebP and responsive sizes.
- **Speed up the server response.** If the HTML takes a second to arrive,
  everything else starts a second late. Caching and static pages help most.
- **Watch your fonts.** A big custom font that blocks text from showing can
  push LCP back. Load fewer weights, and host them yourself.

## INP: how fast the page reacts

**Interaction to Next Paint** measures the delay between someone clicking,
tapping or typing and the page visibly responding. It replaced the older FID
metric in 2024, and it's stricter, because it looks at interactions across
the whole visit, not just the first one.

Good is **200 milliseconds or less**.

What usually fixes it:

- **Ship less JavaScript.** This is the big one. Every script has to be
  downloaded, parsed and run, and while it runs, the page can't respond.
- **Audit third-party scripts.** Chat widgets, trackers and A/B testing tools
  are often the slowest code on the page, and nobody on the team wrote them.
  Remove what you don't use. Load the rest later.
- **Break up long tasks.** If one click kicks off 400ms of work, split it so
  the browser can paint the response first.

## CLS: how much the page jumps around

**Cumulative Layout Shift** measures how much things move unexpectedly while
the page loads. You know the feeling: you go to tap a link, an image loads
above it, and you tap an ad instead.

Good is **0.1 or less**.

What usually fixes it:

- **Give images and videos a width and height.** Then the browser reserves the
  space before the file arrives.
- **Reserve room for embeds and banners.** Cookie notices, ads and embedded
  posts are common culprits. Give them a fixed box.
- **Tame font swaps.** When a web font replaces the fallback font, text can
  reflow. Matching the fallback's size to the web font keeps it steady.

## Lab data vs real data

There are two ways to measure all this. Lab tools like Lighthouse run a test
on one machine. Field data comes from real visitors on real phones and real
networks, and that's what Google uses. It looks at the 75th percentile, so
your slower visitors count.

A perfect Lighthouse score on a fast laptop can hide a slow site on a
mid-range phone over 4G. Check [PageSpeed Insights](https://pagespeed.web.dev)
for field data, and test on a cheap phone if you have one.

## Where we'd start

If you only do three things: load the hero image properly, cut JavaScript you
don't need, and set sizes on every image. On most sites we look at, that
covers the majority of the problem.
