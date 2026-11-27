<p class="kicker">Resistance Medicine / Bambu Lab workshop</p>

# Print preparation for Bambu Lab

Start with an existing design and its build notes. Use this page to carry those instructions into Bambu Studio, check fit, and record one pilot print before making a class set.

<p class="meta">Working setup: X1 Carbon with the factory 0.4 mm nozzle. Sources checked 26 November 2026. These are preparation notes, not tested X1C profiles; no models on this page have been sliced or printed in this review.</p>

<div class="printer-facts">
<div><strong>256 × 256 × 256 mm</strong><span>X1C nominal build volume</span></div>
<div><strong>0.4 mm</strong><span>Included hardened-steel nozzle</span></div>
<div><strong>1.75 mm</strong><span>Filament diameter</span></div>
</div>

Specifications: [Bambu Lab X1 Carbon data sheet](https://public-cdn.bambulab.com/store/bambulab-X1-carbon-tech-specs.pdf?v=20250614043050). Actual usable space depends on the selected printer profile and print arrangement. Confirm the installed nozzle and plate. If using another Bambu model, select that machine instead; these dimensions are not universal.

<nav class="jump-links" aria-label="On this page">
<a href="#files">Files and profiles</a><a href="#settings">Known model settings</a><a href="#materials">Materials and AMS</a><a href="#first-print">First print</a>
</nav>

<h2 id="files">What to download</h2>

- **STL:** model geometry. Expect to choose the printer, filament, and process settings in Studio.
- **3MF:** can include a project and print settings. A listing offering 3MF does not establish a tested Bambu profile. Check the selected printer, nozzle, plate, and materials after opening it.
- **STEP / STP:** useful editable geometry when supplied; Studio also supports importing these formats.

Use the author's original download. Keep the build instructions and license beside it. Prefer a creator's profile that explicitly matches your printer and nozzle, then inspect it before sending a job. Bambu documents these import formats and profile selection in its [Studio workflow instructions, §5.3](https://csm.bblcdn.com/hub/4668d0ca43994ff3bff4b37f1a65c2e7.pdf) (shared software workflow in the H2D manual; use X1C hardware settings here). Get Studio from [Bambu Lab's official releases](https://github.com/bambulab/BambuStudio/releases).

<h2 id="settings">What we know for these components</h2>

“Not verified” means no reliable value was established in this review. It does not mean the designer supplies none. Open the source before choosing supports, layer height, or infill.

<div class="table-scroll" role="region" aria-label="Model print information" tabindex="0" markdown="1">

| Component | Published information checked | Bambu preparation and missing details |
|---|---|---|
| **[Air Angel blade](https://www.airangelblade.org/how-to-print)** | Author recommends **60–80% infill and at least 5 walls**. Nylon or ABS preferred; PETG and PLA also listed. Camera variants include 5.5, 7, and 8 mm. | Translate wall count to **Wall loops** and infill percentage to **Sparse infill density** in Studio's Strength settings. Match the file to the camera. Layer height, orientation, supports, and an X1C profile were not verified. Treat these as author guidance, not a tested recipe. |
| **[ECG clips](https://www.printables.com/model/457395-ecg-electrode-clip-prop-for-healthcare-simulation)** | Primary-indexed listing advertises STL; wires glue into the connector. | Material, layer height, walls, infill, supports, and plate fit not verified. Check one connector against the actual dummy wire before a batch. |
| **[Pulse-ox probe 457396](https://www.printables.com/model/457396) / [532505](https://www.printables.com/model/532505)** | Two source leads; differences and files not verified. | Check the selected version, hinge, cable path, finger fit, and any nonprinted parts. No validated Bambu profile or numerical settings established. |
| **[Educational EMMA replica](https://www.thingiverse.com/thing:6656637)** | Creator CAD preview found through a discovery index; primary files and build instructions remain unresolved. | Verify the source's material assignments, latch clearances, assembly, and dimensions. No numerical settings or Bambu profile verified. Print one mating pair before the whole kit. |
| **[Thermometer](https://www.printables.com/model/706825) / [glucometer](https://www.printables.com/model/929658)** | Source leads identified; actual downloads not inspected. | Check the display insert or label, test-strip slot, fastening, and reset method. Material and numerical settings not verified. |
| **[iPad monitor housing](https://cults3d.com/es/modelo-3d/herramientas/replica-personalizada-laerdal-monitor-simulador-medico-para-ipad-7-8-y-9)** | Paid listing advertises STL, 3MF, and STP for iPad generations 7–9. | An advertised 3MF is not proof of X1C compatibility. Check each part's dimensions and assembly; a full shell may need multiple plates. Confirm tablet model, ports, retention, and any case. Do not shrink it to fit the bed. |
| **Fabric training cuff** | Reuse/adaptation route; no selected printable cuff design. | Keep the wrap flexible. Only print a connector or housing after finding a suitable design and checking the actual training tubing. |

</div>

<h2 id="materials">Choose filament and feed path deliberately</h2>

Use the designer's material assignment for each part. A stiff shell, spring latch, and flexible probe cover need different behavior; changing material can change fit and durability.

- **PLA / PETG:** possible materials for rigid props when the design permits them. Match the exact filament preset and build plate; do not assign every component the same generic settings.
- **ABS / nylon:** follow the filament's enclosure, drying, and ventilation instructions. The X1C's enclosed frame does not replace those requirements. “Nylon” also does not automatically mean a carbon-filled grade.
- **Flexible TPU:** verify the exact filament and feeder. Bambu's guide distinguishes **TPU 95A HF** (not AMS compatible) from **TPU for AMS**. Do not substitute one solely because both say TPU. Use a supported external-spool route when required.

The official [Bambu Filament Guide](https://cms.bblmw.com/Bambu_Filament_Guide_77b0b697ca.pdf) lists drying, nozzle, plate, enclosure, and AMS requirements by product. Use the current product instructions and matching Studio preset for temperatures; this page supplies no universal temperature or support recipe.

<h2 id="first-print">One component, one documented trial</h2>

1. **Import and confirm the hardware.** Select the actual printer, installed nozzle, plate, and exact filament. Recheck these after loading someone else's 3MF.
2. **Check scale and fit.** Confirm dimensions against the camera, cable, tubing, or tablet. Keep the intended scale; do not use automatic shrinking to solve a bed-size problem. Include brims and supports when checking the plate boundary.
3. **Apply the author's settings.** Record their source. Leave unresolved values as decisions to test, not established recommendations. A stock Studio process is only a starting point where the author supplies no process.
4. **Slice and inspect Preview.** Look for missing thin features, inaccessible supports, blocked channels, and unsupported geometry. Record estimated grams and time from the actual sliced plate; neither has been established for this collection.
5. **Print one fit check.** For an assembled design, test the mating pieces before all parts. Check removal of supports, edges, latch action, and retention with the intended training hardware.
6. **Save the result.** Keep the source URL/version, your Studio project, material, changed settings, photos, actual cost/time, and what passed or failed. Only call a profile “tested” after recording the real build result.

[Download the Bambu print checklist](downloads/bambu-print-checklist.md) · [Open the illustrated component guide](simulation-components.html) · [General build log](downloads/build-log.csv)

<aside class="note" markdown="1">
**Training parts only.** Use Air Angel and other replicas here for manikin or simulation work. Successful printing and equipment fit do not establish suitability for patient care.
</aside>
