import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Books, { CURRENTLY_READING, READ, SHELF } from "./books.js";

const render = () => renderToStaticMarkup(<Books />);

const ENTITIES = { "&amp;": "&", "&#x27;": "'", "&quot;": '"', "&lt;": "<", "&gt;": ">" };
const decode = (text) => text.replace(/&amp;|&#x27;|&quot;|&lt;|&gt;/g, (e) => ENTITIES[e]);

// Text of every leaf element with exactly this class; the Books markup has no nested tags in these elements.
const texts = (html, className) =>
  [...html.matchAll(new RegExp(`class="${className}">([^<]*)<`, "g"))].map((m) => decode(m[1]));

describe("Books", () => {
  it("renders the groups in order", () => {
    expect(texts(render(), "book-group-label")).toEqual(["Currently reading", "Read", "Technical shelf"]);
  });

  it("renders every book in every group", () => {
    const all = [...CURRENTLY_READING, ...READ, ...SHELF];
    expect(texts(render(), "book-title")).toEqual(all.map((b) => b.title));
  });

  it("renders an author for every book", () => {
    const all = [...CURRENTLY_READING, ...READ, ...SHELF];
    for (const { title, author } of all) expect(author?.trim(), title).toBeTruthy();
    expect(texts(render(), "book-author")).toEqual(all.map((b) => b.author));
  });

  it("has no duplicates within a group", () => {
    for (const group of [CURRENTLY_READING, READ, SHELF]) {
      const titles = group.map((b) => b.title);
      expect(new Set(titles).size).toBe(titles.length);
    }
  });

  it("keeps currently-reading technical books on the shelf too", () => {
    const shelfTitles = SHELF.map((b) => b.title);
    expect(shelfTitles).toEqual(
      expect.arrayContaining([
        "Operating Systems: Three Easy Pieces",
        "System Design Interview, Vol. 1",
        "Computer Systems: A Programmer's Perspective",
        "Making Embedded Systems",
      ]),
    );
    expect(CURRENTLY_READING.map((b) => b.title)).toEqual([
      "A Little Life",
      "Operating Systems: Three Easy Pieces",
      "System Design Interview, Vol. 1",
      "Computer Systems: A Programmer's Perspective",
      "Making Embedded Systems",
    ]);
  });

  it("shows a rating only for read books", () => {
    expect(texts(render(), "book-rating")).toEqual(READ.map((b) => `${b.rating}/10`));
  });

  it("keeps ratings as numbers no higher than 10", () => {
    for (const { title, rating } of READ) {
      expect(Number.isFinite(rating), title).toBe(true);
      expect(rating, title).toBeLessThanOrEqual(10);
    }
  });
});
