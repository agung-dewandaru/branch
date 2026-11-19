# Branch3

Branch is an Electron desktop mind mapper. It opens with an editable sample map. Use **New** to start with a single central node.

## What Branch can do

- **Edit the tree with the keyboard.** Create child and sibling nodes, edit labels, move or reattach branches, and undo or redo changes.
- **Style individual nodes.** The **Node properties** sidebar offers color tags, font families, and font sizes. Rich-text nodes have a title and a body with bold, italic, underline, and bulleted or numbered lists.
- **Navigate the canvas.** Drag the background to pan, use the zoom controls, and search visible node labels and rich-text bodies. Switch between balanced, left-to-right, and top-to-bottom layouts.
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
| Move the selected branch | Shift + arrow keys |
| Reattach a branch | R, select the new parent, then R or Enter |
| Connect or disconnect two nodes | C, select the destination, then Enter |
| Collapse or expand children | . (period) |
| Show root only | 1 |
| Show root and children | 2 |
| Show root, children, and grandchildren | 3 |
| Cancel reattachment or connector selection | Esc |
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

Choose Balanced, Left to right, or Top to bottom in the sidebar. **Apply layout** resets manual positions using the selected layout. Undo restores the previous positions.

Branch saves editable maps locally as `.branch` files. **Export PDF** creates a single A4 landscape page fitted to the visible map. Maps support up to 500 nodes and labels up to 120 characters.

Open **Settings → Keyboard Preferences**, select a shortcut, and press the key combination you want. **Save settings** applies your changes immediately and remembers them across launches. **Restore defaults** resets your choices after you save. Use **Settings → Appearance → Night mode** to switch the interface theme. Branch remembers your choice. PDF exports use a light background.

Built-in bindings are defined in `keymap.js`. Each action accepts a list of bindings. Use `Mod` for Command on macOS and Ctrl on Windows/Linux, or `Ctrl` for the physical Control key on all platforms.

To add a dotted connector, select a source node and press **C**. Select the destination with the arrow keys or mouse and press **Enter**. Enter an optional caption to display beside the dotted line, then select **Connect**. Repeat the sequence from either endpoint to remove an existing connector. Press **Esc** to cancel. Connectors save with the map and appear in PDF exports.

Press **.** on a node to collapse its descendants. Each dot represents an immediate child. Press **.** again to expand it. Folded branches stay folded when reopened, and search and PDF export use the visible map.

On launch, Branch reopens the last map you successfully opened or saved. If it is unavailable, Branch starts with the sample map.

Press **D** to draw on the canvas. Use the drawing panel to set the color and thickness of the next stroke. Press **D** again, **Esc**, or **Done** to return to the map. Each stroke can be undone. Drawings save with the map and appear in PDFs.

The three child creation shortcuts open one form on their corresponding tab. To convert an existing node, press **E**, choose another tab, and apply the change. The name and branch relationships are preserved. Rich-text content and symbol choices remain saved when another tab is active. Switch back to show them again.

## AI Assistant

Add your OpenAI API key under **Settings → AI**. Open **Add child**, choose **AI Generator**, enter a topic, and click **Apply**. You can also press **E** on an existing node and choose **AI Generator** to edit the saved topic. The first time, it defaults to the node’s name. Applying from Edit or regenerating replaces the existing descendants after the new tree is ready. Branch sends the topic to OpenAI and pauses editing while it waits. The generated tree is inserted beneath the selected node, with up to five levels and at most 60 new nodes per request, subject to the map's 500-node limit. Undo removes the whole generated tree in one step.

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
