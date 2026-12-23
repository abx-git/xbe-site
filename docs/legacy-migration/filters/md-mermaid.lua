-- Quarto bundles Mermaid only for `{mermaid}` cells (.qmd). Obsidian-style ```mermaid
-- fences in .md become CodeBlocks; mark them so Quarto emits quarto-diagram assets.
function CodeBlock(el)
  if quarto.doc.is_format("html") and el.classes:includes("mermaid") then
    el.classes:insert("mermaid-js")
    return el
  end
end