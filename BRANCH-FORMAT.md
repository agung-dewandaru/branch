# Branch file format

A `.branch` file is a UTF-8 JSON document containing one mind map. The current format version is the integer `1`, independent of the app's package version. Branch opens files up to 40,000,000 bytes.

## Complete example

```json
{
  "version": 1,
  "layout": "balanced",
  "nodes": [
    {
      "id": "root",
      "parent": null,
      "label": "Launch plan",
      "dx": 0,
      "dy": 0
    },
    {
      "id": "design",
      "parent": "root",
      "label": "Design",
      "dx": 0,
      "dy": 0,
      "type": "rich",
      "rich": "<p>Review the <strong>first draft</strong>.</p>",
      "tag": "blue",
      "fontSize": 16
    },
    {
      "id": "review",
      "parent": "root",
      "label": "Review",
      "dx": 12,
      "dy": -8,
      "type": "symbol",
      "symbol": "check",
      "symbolColor": "green"
    },
    {
      "id": "estimate",
      "parent": "root",
      "label": "Estimated hours",
      "dx": 0,
      "dy": 0,
      "type": "math",
      "operator": "+",
      "childNumbering": "arabic"
    },
    {
      "id": "design-hours",
      "parent": "estimate",
      "label": "8",
      "dx": 0,
      "dy": 0
    },
    {
      "id": "review-hours",
      "parent": "estimate",
      "label": "2",
      "dx": 0,
      "dy": 0
    }
  ],
  "connectors": [
    ["design", "review", "Ready for"]
  ],
  "marks": [
    { "ids": ["design", "review"], "label": "Pre-launch work", "color": "blue" }
  ],
  "view": { "zoom": 0.8, "x": 240, "y": 180 },
  "doodles": [
    {
      "color": "#bf4f73",
      "width": 4,
      "points": [[-85, 50], [-70, 42], [-55, 50]]
    }
  ]
}
```

## Top-level fields

| Field | Required | Description |
| --- | --- | --- |
| `version` | Yes | The integer `1`. |
| `layout` | Yes | `balanced` branches to both sides, `right` lays out left to right, `down` lays out top to bottom, `radial` arranges circular nodes on rings around the root, `packed-radial` places circular nodes in nearby free space without fixed rings, and `packed-balanced` lays out sibling groups as near-square grids on both sides. |
| `nodes` | Yes | Array of 1–8,000 nodes. The root must be first. Among children of the same parent, array order determines layout order. |
| `connectors` | No | Array of dotted cross-links between nodes. |
| `marks` | No | Array of labelled node groups, up to 500 entries. See [Marks](#marks). |
| `doodles` | No | Array of freehand strokes, rendered in array order. |
| `view` | No | Saved canvas zoom and scroll position. |
| `queryDescription` | No | Editable AI Query description. |
| `queryHistory` | No | Saved AI Query conversation. |
| `lookupReferences` | No | Array of registered Lookup references with `name` and managed `file` fields. |

## Nodes

| Field | Required | Description |
| --- | --- | --- |
| `id` | Yes | Unique nonempty string, up to 120 UTF-16 code units. It serves as the reference from parents and connectors. |
| `parent` | Yes | `null` for the root. Every other node references its parent's ID. Following parents must reach the root without cycles. |
| `label` | Yes | Node name, up to 120 UTF-16 code units and nonempty after trimming. |
| `dx`, `dy` | Yes | Finite horizontal and vertical offsets from the automatic layout, each from −10,000 to 10,000. Positive offsets move right and down. Descendants inherit ancestor offsets. |
| `type` | No | Active display type. One of `simple`, `rich`, `symbol`, `image`, `video`, `file`, `math`, or `lookup`. |
| `lookup` | Only for lookup nodes | Object with the reference `name`, managed `file`, and nonblank `key` of up to 120 UTF-16 code units. |
| `image` | For active image nodes | Object with `data` as a base64 PNG, JPEG, or WebP data URL, and integer `width` and `height` from 1 to 200. Decoded image payload is at most 50,000 bytes. Retained across type changes. |
| `video` | For active video nodes | Object with a supported HTTP(S) YouTube or Vimeo `url` and an optional base64 JPEG data URL `thumbnail` of up to 200,023 characters. |
| `fileImport` | For active file nodes | Object with the original display `name` (up to 255 UTF-16 code units) and the managed `file` name. See [File attachments](#file-attachments). |
| `operator` | Only for math nodes | One of `+`, `*`, `/`, `-`, `AVG`, `MIN`, or `MAX`. See [Math nodes](#math-nodes). |
| `sources` | No | Array of up to 10 source URLs. Each starts with `http://` or `https://` and contains up to 2,000 UTF-16 code units. |
| `rich` | No | Rich-text body as an HTML fragment, up to 3,000 UTF-16 code units before and after sanitization. An empty body is allowed. |
| `symbol` | For active symbol nodes | Symbol catalog ID, such as `star`, `check`, or `target`. The full list is defined by `symbols` in [app.js](app.js). |
| `symbolColor` | No | Requires a `symbol`. IDs are `default`, `green`, `blue`, `amber`, `rose`, `violet`, `teal`, or `gray`. Omit for automatic color. |
| `childNumbering` | No | `roman`, `arabic`, or `letter`. The parent sets the numbering format for its direct children. Their positions in the sibling order determine the displayed prefixes. |
| `tag` | No | Node color tag. IDs are `default`, `green`, `amber`, `blue`, `rose`, `violet`, `teal`, or `gray`. Omit for automatic branch coloring. |
| `font` | No | Font family ID. Options are `default`, `arial`, `georgia`, `verdana`, `times`, or `courier`. |
| `fontSize` | No | Integer from 12 to 32 pixels. Defaults to 14. |
| `aiMode` | No | Last applied AI mode, `generator` or `editor`. |
| `aiTopic` | No | Last successfully applied AI Generator topic for the node, up to 500 UTF-16 code units. |
| `collapsed` | No | Boolean. When true, the node stays visible and its descendants are hidden. |

For older maps without `type`, Branch infers `rich` if `rich` is present, then `symbol` if `symbol` is present, and otherwise `simple`. Include an explicit `type` when storing fields for multiple types. A node can retain both its rich-text body and symbol settings while displaying only its active type.

Branch sanitizes rich text when loading. It keeps `b`, `strong`, `i`, `em`, `u`, `br`, `div`, `p`, `ul`, `ol`, and `li` elements. It preserves only left, right, and justify text alignment on div, p, and li elements and strips other attributes. Script, style, and template contents are discarded.

## Math nodes

Branch derives the result from the node's direct children in sibling order. A regular child supplies a number from its trimmed label. Signed decimals and scientific notation are supported. A math child supplies its own result. Collapsed children still contribute. Subtraction and division proceed from the first operand through the rest. A single valid operand is returned as-is.

The example's math node evaluates to `10`. Branch displays `ERR` when there are no operands or when an operand or result is invalid, including division by zero. Results are computed from the tree and are never serialized as node fields.

MIN and MAX highlight the existing tree links from the operator to every direct child tied for the result. The highlights are computed when rendering and require no stored connector. A connector captioned `output` remains an ordinary connector.

## Connectors

Each entry is `[sourceId, destinationId]` or `[sourceId, destinationId, caption]`. Both IDs must refer to existing, distinct nodes. A pair can appear only once in either order. Captions are plain text strings up to 120 UTF-16 code units. Connectors are hidden when either endpoint is collapsed out of view.

## Marks

Each mark is an object with `ids` (a nonempty list of distinct existing node IDs), `label` (nonblank text up to 120 UTF-16 code units), and `color` (one of `green`, `blue`, `amber`, `rose`, `violet`, `teal`, or `gray`). A node may belong to multiple marks. Branch derives each outline from the visible members' positions. The file stores membership, label, and color.

## Doodles

Each stroke contains:

- `color` as a six-digit RGB hex string with a leading `#`.
- `width` as an integer from 1 to 24, in unzoomed canvas pixels.
- `points` as a nonempty array of `[x, y]` pairs relative to the center of the root node, in unzoomed canvas pixels. Positive values go right and down. Each coordinate must be finite and between −10,000,000 and 10,000,000.

Branch connects consecutive points with straight segments and renders a single-point stroke as a dot. A map supports up to 20,000 points across all strokes. Partial erasure can split one stroke into multiple entries.

## File attachments

File nodes store references to external files in the `imports` folder beside the map. A managed filename has a lowercase hexadecimal-and-hyphen stem and one of these lowercase extensions: `.pdf`, `.doc`, `.docx`, `.xls`, `.xlsx`, `.ppt`, `.pptx`, or `.branch`.

File Import metadata may also include `extract` (boolean) and `analysis` (the analysis run folder name under imports). Extracted content is stored as ordinary child nodes, so it remains visible without rerunning analysis.

### Lookup references

Lookup reference files are managed copies of `.branch` files beside the destination map in its `imports` folder. Applying a Lookup node searches the reference for case-sensitive exact matches of trimmed node labels. Each match is copied with its descendants under the Lookup node in reference order. The results are stored as ordinary nodes and refreshed when the Lookup node is applied again.

### Imported Branch maps

`fileImport.file` also accepts a managed `.branch` filename. With extraction disabled, a file node uses the imported root text as its default label and opens the map internally. Back and Forward navigation use session history and are not serialized. With extraction enabled, the imported root becomes the new child, IDs are remapped, and its descendants, node properties, connectors, and drawings are copied into the current document. This operation does not use AI.

Linked maps are copied into the current document’s `imports` folder. Attachments belonging to a linked map are stored in an `imports` folder beside that copied map (for example, `imports/imports/`). Move the main `.branch` and its entire `imports` folder together.

## Saved view and app-local state

The optional `view` object stores finite numbers for `zoom` (0.01–2), `x`, and `y` (canvas scroll offsets from 0 to 100,000,000 pixels). Files without it open with fit-to-view. Keyboard preferences, night mode, and recent file paths live in separate local app settings. Selection and undo history are session state.

## AI Query data

The optional `queryDescription` string stores the editable document description, up to 12,000 UTF-16 code units.

The optional `queryHistory` array stores complete AI Query exchanges in order. Each entry contains `role` and nonblank `text`. Entries alternate between `user` and `assistant`, starting with `user`. User messages can contain up to 2,000 UTF-16 code units and assistant messages up to 12,000. The serialized array can contain up to 2,000,000 code units.

### Graph interpretation rules

1. **Hierarchy:** a child is a member or part of its parent, as appropriate to the map. This membership extends through all ancestors.
2. **Relations:** connectors express associations between nodes, optionally qualified by their caption. An uncaptioned connector has no specific relationship label. Connectors do not change hierarchy.

Queries combine these rules. If Italia belongs to European, a `sekolah` connection from a person to Italia is evidence of study in a European country. The result remains the person; neither Italia nor European becomes part of that person selection. This does not create extra stored connectors or imply that a child inherits every connector of its parent.

Negative relationship queries use the complement of recorded matches within the requested entity category. For example, people who never graduated from European countries are interpreted as people with no recorded `sekolah` connector to European or any descendant country. This describes missing matches in the document, rather than asserting facts beyond its contents. Supported filters are evaluated locally after AI planning.

AI Query arithmetic tools read numeric labels from the current graph and compute maximum, minimum, or average locally. Values may belong to the result entity, an ancestor, or a directly connected node under a specified numeric category. Each entity contributes once; missing values are reported, multiple distinct values require clarification, and tied extrema retain every matching entity. Calculations do not add fields to the Branch document; their displayed answers are retained in ordinary query conversation history.
