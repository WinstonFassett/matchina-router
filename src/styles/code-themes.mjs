// Syntax colors for code blocks. Same hue family as the accent (blue, hue ~205),
// one warm color for strings and one teal for JSX tags and types. No purple.
// Each color is at least 4.5:1 on its code background (see the PR description).
import { ExpressiveCodeTheme } from "astro-expressive-code";

const scopes = {
  comment: ["comment", "punctuation.definition.comment"],
  keyword: ["keyword", "storage", "storage.type", "storage.modifier"],
  string: ["string", "string.quoted", "punctuation.definition.string"],
  fn: [
    "entity.name.function",
    "support.function",
    "meta.function-call entity.name.function",
  ],
  tag: [
    "entity.name.tag",
    "support.class.component",
    "entity.name.type",
    "support.type",
    "entity.name.class",
  ],
  attr: [
    "entity.other.attribute-name",
    "variable.other.property",
    "variable.other.object.property",
    "meta.object-literal.key",
    "support.type.property-name",
  ],
  punct: [
    "punctuation",
    "meta.brace",
    "keyword.operator",
    "meta.tag punctuation.definition.tag",
  ],
  number: ["constant.numeric", "constant.language"],
};

function theme(name, type, c) {
  return ExpressiveCodeTheme.fromJSONString(
    JSON.stringify({
      name,
      type,
      colors: { "editor.background": c.bg, "editor.foreground": c.fg },
      tokenColors: [
        { scope: scopes.punct, settings: { foreground: c.punct } },
        { scope: scopes.attr, settings: { foreground: c.attr } },
        { scope: scopes.number, settings: { foreground: c.string } },
        { scope: scopes.tag, settings: { foreground: c.tag } },
        { scope: scopes.fn, settings: { foreground: c.fn } },
        { scope: scopes.string, settings: { foreground: c.string } },
        { scope: scopes.keyword, settings: { foreground: c.keyword } },
        {
          scope: scopes.comment,
          settings: { foreground: c.comment, fontStyle: "italic" },
        },
      ],
    })
  );
}

export const matchinaDark = theme("matchina-dark", "dark", {
  bg: "#1a1f23",
  fg: "#e4eaee",
  punct: "#9aa7b0",
  attr: "#aac9dd",
  tag: "#74cdbb",
  fn: "#ffffff",
  string: "#dcb680",
  keyword: "#8fb9d6",
  comment: "#8b959c",
});

export const matchinaLight = theme("matchina-light", "light", {
  bg: "#eff3f6",
  fg: "#14191d",
  punct: "#46535c",
  attr: "#355670",
  tag: "#0c6659",
  fn: "#14191d",
  string: "#835412",
  keyword: "#1d5f8f",
  comment: "#586670",
});
