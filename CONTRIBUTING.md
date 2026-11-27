# Contributing

## Folder layout

Each model lives in its own folder under a category:

```
models/
  airway/
    wearable-cric-trainer/
      body.stl
      cover.stl
      info.yml
  thoracic/
    rib-section-ncd/
      ribs.3mf
      info.yml
```

Current categories: `assessment-monitoring`, `airway`, `vascular-access`, `thoracic`, `hemorrhage-wound-care`, `ultrasound-phantoms`, `regional-anesthesia`, `head-spine`, `misc`. New category folders are picked up automatically; name them lowercase with hyphens.

## info.yml

Optional, but it makes the catalog page far more useful:

```yaml
name: Wearable Cric Trainer
intervention: Surgical cricothyrotomy
description: Strap-on trainer worn on the forearm or neck. Pair with simulated trachea (corrugated tubing) and skin (duct tape or Press'n Seal layers).
credit: Author's published name or handle
source: https://example.com/original-posting   # if remixed or mirrored from elsewhere
license: CC BY-NC-SA 4.0
print_notes: PLA, 0.2 mm layers, no supports.
consumables: Corrugated 15 mm tubing, duct tape, 550 cord.
```

All fields are optional. Missing `name` falls back to the folder name.

## Build guides without print files

Some of the best training aids are builds, not prints (gelatin ultrasound phantoms, for example). Add a folder with a `README.md` describing the build and an `info.yml`; print files can come later.

## External links

Models hosted elsewhere go in `catalog/external.yml`:

```yaml
- name: Rib section for needle decompression
  category: thoracic
  url: https://www.thingiverse.com/thing:4018084
  source: Thingiverse
  license: CC BY 4.0  # only after checking the actual model-file license
  notes: Pair with pork ribs or foam backing for tactile feedback.
```

## Large files

GitHub blocks files over 100 MB and warns over 50 MB. Keep meshes decimated where you can; use Git LFS for anything big.

## Attribution

Only put names on models and guides with the author's OK. "Working group contribution" is always an acceptable credit.

## Useful evidence to include

Record the original URL, exact file license, version, materials, consumables, assembly notes, and observed limitations. Distinguish an author's claim, a local build test, and a published evaluation. A study showing improved confidence does not establish clinical performance or validation for every use.

Keep early workshop prototypes under `tier: basic`. Label mirrors as mirrors and preserve the original credit; hosting a file here does not make it an original design. A publication's license may differ from the license of its supplementary or linked files.

## Reference resources

Add guidelines, curricula, forms, and fabrication references to `catalog/resources.yml`. Use a publisher URL and include `id`, `name`, `publisher`, `category`, `type`, `url`, `description`, `access`, `reviewed` (YYYY-MM-DD), and `tags`. The review date records a link/content check, not clinical endorsement. Do not upload working-group drafts, patient information, or restricted documents to this public repository.

For simulation components, distinguish passive props, attachment detection, and measured signals. State the required software and vendor hardware. A source listing is not a tested print or a verified download; record unresolved file and license checks in the listing. Keep software and commercial systems in the reference library, with comparisons in `guides/simulation-components.md`.

## Build locally

Install `pyyaml` and `markdown`, then run `python3 scripts/build_index.py`. Output is in `site/`. Catalog controls live in `scripts/assets/`; the build guide and downloadable worksheets live in `guides/` and `downloads/`.
