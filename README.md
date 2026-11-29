# Branch3

Branch is an Electron desktop mind mapper. It opens with an editable sample map. Use **New** to start with a single central node.

## What Branch can do

- **Edit the tree with the keyboard.** Create child and sibling nodes, edit labels, move or reattach branches, and undo or redo changes.
- **Style individual nodes.** The **Node properties** sidebar offers color tags, font families, and font sizes. Rich-text nodes have a title and a body with bold, italic, underline, and bulleted or numbered lists.
- **Navigate the canvas.** Drag the background to pan, use the zoom controls, and search visible node labels and rich-text bodies. Switch among Balanced, Packed Balanced, Left to right, Top to bottom, Radial, and Packed Radial layouts.
- **Connect and collapse branches.** Add dotted connectors with optional captions between any two nodes. Collapse a branch to hide its descendants and see one dot per immediate child.
- **Work with local files.** Open and save editable maps, get a brief confirmation after saving, and export the visible map as a PDF. Branch reopens your last map on launch.

## Run from source

With Node.js and npm installed, run these commands from this folder.

```sh
npm install
npm start
```

## Default keyboard shortcuts

| Action | Shortcut |
| --- | --- |
| Create a child | Cmd + Enter on macOS, Ctrl + Enter on Windows/Linux |
| Create a sibling | Enter |
| Create a rich-text child | Shift + Enter |
| Create a symbol child | Cmd/Ctrl + Shift + Enter |
| Edit the selected label | E or double-click |
| Select a nearby node | Arrow keys |
| Move the selected branch | Cmd/Ctrl + Shift + arrow keys |
| Copy / cut subtree | Cmd/Ctrl + C / X, then paste onto the destination with Cmd/Ctrl + V |
| Connect or disconnect two nodes | C, select the destination, then Enter |
| Collapse or expand children | . (period) |
| Show root only | 1 |
| Show root and children | 2 |
| Show root, children, and grandchildren | 3 |
| Cancel cut or connector selection | Esc |
| Move backward / forward among siblings | &lt; / &gt; |
| Splice a node, promoting its children | S |
| Delete a branch | Delete or Backspace |
| Find nodes | Cmd/Ctrl + F, then Enter or Shift + Enter to cycle |
| Center selected node at 100% | F |
| Fit the map | 0 |
| Toggle freehand drawing | D |
| Undo / redo | Cmd/Ctrl + Z / Cmd/Ctrl + Shift + Z |
| New / open / save | Cmd/Ctrl + N / O / S |
| Save As | Cmd/Ctrl + Shift + S |

Choose a layout in the sidebar and click **Apply layout**. This resets manual positions. Undo restores the previous layout and positions.

| Layout | Arrangement |
| --- | --- |
| Balanced | Branches alternate between the left and right sides of the root. |
| Packed Balanced | Sibling groups use near-square grids, with room for their descendants. |
| Left to right | Branches grow horizontally to the right. |
| Top to bottom | Branches grow vertically downward. |
| Radial | Circular nodes spread outward from the root in rings by depth. |
| Packed Radial | Circular nodes take nearby free space around their parents and avoid overlaps. |

Branch saves editable maps locally as `.branch` files. **Export PDF** creates a single A4 landscape page fitted to the visible map. Maps support up to 8,000 nodes and labels up to 120 characters.

Open **Settings → Keyboard Preferences**, select a shortcut, and press the key combination you want. **Save settings** applies your changes immediately and remembers them across launches. **Restore defaults** resets your choices after you save. Use **Settings → Appearance → Night mode** to switch the interface theme. Branch remembers your choice. PDF exports use a light background.

Built-in bindings are defined in `keymap.js`. Each action accepts a list of bindings. Use `Mod` for Command on macOS and Ctrl on Windows/Linux, or `Ctrl` for the physical Control key on all platforms.

To add a dotted connector, select a source node and press **C**. Select the destination with the arrow keys or mouse and press **Enter**. Enter an optional caption to display beside the dotted line, then select **Connect**. Repeat the sequence from either endpoint to remove an existing connector. Press **Esc** to cancel. Connectors save with the map and appear in PDF exports.

Press **.** on a node to collapse its descendants. Each dot represents an immediate child. Press **.** again to expand it. Folded branches stay folded when reopened, and search and PDF export use the visible map.

On launch, Branch reopens the last map you successfully opened or saved. If it is unavailable, Branch starts with the sample map.

Press **D** to draw on the canvas. Use the drawing panel to set the color and thickness of the next stroke. Press **D** again, **Esc**, or **Done** to return to the map. Each stroke can be undone. Drawings save with the map and appear in PDFs.

The three child creation shortcuts open one form on their corresponding tab. To convert an existing node, press **E**, choose another tab, and apply the change. The name and branch relationships are preserved. Rich-text content and symbol choices remain saved when another tab is active. Switch back to show them again.

## AI Assistant

Add your OpenAI API key under **Settings → AI**. Open **Add child**, choose **AI Generator**, enter a topic, and click **Apply**. You can also press **E** on an existing node and choose **AI Generator** to edit the saved topic. The first time, it defaults to the node’s name. Applying from Edit or regenerating replaces the existing descendants after the new tree is ready. Branch sends the topic to OpenAI and pauses editing while it waits. The generated tree is inserted beneath the selected node, with up to five levels and at most 60 new nodes per request, subject to the map's node limit. Undo removes the whole generated tree in one step.

Prompts and the response schema live in `prompts.js`. The API key uses Electron's encrypted local credential storage. A development `.env` file is ignored by Git and is only used in development tests.

## File format

See [Branch file format](BRANCH-FORMAT.md) for the JSON structure, examples, and validation rules.

## Change log

Latest update — November 18, 2026. Iterations 28–35 add rich-text alignment controls, embedded image nodes and clipboard pasting, Branch3 branding, branch coloring, color searches, and level shortcuts. Color searches now include automatic branch colors.

The numbers below identify development iterations in chronological order. The package version is currently `1.0.0`.

| Iteration | Changes |
| --- | --- |
| 1. Initial Electron app | Added keyboard-driven tree editing, search, undo and redo, three layouts, local map files, and landscape PDF export. |
| 2. Keyboard fixes and panning | Fixed inconsistent child and sibling creation, added background drag-to-pan, and made `0` center and fit the map. |
| 3. Node properties and rich text | Added sidebar color tags and font controls, formatted note nodes, and search inside note bodies. |
| 4. Configurable shortcuts | Moved bindings to `keymap.js`, changed Add Child to Ctrl + Enter, and restored Tab focus navigation. |
| 5. Dotted connectors | Added saved, printable links between nodes without changing their parent relationships. |
| 6. Connector toggling | Made the same shortcut sequence remove an existing connector from either endpoint, with undo and redo. |
| 7. Connector captions | Added an optional caption prompt and included captions on the canvas, in saved maps, and in PDF exports. |
| 8. Mac Add Child shortcut | Switched macOS to Cmd + Enter and kept Ctrl + Enter on Windows and Linux. |
| 9. Edit shortcut and save toast | Switched Edit Node to `E` and added a brief confirmation after a successful save. |
| 10. Collapse and expand | Added the period shortcut, one dot per immediate child, and persistent collapsed state. |
| 11. Reopen last map | Restored the last successfully opened or saved map at launch, with the sample map as a fallback. |
| 12. Local Git repository | Imported the current source into the repository on `main`. |
| 13. Settings | Added a tabbed Settings window and persistent keyboard preferences, with an Appearance tab for future controls. |
| 14. Night mode | Added a persistent Night mode switch under Appearance. |
| 15. Reattach newly created nodes | Clear any earlier node operation on creation and allow Enter to confirm the new parent. |
| 16. Symbol nodes | Added a picker for a Unicode symbol and its color, with a text label and support for editing, saving, and PDF export. |
| 17. Symbol search | Filter the symbol picker by typing part of a symbol name or pasting a glyph. |
| 18. Expanded symbol library | Added symbols for common activities, shapes, directions, weather, science, games, and more, with keyword search and a scrollable picker. |
| 19. Save As | Added a toolbar action to save under a different filename and continue editing that copy. |
| 20. Doodle tool | Added freehand drawing with adjustable color and thickness, undo, and PDF export. |
| 21. Unified node form | Added Simple, Rich Text, and Symbol tabs for creation and conversion. |
| 22. Preserve node fields | Kept rich text, symbol, and symbol color when converting a node between types. |
| 23. Doodle eraser | Added a partial-stroke eraser with undo and redo for each pass. |
| 24. AI Generator | Added topic-to-tree generation with API key settings and a five-level depth limit. |
| 25. AI Generator in Edit node | Generate descendants from the selected node’s name. Added a snowflake icon to the generator tab. |
| 26. Editable AI topics | Saved AI topics on nodes and made regeneration replace existing descendants in an undoable operation. |
| 27. File format reference | Documented the version 1 `.branch` JSON structure in [BRANCH-FORMAT.md](BRANCH-FORMAT.md), including a complete example, validation limits, and the saved AI topic field. |
| 28. Rich-text alignment | Fixed right-aligned new lines and added Left, Right, and Justify controls with saved paragraph alignment. |
| 29. Image nodes | Added an Image tab with drag-and-drop, resizing to 200 × 200 pixels and 50 KB, and embedded image storage. |
| 30. Paste images | Added clipboard image pasting in the Image tab using Cmd/Ctrl + V. |
| 31. Branch3 branding | Renamed the app and added a tree icon in the header and Mac application bundle. |
| 32. Branch color palette | Added color-name hover labels and Cmd-click (Ctrl-click on Windows/Linux) to color the node and all descendants in one undoable operation. |
| 33. Find by color | Added colon-prefixed color searches such as `:amber` and `:sage` to highlight visible nodes with that color tag. |
| 34. Level shortcuts | Added 1, 2, and 3 to collapse the map to the corresponding visible depth, with undo and configurable shortcuts. |
| 35. Color search fix | Included automatic branch colors in color searches, so `:sage` also finds automatically sage-colored nodes. |
| 36. AI subtree editing | Send the current subtree with instructions to add, edit, move, or remove nodes, preserving retained node IDs, properties, and connections. |
| 37. AI color operations | Included a compact Branch format reference and explicit and automatic node colors in AI context, with validated color updates and color-based deletion. |
| 38. AI modes | Added radio controls for fresh topic generation and subtree editing. Only node editor mode sends the existing tree. |
| 39. AI Assistant | Renamed the AI tab and made successful topic generation update the selected node’s name to the applied topic. |
| 40. Video nodes | Added YouTube and Vimeo links, saved thumbnail previews, and a larger embedded playback window. |
| 41. Paste to create child | Paste in the workspace to open a prefilled child form for video URLs, images, multiline or long text, and short text. |
| 42. Zoom shortcuts | Added Z followed by 10–100 to set a zoom percentage, and Cmd/Ctrl plus or minus to zoom in or out. |
| 43. Redo and About | Added visible Undo and Redo controls, plus an About box with the tree logo and author credit. |
| 44. AI web search | Enabled the Responses web_search tool in both AI modes and added saved, clickable source references to generated nodes. |
| 45. AI media nodes | Convert fetched video links to Video nodes and fetched image files to compressed, embedded Image nodes. |
| 46. AI source link handling | Normalize source URLs and Markdown links, resolve citation markers, and discard malformed citations so they do not block valid generated trees. |
| 47. Splice | Added S to remove a node and promote its children to its parent, preserving sibling order and supporting undo and redo. |
| 48. Focus | Added F to smoothly center the selected node at 100% zoom, with reduced-motion support. |
| 49. Smooth zoom and autosave | Animate zoom controls and save changes after each map action once a local file is assigned, including undo and redo. |
| 50. Optional autosave | Added a persistent Autosave switch under Settings → General, enabled by default. |
| 51. Animated layout changes | Smooth node movement and fades when creating, deleting, collapsing, expanding, and undoing map changes, with reduced-motion support. |
| 52. Sibling ordering | Added < and > to move the selected node backward or forward among siblings, with animation, autosave, undo, and redo. |
| 53. Connected node highlighting | Highlight directly connected nodes and their dotted connectors whenever a node is selected with mouse or keyboard. |
| 54. Stronger connection highlighting | Added a purple fill and glow for connected nodes and thicker connector lines, including selection via media controls. |
| 55. Subtle connection styling | Restored the original purple outline and connector emphasis after confirming the highlighting works. |
| 56. Node movement shortcut | Changed branch movement to Cmd + Shift + Arrow on Mac and Ctrl + Shift + Arrow on Windows/Linux. |
| 57. Multiple selection | Added Shift-click and Shift-arrow sibling ranges, with group coloring, deletion, and Cmd/Ctrl + Shift + Arrow movement. |
| 58. Copy and cut | Added subtree clipboard copy and paste, plus cut-and-paste movement replacing Reattach. Copies preserve node content and internal connectors. |
| 59. Copy and cut selections | Copy or cut all selected subtrees together, preserving their order and internal connectors and selecting the pasted roots as a group. |
| 60. Cousin selection | Extended Shift-click and Shift-arrow ranges across branches at the same depth, with safe group deletion across levels. |
| 61. Reordering selection guard | Disabled sibling reordering shortcuts and buttons while multiple nodes are selected. |
| 62. Selection depth guard | Reject multi-selection across different depths and display “Multi-select is not allowed for non-sibling or non-cousin”. |
| 63. Toggle selection | Added Cmd-click on Mac and Ctrl-click on Windows/Linux to add or remove individual sibling or cousin nodes from the selection. |
| 64. Edit selection guard | Disabled Edit shortcuts, double-click editing, and the sidebar Edit button during multiple selection. |
| 65. Creation selection guard | Blocked child, sibling, rich-text, and symbol creation during multiple selection, including shortcuts and sidebar controls. |
| 66. Collapse selection guard | Disabled Collapse/Expand and its period shortcut during multiple selection. |
| 67. File Import nodes | Import PDF, Word, and Excel documents from a file picker or workspace drop. Files are copied to the imports folder beside the map and opened in the default external application. |
| 68. Extract slide or paper | Added optional document analysis, enabled for PDF and PPT/PPTX imports. Slide decks become per-slide branches, while scientific documents receive six sequential analysis phases with saved intermediate results. |
| 69. AI Query | Moved AI tree editing to Q. Added an editable document description, Learn for graph and hierarchy inference, and validated select/delete/collapse/create/color query operations. |

## Document extraction

In the **File** tab, extraction is enabled automatically for PDF, PPT, and PPTX files. Set your OpenAI API key in Settings first. The selected document is uploaded to OpenAI for analysis when you click Apply.

Slide decks produce one branch per slide in order. Scientific papers, theses, and dissertations produce six branches covering problem and motivation, related work, method, experimental setup, results, and conclusion with limitations. Summaries refer to page or slide numbers and mark missing details as “Not reported.”

Each extraction creates an `imports/analysis-…` folder beside the saved .branch document. It contains classification.json, phase-1.json through phase-6.json for scientific work or slides.json for decks, tree.json, analysis.branch, and a processing manifest. Failed runs retain completed intermediate phases for inspection. Applying an extraction again replaces the file node’s descendants after successful analysis. Undo restores the previous subtree.

The current extractor accepts documents smaller than 49 MB and uses up to 499 nodes within the remaining map capacity. PowerPoint inputs are analyzed as text, so PDF export is preferable when charts or diagrams carry essential information. The uploaded API file is deleted after processing.

## AI Query

Press **Q** or choose **AI Query** in the sidebar. The **Conversation** tab shows your messages and AI replies. Successful exchanges save with the map and reopen with it. Follow-ups use recent complete exchanges, up to 24,000 characters of conversation context.

Ask questions about the map or give instructions such as “select students which graduated from UK,” “delete amber nodes,” “collapse universities,” or “create a Notes child under each student.” Query conditions can follow relationships across the map, including collapsed branches. Selection queries highlight their matches and reveal collapsed ancestors. Each exchange and its map changes apply as one undoable action.

The **Description** tab holds an editable explanation of what the map represents. **Learn** infers entity categories and relationships from node text, hierarchy, and dotted connector captions. The description saves with the map. A missing description is learned automatically before the first message.

AI Assistant in the node form now focuses on generating a new topic tree. Tree queries and edits use **AI Query**. Both use the API key from Settings, and AI Query sends the map’s node text, hierarchy, colors, and connector captions to OpenAI.
| 70. Saved canvas view | Store zoom and canvas x/y position in the document and restore them when reopening. View changes participate in autosave. |
| 71. Multi-selection relations | Highlight dotted connectors and connected endpoints for every selected node. |

AI Query first plans a sequence of object-selection steps. Each step is a separate LLM request using earlier results, followed by a final validated action request. The Query form displays the plan, current step, and match counts.

| 72. Planned AI queries | Plan the query, resolve objects through separate dependent LLM calls, show per-step match counts, and constrain final actions to resolved targets. |

| 73. Query category boundaries | Resolve the requested entity category and hierarchy depth before filtering. Exclude year/country evidence nodes from person selections and reject cross-depth AI multi-selections. |

| 74. Complete numeric query matching | Derive category members from hierarchy, evaluate planned numeric conditions locally, and use the resolved set directly for selection queries. |

| 75. Recent maps | Added a persistent Recents list of the last 25 .branch files, with direct reopening and full paths to distinguish matching filenames. |

| 76. Searchable Recents | Raised recent-file history to 100 maps and added live, case-insensitive filename/path search. Enter opens the first match. |

| 77. Welcome map | Replaced the Studio project sample with a compact welcome map covering creation, editing, navigation, styling, local saving, and PDF export. |

| 78. AI welcome features | Added API key setup, topic generation, AI Query, and slide/paper extraction to the welcome map. |

| 79. Wider File Import form | Expanded the dialog, added viewport-height scrolling, and aligned the extraction checkbox with its label. |

| 80. Adjacent sibling insertion | Enter now inserts a new sibling immediately after the current node in sibling order. |

| 81. Document-local imports | Store imported files and extraction analyses beside the .branch file. First Save and Save As copy required attachments to the destination imports folder, with compatibility for older app-data imports. |

| 82. Branch map imports | File Import accepts .branch files. Extract imports the complete tree, colors, formatting, connectors, and drawings locally. Without extraction, a link displays the map root text and opens the copied map inside Branch3. Back restores the previous document, view, selection, and undo history. Linked maps and their attachments travel with the imports folder. |

| 83. Linked map navigation | Moved Back to the bottom-left status row and added Forward. Navigation starts when opening linked Branch maps, preserves document edits, view, selection, and undo history, and resets on ordinary New/Open. Opening another link clears forward history. |

| 84. Extracted map layout and navigation visibility | Automatically relayout the combined tree after Branch extraction, resetting manual offsets and fitting the result. Undo restores the previous layout. Show Back/Forward only for documents with linked maps or an active linked-map navigation history. |

| 85. Multi-node Connect | Select multiple nodes, press C, choose one destination, then press Enter. An optional shared caption applies to new connections. Existing pairs toggle off, self-connections are skipped, and the batch supports one-step undo/redo. |

| 86. Connect outline fix | Prevent inactive connection state from toggling dotted outlines on nodes when opening maps or updating selection. Only active Connect sources and cut nodes receive pending outlines. |

| 87. Many-to-many Connect | Capture the selected source nodes with C, then select one or more destinations and press Enter. Apply the Cartesian product of source/destination pairs with an optional shared caption. Reject any overlap between groups without changing connections. Existing pairs toggle off; the batch supports one-step undo/redo. |

| 88. Node relation panel | Show the current node’s direct child count and connector relation count beside the total node count. R toggles a panel listing connected nodes and connector captions; clicking a relation selects and focuses it at 100%, expanding collapsed ancestors when necessary. The shortcut is customizable in Keyboard Preferences. |

| 89. Relation batch editing | Select relation rows with checkboxes, then use Edit label or Delete at the top of the panel. One shared optional label applies to all checked relations, and Delete removes only the selected connectors. Both actions support batch undo/redo. Node names still focus related nodes. |

| 90. Relation panel shortcuts | Added Connect next to Delete, invoking the same action as C, and a Select all link beside the selection count to check every relation of the current node. |

| 91. Reusable relation labels | Added Deselect beside Select all. Both connector creation and relation editing offer editable dropdown suggestions from current and previously used labels, remembering new labels locally. Relation rows display checkbox, optional relation label, then connected node name. |

| 92. Multi-selection relation union | Show the union of all connections touching selected nodes, with a compact names/count heading and source context on each relation. Each connection appears once, including connections inside the selection. Select all, Deselect, Edit label, Delete, and Connect work with the selected group; shared endpoints remain independently editable relations. |

| 93. Add Parent | P opens Add Parent in the node form. Insert one immediate parent around the selected node(s), including a new root when appropriate. Multiple branches use their nearest common ancestor; selected nodes become direct children while their unselected descendants and connectors remain intact. Includes sidebar action, customizable shortcut, and undo/redo. |

| 94. Complete relationship query matching | Add current hierarchy depths and adjacency facts to AI Query context, prioritize current graph structure over stale descriptions, and resolve direct relationship predicates into endpoint IDs and exact connector labels. Enumerate all matching category members locally for complete graph/numeric filters instead of trusting incomplete AI ID lists; preserve step-based handling for complex queries. |

| 95. Hierarchy-scoped AI queries | Resolve explicit parent/descendant constraints locally and derive direct-child depth from current topology. Queries for countries under European exclude the Country branch’s other regions and countries. Verified against the supplied map with all five European countries returned in a live query. |

| 96. Hierarchy-first graph semantics | Define parent-child links as transitive is-a/part-of membership and connectors as optionally labeled associations. Share these rules with Learn, AI Query, and topic-generation prompts. Expand hierarchical destination categories locally before testing actual connectors, keeping result-node scope separate from endpoint scope. Verified European study destinations select five people in the supplied map. |

| 97. Verified negative graph queries | Add explicit negated relationship conditions for never/not/without queries. Evaluate supported hierarchy, relationship, and numeric filters locally after AI planning, replacing unreliable intermediate AI ID lists with graph-verified stages and counts. Verified the exact European-graduation exclusion query returns 12 people. Added offline regression coverage with `npm test`. |

| 98. Arithmetic tools for AI Query | Add real maximum, minimum, and average function calls over graph-derived numeric values. Read each category member’s own label, numeric ancestors, or linked numeric nodes such as masuk entry years. Calculate locally, preserve tied extrema, report missing/ambiguous data, and average per entity. Questions stay read-only; explicit extrema selections select all tied matches. Entry year can serve as an explicitly labeled age proxy. Verified all three tools live and added regression tests. |

| 99. Bounded generated notes | Enforce the 500-character AI note limit and 120-character node label limit in the structured response schema, rather than relying only on prompt instructions. Ask Medium timelines to use separate short notes and count note length consistently for Unicode. Reproduced the Habibie topic’s 3,220-character failure, then verified Medium and image-capable In-depth generation live. |

| 100. Reliable depth and image generation | Use depth-specific response schemas so Shallow can only produce labels and Medium only flat notes. Require web search for In-depth media topics and request exact source pages instead of invented image paths. Resolve preview images from source pages, support public IPv4/IPv6 with validated/pinned addresses and redirect checks, preserve wrapped source URLs, and cache repeated downloads. Failed images retain a visible unavailable note and source links instead of aborting the whole tree. Verified the Habibie topic with Shallow generation, real image downloads, desktop resizing/embedding, fallback, and undo. |

| 101. Caption-specific generated photos | Stop attaching the entire search citation list to each image. Resolve media sources per caption/event/year, reject unrelated working fallbacks and conflicting years, and match gallery image captions rather than always choosing the page preview. Include the caption in download cache keys and prevent identical embedded image data from being reused for different timeline nodes. Record the selected source and actual image URL first; retain links when a distinct photo cannot be verified. |

| 102. Per-node article photo resolution | Prefer each image node’s single explicit source article over a recycled direct image URL, and resolve that article’s own preview when gallery captions do not identify a different photo. Retain duplicate detection and private-address protections. Verified against habibie factor2.branch: five distinct photos downloaded, resized, embedded, and rendered; included a standalone sample map under outputs. |

## Unreleased changes

### Layout and navigation

- Added **Radial** and **Packed Radial** layouts with circular nodes and straight tree links. Packed Radial places nodes around their parents without fixed rings.
- Added **Packed Balanced**, which arranges sibling groups in near-square grids on both sides of the root.
- Added **Cmd/Ctrl + Up/Down** to visit the parent or first child, and **Cmd/Ctrl + Left/Right** to visit the previous or next sibling.
- Added **Cmd/Ctrl + [** and **Cmd/Ctrl + ]** for node-visit history. This history is separate from linked-map navigation. Visiting a new node after going back clears the forward history.
- Added trackpad pinch-to-zoom on the workspace. The sidebar can collapse to free canvas space.
- Raised the map limit to 8,000 nodes. AI Query still has a separate 500-node limit.

### Editing and calculation

- **Add Parent (P)** inserts a parent above the selection. **Number children (N)** offers Arabic numerals, Roman numerals, and letters that follow sibling order.
- **Mark selection (M)** draws a coloured, labelled outline. **Groups (G)** lets you edit labels and colours, remove members through chips, and add members directly from the canvas. Group outlines stay connected and omit interior holes.
- Multi-select works across levels, and font-size changes apply to every selected node. Cut, Copy, and Collapse / Expand require a same-level selection.
- The node editor has a floating **Insert symbol** picker and a **Links** tab for editing source URLs.
- **Math Operator** nodes evaluate direct children, including nested calculations. Operators include sum, product, division, subtraction, average, minimum, and maximum. Results recalculate automatically and invalid results display `ERR`. MIN and MAX highlight all direct children tied for the result.
- **Lookup References (L)** registers `.branch` files. Applying a **Lookup** node replaces its children with copies of all exact, case-sensitive title matches and their descendants.

### AI and files

- AI generation offers Shallow, Medium, and In-depth output, with a choice of topic-only or whole-tree context.
- AI Query saves conversations with the map, uses recent exchanges for follow-ups, and evaluates supported numeric and relationship filters locally.
- File nodes support slide and academic-paper extraction, plus linked or extracted `.branch` maps. Imported files and lookup references travel with the map's `imports` folder.
- Generated image nodes prefer sources specific to their caption and retain source links when an image is unavailable.
