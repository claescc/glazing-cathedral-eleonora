/* Shared source-reading paths. Titles and passages remain attributed to a book. */
(() => {
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // Short, visually checked teaching notes complement the full source reader.
  const learning = document.getElementById('path');
  if (learning) {
    const note = document.createElement('article');
    note.id = 'carving-clay-readiness';
    note.className = 'knowledge-paths';
    note.innerHTML = `<h3>Carving: match the clay stage to the cut</h3>
      <p>Hilda Carr distinguishes two working points within leather-hard clay:</p>
      <ul><li><strong>Sgraffito:</strong> work toward the drier end, before bone dry, to remove the slip layer rather than cut deeply into the body.</li>
      <li><strong>Faceting:</strong> work toward the softer end, with slight tackiness, so a larger tool can remove sections of clay.</li></ul>
      <p>The useful question is therefore which cut you are making, rather than whether the piece has reached one universal carving stage.</p>
      <h4>Read the cut: three clues to readiness</h4>
      <ul><li><strong>Too wet:</strong> removed clay clings to the piece and the cut is untidy; handling can distort the form. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=13#source-library">Carr’s example, PDF page 13</a>.</li>
      <li><strong>Too dry:</strong> the tool scratches instead of slicing, and the extra force risks cracking or distortion. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=15#source-library">Carr’s example, PDF page 15</a>.</li>
      <li><strong>Suitable for the cut:</strong> the tool moves smoothly and the removed clay separates readily. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=16#source-library">Carr’s example, PDF page 16</a>.</li></ul>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, 2020, Chapter One: Basics, “The State of Clay”, PDF pages 9, 13, 15 and 16. Printed page numbers are not established for these supplied pages. Publication details verified on PDF page 411, 25 November 2026. Original explanation based on the source; source pages visually checked 21 and 22 November 2026.</p>
      <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=9#source-library">Read Carr’s source page →</a>`;
    learning.append(note);
    const tools = document.createElement('article');
    tools.id = 'carving-tool-sampler';
    tools.className = 'knowledge-paths';
    tools.innerHTML = `<h3>Choose the carving tool by the mark</h3>
      <p>Carr associates loop tools with fluting, texture and angular cuts; a flexible steel rib with broader scraping and shallow curves on drier clay; and a ball-tipped sgraffito tool with fine lines. A scoop tool offers broader scraping with its side and detail with its point.</p>
      <p>Her sampler exercise uses a slab allowed to firm slightly: compare a tool’s different faces, lighter and heavier pressure, free movement and a straightedge. This lets you compare the marks before committing them to a finished form.</p>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, 2020, Chapter One: Basics, “Tools for Carving”, PDF pages 17 and 18. Original synthesis; both source pages visually checked 23 November 2026. Printed page numbers are not established here. Publication details verified on PDF page 411, 25 November 2026.</p>
      <p><a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=17#source-library">Read the sampler exercise, PDF page 17 →</a> · <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=18#source-library">Read Carr’s tool descriptions, PDF page 18 →</a></p>`;
    learning.append(tools);
    const forming = document.createElement('article');
    forming.id = 'carving-forming-allowance';
    forming.className = 'knowledge-paths';
    forming.innerHTML = `<h3>Plan the form before you carve</h3>
      <p>Carr’s forming advice is to leave material for the planned cuts: allow “extra thickness in your walls” because carving can remove substantial sections of clay. This passage gives no universal wall-thickness measurement. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=20#source-library">Forming, PDF page 20 →</a></p>
      <ul><li><strong>Wheel-thrown forms:</strong> rotation can become part of the carving process, adding movement to the marks. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=21#source-library">Throwing, PDF page 21 →</a>.</li>
      <li><strong>Slab-built forms:</strong> the surface can be worked flat before assembly. Carr’s example rolls a slab over a design carved into linoleum, contrasting this route with a thrown form. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=22#source-library">Hand-building, PDF page 22 →</a>.</li></ul>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, Chapter One: Basics, “Forming”, “Throwing” and “Hand-building”, PDF pages 20–22. Short quotation and original synthesis; source pages visually checked 25 November 2026. Printed page numbers are not established for these supplied pages. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(forming);
    const methods = document.createElement('article');
    methods.id = 'carving-forming-methods';
    methods.className = 'knowledge-paths';
    methods.innerHTML = `<h3>Match carving to the forming method</h3>
      <ul><li><strong>Pinched forms:</strong> Carr suggests letting freer carving complement the irregular character of a pinch pot. This is presented as her design advice. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=23#source-library">Pinching, PDF page 23 →</a>.</li>
      <li><strong>Slip-cast forms:</strong> successive layers of differently coloured casting slip can become part of the decoration: carving exposes the underlying colours. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=24#source-library">Slip-casting, PDF page 24 →</a>.</li>
      <li><strong>Mould-supported forms:</strong> a concave slump mould supports the clay while leaving the inside accessible; clay placed over a convex hump mould leaves the outside accessible. Choose the support with the surface you want to work on in mind. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=25#source-library">Slump-molding, PDF page 25 →</a>.</li></ul>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, Chapter One: Basics, “Pinching”, “Slip-casting” and “Slump-molding”, PDF pages 23–25. Original synthesis; source pages visually checked 26 November 2026. Printed page numbers are not established for these supplied pages. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(methods);
    const grooves = document.createElement('article');
    grooves.id = 'carving-combing-and-inlay';
    grooves.className = 'knowledge-paths';
    grooves.innerHTML = `<h3>Grooves for texture or for coloured inlay</h3>
      <p>Carr’s technique overview gives narrow grooves two different roles:</p>
      <ul><li><strong>Combing:</strong> a toothed tool makes “narrow, parallel grooves” that become the surface texture. Carr keeps the pot on the wheel to help her make accurate lines. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=32#source-library">Combing, PDF page 32 →</a>.</li>
      <li><strong>Slip inlay:</strong> a fine tool cuts channels to receive coloured slip. Carr’s sequence lets the slip harden before scraping away the surplus to reveal the pattern. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=35#source-library">Inlaying, PDF page 35 →</a>.</li></ul>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Key Techniques”, “Combing” and “Inlaying”, PDF pages 32 and 35. Short quotation and original synthesis; source pages visually checked 27 November 2026. Printed page numbers are not established for these supplied pages. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(grooves);
    const sequence = document.createElement('article');
    sequence.id = 'carving-before-expansion';
    sequence.className = 'knowledge-paths';
    sequence.innerHTML = `<h3>Stretch the carved line or cut a flat face</h3>
      <p>Carr’s technique overview distinguishes two ways of changing a thrown form:</p>
      <ul><li><strong>Carve, then expand:</strong> in her midway-throwing method, the design is cut into a freshly thrown cylinder before its sides are pushed outward. Expanding the form stretches and distorts the carved lines. Carr points to her Bellied Bowl project. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=37#source-library">Midway throwing, PDF page 37 →</a>.</li>
      <li><strong>Slice flat faces:</strong> faceting uses a wire or knife to remove flat strips. Carr distinguishes the effects of straight and wavy wires and points to her Faceted Jug project. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=40#source-library">Faceting, PDF page 40 →</a>.</li></ul>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Key Techniques”, “Midway Throwing” and “Faceting”, PDF pages 37 and 40. Original synthesis; both source pages visually checked 28 November 2026. Printed page numbers are not established for these supplied pages. These are technique overviews; the linked pages identify their corresponding projects. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(sequence);
    const removal = document.createElement('article');
    removal.id = 'carving-body-or-slip';
    removal.className = 'knowledge-paths';
    removal.innerHTML = `<h3>Shape the clay body or reveal the colour beneath</h3>
      <p>Carr’s next two technique overviews distinguish what the tool removes:</p>
      <ul><li><strong>Fettling:</strong> trim the clay itself with a knife. Her example cuts faces into a curved form, changing its shape, and links to the Fettled Hanging Planter project. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=41#source-library">Fettling, PDF page 41 →</a>.</li>
      <li><strong>Sgraffito:</strong> remove parts of a coloured-slip coating so the underlying clay becomes visible. Carr links this surface treatment to her Sgraffito Vase and Sgraffito Serving Plate projects. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=42#source-library">Sgraffito, PDF page 42 →</a>.</li></ul>
      <p>Compare sgraffito with <a href="#carving-combing-and-inlay">the earlier slip-inlay note</a>: one reveals the body by removing slip; the other adds slip to cut channels. This distinction helps you choose the operation for the intended colour effect.</p>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Key Techniques”, “Fettling” and “Sgraffito”, PDF pages 41–42; inlay comparison refers to PDF page 35 in the linked note. Original synthesis; pages 41–43 visually checked 30 November 2026. Printed page numbers are not established for these supplied pages. These are technique overviews, not complete project instructions. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(removal);
    const glazing = document.createElement('article');
    glazing.id = 'carving-glaze-visibility';
    glazing.className = 'knowledge-paths';
    glazing.innerHTML = `<h3>Choose a glaze by what it reveals</h3>
      <p>Carr treats glazing as a way to support the carving. Her notes and sample captions distinguish these effects:</p>
      <ul><li><strong>Slip colour:</strong> Carr suggests transparent glaze over sgraffito or inlay. Her sample caption identifies a matt transparent coating over coloured slip: a source example of a matt finish with visible slip colour. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=47#source-library">Slip-colour example, PDF page 47 →</a>.</li>
      <li><strong>Raised detail:</strong> the white example is identified as translucent and matt, with glaze breaking over the relief. Carr also proposes pooling in recesses as another way to emphasise texture. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=46#source-library">Relief example, PDF page 46 →</a> · <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=44#source-library">Glazing notes, PDF page 44 →</a>.</li>
      <li><strong>Body and lower layers:</strong> one caption identifies iron flecks visible through white glaze; another identifies copper slip and translucent white glaze over speckled black clay. These are attributed examples, not glaze formulas. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=48#source-library">Body-fleck example, PDF page 48 →</a> · <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=49#source-library">Layered example, PDF page 49 →</a>.</li></ul>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Notes on Glazing” and sample captions, PDF pages 44 and 46–49. Original synthesis; source pages visually checked 1 December 2026. Material and finish descriptions come from Carr’s text and captions. Printed page numbers are not established for these supplied pages. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(glazing);
    const coverage = document.createElement('article');
    coverage.id = 'carving-glaze-coverage';
    coverage.className = 'knowledge-paths';
    coverage.innerHTML = `<h3>Read the surface: coverage, bare clay and pooling</h3>
      <p>Carr’s final glazing samples distinguish three treatments of carved surfaces:</p>
      <ul><li><strong>Contrast with the body:</strong> her gloss-white example is captioned as contrasting with black clay. The body colour is part of the surface effect. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=50#source-library">White-on-black sample, PDF page 50 →</a>.</li>
      <li><strong>Leave the surface bare:</strong> the next sample is identified as raw, unglazed clay. Read it as an example of the clay surface itself; the caption does not establish a fired result. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=51#source-library">Unglazed sample, PDF page 51 →</a>.</li>
      <li><strong>Collect glaze in the cuts:</strong> Carr identifies a diluted white glaze built up in multiple coats and pooling in the carved depressions. This adds an application example to <a href="#carving-glaze-visibility">the earlier note about emphasising recesses</a>. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=52#source-library">Pooling sample, PDF page 52 →</a>.</li></ul>
      <p>These are separate captioned samples. Carr supplies no glaze formula, dilution ratio or coat count on these pages.</p>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, glazing sample captions, PDF pages 50–52. Original synthesis; source pages visually checked 3 December 2026. Printed page numbers and an edition number are not established for these supplied pages. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(coverage);

    const tile = document.createElement('article');
    tile.id = 'carving-tile-handling';
    tile.className = 'knowledge-paths';
    tile.innerHTML = `<h3>Carved tiles: support the slab and plan the quiet areas</h3>
      <p>In her Geometric Carved Tile project, Carr connects preparation with the way a flat piece dries and the way several tiles read together.</p>
      <ul><li><strong>Choose the clay for the form:</strong> Carr recommends a body intended for hand-building because flat tiles can warp. This is her project-specific material choice. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=54#source-library">Clay choice, PDF page 54 →</a>.</li>
      <li><strong>Move the support, rather than peeling the slab:</strong> roll on a board that can be moved with the clay still on it. Carr advises keeping handling to a minimum during drying and drying slowly beneath plastic. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=54#source-library">Handling and drying, PDF page 54 →</a>.</li>
      <li><strong>Design the uncarved area too:</strong> Carr uses plain portions to give a group of tiles visual structure. Her example combines carved and plain areas with glazed and unglazed surfaces; the caption leaves that combination to the maker. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=56#source-library">Composition example, PDF page 56 →</a>.</li></ul>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Geometric Carved Tile”, PDF pages 53–56. Original synthesis; source pages visually checked 4 December 2026. This note covers preparation and composition, not the complete project procedure. Printed page numbers and an edition number are not established for these supplied pages. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(tile);

    const template = document.createElement('article');
    template.id = 'carving-tile-template';
    template.className = 'knowledge-paths';
    template.innerHTML = `<h3>Carved tiles: separate the outline from the slab thickness</h3>
      <p>Carr begins her Geometric Carved Tile with two separate preparations: a cardboard template defines the outline, while guides establish the clay slab’s thickness.</p>
      <ul><li><strong>Establish the outline on card:</strong> draw a circle, then use the unchanged compass opening to mark six points around it. Join the marks with straight edges to make the hexagonal template. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=57#source-library">Compass layout, PDF pages 57–58 →</a>; <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=59#source-library">Hexagonal outline, PDF page 59 →</a>.</li>
      <li><strong>Control the slab separately:</strong> for this project, Carr specifies a slab 1.25 cm thick, rolled in multiple directions with a rolling pin and guides, or prepared with a slab roller. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=60#source-library">Slab preparation, PDF page 60 →</a>.</li></ul>
      <p>Read this alongside the earlier note on <a href="#carving-tile-handling">supporting the slab during handling and drying</a>.</p>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Geometric Carved Tile”, Forming, PDF pages 57–60. Original synthesis; these source pages and the project-specific thickness were visually checked 5 December 2026. This note covers template construction and initial slab preparation. Printed page numbers and an edition number are not established for these supplied pages. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(template);

    const cutting = document.createElement('article');
    cutting.id = 'carving-tile-cutting';
    cutting.className = 'knowledge-paths';
    cutting.innerHTML = `<h3>Carved tiles: cut the outline, then support the carving edge</h3>
      <p>In Carr’s Geometric Carved Tile, shaping the slab and carving its pattern happen at different stages. The template establishes the boundary before the leather-hard carving begins.</p>
      <ul><li><strong>Prepare the surface before cutting:</strong> Carr uses a rubber rib to compress and smooth the rolled slab. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=61#source-library">Surface preparation, PDF page 61 →</a>.</li>
      <li><strong>Transfer the template to clay:</strong> the card lies on the slab while a potter’s knife and straightedge define the tile’s outline. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=62#source-library">Cutting the outline, PDF page 62 →</a>.</li>
      <li><strong>Lay out the pattern lightly:</strong> a faint line crosses the hexagon’s centre; a second divides one half into two regions. These guide the subsequent carving. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=63#source-library">Pattern divisions, PDF page 63 →</a>.</li>
      <li><strong>Pair the cut with edge support:</strong> Carr waits for leather-hard clay, follows the marked layout with a loop tool, and braces the tile edge with her thumb while carving. She presents that support as a way to reduce edge chipping. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=64#source-library">Carving and edge support, PDF page 64 →</a>.</li></ul>
      <p>Continue from the earlier <a href="#carving-tile-template">template and slab-preparation note</a>. This is Carr’s project sequence, not a complete tile-making or finishing procedure.</p>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Geometric Carved Tile”, Forming and Carving, PDF pages 61–64. Original synthesis; source pages visually checked 6 December 2026. Printed page numbers and an edition number are not established for these supplied pages. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(cutting);

    const finishing = document.createElement('article');
    finishing.id = 'carving-tile-finishing';
    finishing.className = 'knowledge-paths';
    finishing.innerHTML = `<h3>Carved tiles: soften the cut, then explore the arrangement</h3>
      <p>Carr’s Geometric Carved Tile separates the marks cut into one tile from the pattern made by arranging several tiles.</p>
      <ul><li><strong>Smooth after carving:</strong> Carr follows the loop-tool carving with a sponge over the carved lines and the tile’s edges. This is a separate surface-refining step after the cuts. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=66#source-library">Sponging the lines and edges, PDF page 66 →</a>.</li>
      <li><strong>Compose with orientation:</strong> Carr shows several tiles together and proposes rotating them to vary the overall pattern. The arrangement changes how the carved and plain regions meet, without requiring a different carved design on every tile. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=68#source-library">Multiple-tile arrangement, PDF page 68 →</a>.</li></ul>
      <p>Read this after <a href="#carving-tile-cutting">cutting the outline and supporting the carving edge</a>. These are two selected project observations, not a complete drying, firing or finishing schedule.</p>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Geometric Carved Tile”, PDF pages 66 and 68. Original synthesis; these source pages and the intervening project pages were visually checked 7 December 2026. Printed page numbers and an edition number are not established for these supplied pages. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(finishing);

    const patternTests = document.createElement('article');
    patternTests.id = 'carving-sgraffito-pattern-tests';
    patternTests.className = 'knowledge-paths';
    patternTests.innerHTML = `<h3>Sgraffito: test the pattern on slip-coated tiles</h3>
      <p>In her Sgraffito Vase project, Carr develops the surface design before committing it to the vessel. Her preparation connects a colour contrast with a series of small pattern trials.</p>
      <ul><li><strong>Choose what the cut will reveal:</strong> Carr’s example uses blue slip over smooth white stoneware. Carving through the coloured surface exposes the contrasting clay beneath. This is the project’s material pairing, not a slip or glaze recipe. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=70#source-library">Project introduction and colour contrast, PDF page 70 →</a>.</li>
      <li><strong>Compare patterns before decorating the vase:</strong> Carr experiments on several tiles, each coated with coloured slip. Her illustrated trials place different arrangements of repeated cuts side by side, so the pattern can be explored on a small surface first. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=71#source-library">Pattern trials on slip-coated tiles, PDF page 71 →</a>.</li></ul>
      <p>Read this alongside the earlier <a href="#carving-clay-readiness">carving-readiness note</a>. These pages introduce the design preparation; they do not establish a complete forming, carving or firing procedure.</p>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Sgraffito Vase”, PDF pages 70–71. Original synthesis; source pages visually checked 8 December 2026. Printed page numbers and an edition number are not established for these supplied pages. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(patternTests);

    const vaseForm = document.createElement('article');
    vaseForm.id = 'carving-sgraffito-vase-form';
    vaseForm.className = 'knowledge-paths';
    vaseForm.innerHTML = `<h3>Sgraffito vase: prepare a straight, smooth surface for slip</h3>
      <p>After the <a href="#carving-sgraffito-pattern-tests">slip-coated pattern trials</a>, Carr’s Sgraffito Vase project turns to the cylinder that will carry the decoration.</p>
      <ul><li><strong>Establish the base before raising the walls:</strong> Carr centres the clay, opens it with her thumbs and widens the base before pulling the cylinder upward. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=73#source-library">Centring, PDF page 73 →</a>; <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=74#source-library">Opening the base, PDF page 74 →</a>.</li>
      <li><strong>Control the profile while pulling:</strong> Carr applies greater pressure on the outside as she raises the walls to limit outward flaring, then straightens the cylinder at its intended height. This is her approach for the straight-sided form in this project. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=75#source-library">Raising and straightening the walls, PDF page 75 →</a>.</li>
      <li><strong>Prepare the surface that will receive slip:</strong> Carr removes throwing ridges and bumps with a wooden rib. In this sequence, smoothing prepares the outside of the cylinder before the coloured slip is applied. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=75#source-library">Surface preparation, PDF page 75 →</a>.</li></ul>
      <p>These are selected forming observations. Slip application, carving and firing are later stages and are not supplied by this note.</p>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Sgraffito Vase”, “Forming”, PDF pages 73–75. Original synthesis; source pages visually checked 11 December 2026. Printed page numbers and an edition number are not established for these supplied pages. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(vaseForm);

    const vaseSlip = document.createElement('article');
    vaseSlip.id = 'carving-sgraffito-slip-layers';
    vaseSlip.className = 'knowledge-paths';
    vaseSlip.innerHTML = `<h3>Sgraffito vase: build an even slip layer without dragging</h3>
      <p>Carr’s next stages connect the leather-hard form with the coloured surface that will later be carved.</p>
      <ul><li><strong>Finish the base first:</strong> once the cylinder is leather-hard, Carr trims its underside and gives its lower edge a chamfer. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=76#source-library">Base trimming, PDF page 76 →</a>.</li>
      <li><strong>Support the cylinder for brushing:</strong> she dampens the wheel head and centres the leather-hard cylinder upright to hold it during slip application. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=77#source-library">Positioning for slip, PDF page 77 →</a>.</li>
      <li><strong>Let the brush carry the slip:</strong> Carr loads a flat brush generously, then brushes lightly up and down to obtain even coverage without dragging. Her project uses 2–3 coats, allowing each to become non-sticky before the next. This coat count belongs to her example, not every slip and clay combination. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=78#source-library">Brushing and drying between coats, PDF page 78 →</a>.</li></ul>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Sgraffito Vase”, PDF pages 76–78. Original synthesis; source pages visually checked 12 December 2026. Printed page numbers and an edition number are not established for these supplied pages. These observations do not supply a slip recipe, carving sequence or firing schedule. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(vaseSlip);

    const guidedCuts = document.createElement('article');
    guidedCuts.id = 'carving-sgraffito-guided-cuts';
    guidedCuts.className = 'knowledge-paths';
    guidedCuts.innerHTML = `<h3>Sgraffito vase: separate the slip border from the carved pattern</h3>
      <p>After the <a href="#carving-sgraffito-slip-layers">slip coats</a>, Carr refines their boundary before cutting the repeated decoration. Her Sgraffito Vase sequence treats these as separate operations.</p>
      <ul><li><strong>Define the edge of the coloured band:</strong> when the final slip coat is dry, Carr centres the pot on the wheel again and tidies the slip boundary with a loop tool. She identifies a flat-edged strip tool as another way to sharpen that edge. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=79#source-library">Refining the slip border, PDF page 79 →</a>.</li>
      <li><strong>Lay out the rows before cutting:</strong> Carr uses horizontal chalk guidelines made with a dressmakers’ hem-marking tool. A banding wheel lets her work around the vessel while following those guides. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=80#source-library">Carving guidelines, PDF page 80 →</a>.</li>
      <li><strong>Change the working direction to finish the cut:</strong> she uses the rounded end of a loop tool to cut through the slip, with a caution against cutting too deeply. Carr starts the upper part of each mark, then inverts the pot to finish it neatly from the other direction. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=81#source-library">Loop-tool cuts and turning the vessel, PDF page 81 →</a>.</li></ul>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Sgraffito Vase”, PDF pages 79–81. Original synthesis; source pages visually checked 13 December 2026. Printed page numbers and an edition number are not established for these supplied pages. These are selected project observations; they do not supply a complete finishing or firing procedure. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(guidedCuts);
    const finishTests = document.createElement('article');
    finishTests.id = 'carving-sgraffito-finish-tests';
    finishTests.className = 'knowledge-paths';
    finishTests.innerHTML = `<h3>Sgraffito finish tests: gloss can change the slip colour</h3>
      <p>The <a href="#carving-sgraffito-guided-cuts">carved slip pattern</a> is not the final colour decision. In her Sgraffito Vase finishing note, Carr describes using a simple transparent glaze for her own sgraffito work, then draws attention to a separate effect: a gloss glaze can make the slip look considerably darker.</p>
      <p>Her practical response is to compare combinations on test tiles before choosing the finish. Use the <a href="#carving-sgraffito-pattern-tests">earlier slip-coated pattern trials</a> as a starting point for deciding which surface to investigate; the finish still needs its own fired comparison. Transparency and the appearance of the slip under the finish are separate things to observe.</p>
      <p>This is Carr’s reported observation and testing advice, not a prediction that every gloss glaze darkens every slip. The note supplies no glaze formula, measured colour change or firing schedule.</p>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Sgraffito Vase”, “Finishes”, PDF page 82. Original synthesis; source page visually checked 15 December 2026. Printed page number and edition number are not established for this supplied page. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=82#source-library">Read the finishing note, PDF page 82 →</a> · <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(finishTests);
    const mouldSupport = document.createElement('article');
    mouldSupport.id = 'carving-bowl-mould-support';
    mouldSupport.className = 'knowledge-paths';
    mouldSupport.innerHTML = `<h3>Textured bowl: let the mould support the carving</h3>
      <p>In her Textured Bowl project, Carr keeps the formed clay in a plaster slump mould while carving. The mould supports the shape, and she describes the clay thickness as easier to judge when deciding how deeply to cut. This extends the <a href="#carving-forming-methods">earlier forming-method comparison</a>: support remains part of the decoration stage. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=87#source-library">Mould support and loop-tool trials, PDF page 87 →</a>.</p>
      <ul><li><strong>Try the marks before working on the bowl:</strong> Carr recommends tile trials with a loop tool, varying the tool size and how it meets the clay. The photograph on page 88 shows several textures; the accompanying bowl caption emphasises freehand marks rather than reproducing a precise layout. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=88#source-library">Texture trials, PDF page 88 →</a> · <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=89#source-library">Freehand texture, PDF page 89 →</a>.</li>
      <li><strong>Prepare the mould before the slab:</strong> Carr wipes the mould with a damp sponge and allows it to dry completely. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=90#source-library">Mould preparation, PDF page 90 →</a>.</li>
      <li><strong>Finish the face that will become inaccessible:</strong> before transferring the slab, Carr smooths its exposed face with a flexible rubber rib. This is the face that will rest against the plaster until the bowl is turned out. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=92#source-library">Preparing the mould-contact surface, PDF page 92 →</a>.</li></ul>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Textured Bowl”, PDF pages 87–90 and 92; context pages 86 and 91. Original synthesis; source pages visually checked 15 December 2026. These are selected project observations, not the complete bowl-making sequence. Page 91 prints inconsistent metric and imperial slab thicknesses; no corrected thickness is prescribed here. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=91#source-library">Inspect the thickness discrepancy, PDF page 91 →</a>.</p>`;
    learning.append(mouldSupport);
    const bowlTransfer = document.createElement('article');
    bowlTransfer.id = 'carving-bowl-transfer';
    bowlTransfer.className = 'knowledge-paths';
    bowlTransfer.innerHTML = `<h3>Textured bowl: transfer the slab without stretching it</h3>
      <p>After <a href="#carving-bowl-mould-support">preparing the mould-contact face</a>, Carr’s Textured Bowl sequence turns to fitting the slab into its plaster support. Transfer, seating and rim preparation happen before the leather-hard carving stage.</p>
      <ul><li><strong>Carry the slab with its support:</strong> Carr lifts the clay together with the canvas and supports it from below, limiting stretching as she turns it over into the mould. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=93#source-library">Canvas-supported transfer, PDF page 93 →</a>.</li>
      <li><strong>Seat the clay progressively:</strong> after taking away the canvas, she lifts the edges while working the slab into the curve from the middle towards the rim, taking care not to enclose air beneath it. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=94#source-library">Fitting the mould’s curve, PDF page 94 →</a>.</li>
      <li><strong>Trim after seating, then smooth:</strong> once the slab is fitted around the mould, Carr cuts away the surplus with a wire, identifying a bow wire as helpful for an even rim. She then smooths the exposed surface with a rubber rib and waits for leather-hard clay. Carr attributes quicker drying in this setup to moisture uptake by the plaster; the page gives no elapsed drying time. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=95#source-library">Rim trimming, PDF page 95 →</a> · <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=96#source-library">Smoothing and readiness, PDF page 96 →</a>.</li></ul>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Textured Bowl”, PDF pages 93–96. Original synthesis; source pages visually checked 16 December 2026. Printed page numbers and an edition number are not established for these supplied pages. These are selected forming observations, not the subsequent carving, finishing or firing sequence. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(bowlTransfer);
    const bowlPattern = document.createElement('article');
    bowlPattern.id = 'carving-bowl-pattern';
    bowlPattern.className = 'knowledge-paths';
    bowlPattern.innerHTML = `<h3>Textured bowl: build an off-centre carving pattern</h3>
      <p>With the <a href="#carving-bowl-transfer">slab fitted into its mould</a>, Carr’s Textured Bowl project develops a flowing surface rather than a precisely repeated motif.</p>
      <ul><li><strong>Choose where the marks begin:</strong> Carr starts her cuts at one point away from the bowl’s centre and works outwards, giving this example an asymmetrical composition. She places the mould on a banding wheel to turn the work. The small-area readiness trial on the same page connects with the <a href="#carving-clay-readiness">earlier clay-stage guidance</a>. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=97#source-library">Starting point and working support, PDF page 97 →</a>.</li>
      <li><strong>Develop texture across the form:</strong> Carr builds the marks progressively, prioritising surface interest over a regular repeat. At the rim she carries the cuts to the edge for the irregular edge treatment shown in this project. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=98#source-library">Building the texture, PDF page 98 →</a> · <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=99#source-library">Carving the rim, PDF page 99 →</a>.</li>
      <li><strong>Follow the marks when refining them:</strong> after clearing loose clay with a brush, Carr softens the cut edges with a damp sponge moving along the pattern. She then carefully releases the bowl from the mould and sponges the outside to refine surface imperfections. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=100#source-library">Refining the carved surface, PDF page 100 →</a> · <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=101#source-library">Releasing and smoothing the exterior, PDF page 101 →</a>.</li></ul>
      <p>Source: Hilda Carr, <cite>Carve Your Clay</cite>, Quarry Books, first published 2020, “Textured Bowl”, “Carving”, PDF pages 97–101. Original synthesis; source pages visually checked 17 December 2026. Printed page numbers and an edition number are not established for these supplied pages. These are selected project observations, not a general rim-design rule or a complete finishing and firing procedure. <a href="reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&amp;page=411#source-library">Publication details, PDF page 411 →</a>.</p>`;
    learning.append(bowlPattern);
    // Derive wayfinding from the rendered lessons so future additions cannot
    // silently fall outside the index. Reuse the shared contextual-link group.
    const sourceLessons = [...learning.querySelectorAll(':scope > article.knowledge-paths[id]')];
    const sourceIndex = document.createElement('nav');
    sourceIndex.id = 'sourceLessonIndex';
    sourceIndex.className = 'knowledge-paths';
    sourceIndex.setAttribute('aria-labelledby', 'sourceLessonIndexTitle');
    sourceIndex.innerHTML = `<h3 id="sourceLessonIndexTitle">Source-led studio lessons</h3><div class="section-jumps">${sourceLessons.map(article => `<a href="#${esc(article.id)}">${esc(article.querySelector('h3').textContent)}</a>`).join('')}</div>`;
    sourceLessons[0].before(sourceIndex);
    const lessonShortcuts = document.createElement('nav');
    lessonShortcuts.className = 'section-jumps';
    lessonShortcuts.setAttribute('aria-label', 'Learning sections');
    lessonShortcuts.innerHTML = '<a href="#chapterShelf">Eight chapters</a><a href="#sourceLessonIndex">Source-led studio lessons</a>';
    document.getElementById('chapterShelf').before(lessonShortcuts);





  }
  const names = {
    path: ['Theory and studio practice', 'Read the supplied books alongside the lessons.'],
    kiln: ['Kilns, heat and firing practice', 'Follow the firing guidance back to its source.'],
    materials: ['Materials and ceramic science', 'Study the supplied material and chemistry references.'],
    restoration: ['Repair, decoration and surface practice', 'Compare the methods and their original context.'],
    masters: ['Ceramic history and traditions', 'Explore the regional histories, archaeological studies and collection references.'],
    recipes: ['Glaze recipes and their context', 'Read the complete source context alongside the structured formulas.']
  };
  fetch('assets/library/expanded/knowledge-paths.json?v=20261108-linked-chapters').then(r => {
    if (!r.ok) throw Error('Source reading paths unavailable');
    return r.json();
  }).then(data => {
    for (const [room, [title, description]] of Object.entries(names)) {
      const host = document.getElementById(room);
      if (!host) continue;
      const section = document.createElement('div');
      section.className = 'knowledge-paths';
      section.innerHTML = `<h3>${title}</h3><p>${description}</p><details><summary>Explore ${data.rooms[room].length} supplied sources</summary><div class="reading-source-links">${data.rooms[room].map(b => `<article><h4>${esc(b.title)}</h4><p>${esc(b.author)}${b.author ? ' · ' : ''}${b.pages} pages in file</p>${b.entryChapter ? `<p>Chapter: ${esc(b.entryChapter)} · page ${b.entryPage} in file</p>` : ""}${b.passage ? `<blockquote>${esc(b.passage.text)}</blockquote><p>Source passage · page ${b.passage.page} in file</p>` : ''}<a href="reading.html?book=${encodeURIComponent(b.id)}&page=${b.entryPage || b.passage?.page || 1}#source-library">Read ${b.entryChapter ? "the chapter" : "the source"}${b.passage ? ' passage' : ''} →</a></article>`).join('')}</div></details>`;
      host.append(section);
    }
    const reading = document.getElementById('reading');
    const note = document.createElement('details');
    note.className = 'source-note';
    note.innerHTML = `<summary>Source coverage and outstanding work</summary><p>Text recognition is a finding aid, not a checked formula. Image-only pages retain their source images. Catalogued, searchable, transcribed and visually checked are separate states.</p><p><a href="assets/library/expanded/coverage.json">Open the dated source and recipe coverage ledger</a> · <a href="assets/library/expanded/recipe-review.json">Formula review and unresolved source issues</a></p>`;
    reading?.append(note);
  }).catch(() => {
    // Keep a usable source destination even if the optional reading paths fail.
    for (const room of Object.keys(names)) {
      const link = document.createElement('a');
      link.href = 'reading.html';
      link.textContent = 'Open the supplied source library →';
      document.getElementById(room)?.append(link);
    }
  });
  // Keep the requested lesson aligned while asynchronous route layout settles.
  // Stop on visitor input so subsequent reading and navigation remain theirs.
  const requestedHash = location.hash;
  let requestedId;
  try { requestedId = decodeURIComponent(requestedHash.slice(1)); } catch {}
  const requestedKnowledge = requestedId ? document.getElementById(requestedId) : null;
  if (requestedKnowledge?.classList.contains('knowledge-paths')) {
    let stopped = false, frame = 0;
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'pagehide'];
    const stop = () => {
      stopped = true;
      history.scrollRestoration = previousRestoration;
      cancelAnimationFrame(frame);
      resize.disconnect();
      inputs.forEach(type => window.removeEventListener(type, stop, true));
      window.removeEventListener('load', reveal);
      window.removeEventListener('pageshow', reveal);
      window.removeEventListener('hashchange', reveal);
    };
    const reveal = () => {
      if (stopped) return;
      if (location.hash !== requestedHash) return stop();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!stopped) requestedKnowledge.scrollIntoView({ block: 'start', behavior: 'instant' });
      });
    };
    const resize = new ResizeObserver(reveal);
    resize.observe(document.body);
    inputs.forEach(type => window.addEventListener(type, stop, { capture: true, passive: true }));
    window.addEventListener('load', reveal, { once: true });
    window.addEventListener('pageshow', reveal, { once: true });
    window.addEventListener('hashchange', reveal);
    document.fonts.ready.then(reveal);
    reveal();
  }
})();
