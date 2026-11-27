<p class="kicker">Resistance Medicine / Simulation components</p>

# Build a patient assessment station

Find existing probes, cuffs, leads, and screen housings. Pair them with software that lets an instructor control the findings. These components can add equipment handling and reassessment to a scenario without building a new patient monitor.

<p class="meta">Sources checked 26 November 2026. This is a source review: no parts printed, apps paired, or hardware tested. Download and license gaps are marked below.</p>

<div class="workflow">
<div><strong>01 · Learner applies equipment</strong><p>A fabric cuff, printed probe, or dummy lead makes the assessment sequence tangible.</p></div>
<div><strong>02 · Instructor confirms the action</strong><p>Observe setup and technique. With passive props, the instructor decides when readings become available.</p></div>
<div><strong>03 · Display shows the finding</strong><p>Existing monitor software changes values, waveforms, and alarms as the scenario develops.</p></div>
</div>

This manual workflow is documented by [SimMon](https://simmon-app.com/) and has a [published disconnected-equipment precedent](https://www.mededportal.org/doi/10.15766/mep_2374-8265.10488). Automatic detection is a separate capability, covered under supported sensors below.

<nav class="jump-links" aria-label="On this page">
<a href="#props">Physical components</a><a href="#software">Monitor software</a><a href="#sensors">Supported sensors</a><a href="#airway">Airway video equipment</a><a href="#trial">Plan a first trial</a>
</nav>

<h2 id="props">Physical components to inspect</h2>

**Start with the original source.** The ECG listing has primary-indexed license evidence. The other printed designs below are leads with unresolved file or license checks. No files have been mirrored here. The two pulse-ox listings may differ; their differences are not yet verified.

<div class="grid" markdown="1">

<article class="card" markdown="1">
<p class="kicker">Pulse oximetry · passive prop leads</p>

### Finger probes

Two healthcare-simulation designs by **@AleksandrsObo_452338**: [Printables 457396](https://www.printables.com/model/457396) and [Printables 532505](https://www.printables.com/model/532505).

Use: attach a probe, then have the instructor reveal simulated SpO₂ and pulse findings. Files, license, hinge, cable attachment, and finger fit still need checking. No oxygen sensing or automatic app connection established.
</article>

<article class="card" markdown="1">
<p class="kicker">ECG · inert clips and connectors</p>

### Electrode clip props

[Printables 457395](https://www.printables.com/model/457395-ecg-electrode-clip-prop-for-healthcare-simulation), by **@AleksandrsObo_452338**, describes wires glued into a printed connector and no space for a metal electrode.

Primary-indexed listing advertises STL files under **CC BY-SA 4.0**. Inspect the actual download and fit before use. These parts do not acquire an ECG or grade lead placement.
</article>

<article class="card" markdown="1">
<p class="kicker">Blood pressure · reuse flexible parts</p>

### Fabric cuff and tubing

A dedicated training cuff preserves wrapping and fitting while software supplies the scenario pressure. This is a proposed adaptation, supported by [published use of disconnected cuffs](https://www.mededportal.org/doi/10.15766/mep_2374-8265.10488).

No suitable downloadable dummy gauge or cuff fitting was verified in this search. A rigid printed cuff is not required for this workflow. It does not reproduce auscultatory findings by itself.
</article>

<article class="card" markdown="1">
<p class="kicker">EtCO₂ · capnograph replica lead</p>

### Educational EMMA replica

[Thingiverse 6656637](https://www.thingiverse.com/thing:6656637), by **yura3d**, is described in a discovery index as an educational capnograph replica.

Files, dimensions, assembly, and primary license remain unverified. No powered display, carbon-dioxide measurement, or software connection established. An aggregator's license label is insufficient for reuse.
</article>

<article class="card" markdown="1">
<p class="kicker">Additional assessment · prop leads</p>

### Temperature and glucose

[Thermometer 706825](https://www.printables.com/model/706825) and [glucometer 929658](https://www.printables.com/model/929658), by **@AleksandrsObo_452338**, extend the same simulation collection.

Files, licenses, and display methods remain unverified. Inspect how a reading or test strip is represented before planning the station. Instructor-supplied findings are a possible use, not a documented software integration.
</article>

<article class="card" markdown="1">
<p class="kicker">Monitor appearance · paid housing lead</p>

### iPad monitor shell

[DAP3DEcuador's monitor housing](https://cults3d.com/es/modelo-3d/herramientas/replica-personalizada-laerdal-monitor-simulador-medico-para-ipad-7-8-y-9) lists iPad generations **7, 8 and 9** and advertises 15 files across STL, 3MF, and STP.

Paid source listing; license, complete assembly, and fit remain unverified. Monitor software is separate. Manufacturer endorsement is not established. A standard tablet stand can also support a first trial.
</article>

</div>

<p class="meta">Unresolved Printables IDs were traced through this <a href="https://3dgo.app/collections/8lSK5L20zJvUhJr0G4vA?page=4">discovery index</a>; the capnograph lead came from its <a href="https://3dgo.app/models/thingiverse/6656637">discovery listing</a>. Original pages and files still need inspection where noted. <a href="index.html?category=assessment-monitoring">View these entries in the searchable catalog →</a></p>

<h2 id="software">Monitor software already exists</h2>

With passive props, the instructor controls the relationship between the learner's actions and displayed findings. A dummy cable does not need to carry data. Choose software against the devices and connection available for the class; the options below are not ranked.

<div class="table-scroll" role="region" aria-label="Monitor software comparison" tabindex="0" markdown="1">

| Option | Devices and connection | Cost and practical limits |
|---|---|---|
| **[Gas Notes](https://sim.gasnotes.net/)** | Browser controller and monitor; ECG, SpO₂, BP, respiration, EtCO₂. Hosted sessions need internet. | Free hosted service; [MIT source](https://github.com/samnunn/gasnotes-simulator). Self-hosting requires setup. No ready cuff/probe interface verified. |
| **[SimMon](https://simmon-app.com/)** | Normally two mobile devices; Bluetooth or peer Wi-Fi. **iOS ↔ iOS or Android ↔ Android**, not mixed pairing. | [US iOS listing: $22.99 once](https://apps.apple.com/us/app/simmon/id364731597). Instructor manually reveals findings as equipment is attached. |
| **[Simpl](https://www.simplmonitor.com/)** | iOS/Android controller and displays; cross-platform use advertised. | Limited free tier; [US iOS Premium: $14.99 once](https://apps.apple.com/us/app/simpl-patient-monitor/id1444987255) on the controller. Premium [offline use is advertised](https://www.simplmonitor.com/pricing), but store text still requires internet. Verify the intended pairing. |
| **[DART Sim Pro](https://ecg-simulator.com/dart-sim-pro/)** | Windows, Mac, iPad, Android product with a separate Pro Remote. Exact remote pairing and offline transport need confirmation. | [Vendor: $199.99/year or $899.99 lifetime](https://ecg-simulator.com/licensing-pricing/), one activation. Store terms differ. Its [bag cables provide no feedback](https://ecg-simulator.com/faqs/). |
| **[TruMonitor / TruVent](https://trucorp.com/product/trumonitor-app/)** | Instructor-controlled tablet scenarios. Local [iOS](https://help.trucorp.co.uk/en/articles/2098934-connection-troubleshooting-ios-devices) and [Android](https://help.trucorp.co.uk/articles/9939485-connection-troubleshooting-android-devices) connections documented separately. | Commercial subscription; trial available. Supported CPR feedback is separate from arbitrary probe or cuff integration. Confirm the exact device pair. |
| **[REALITi 360](https://www.isimulate.com/realiti360)** | Instructor and monitor iPads; supplied [local Wi-Fi](https://knowledge.isimulate.com/hc/en-us/articles/360053010033-Creating-a-Wi-Fi-Network) can operate without internet. | Commercial package and module quote. Automatic sensing requires the supported accessories below; a printed replica is not an established substitute. |

</div>

Prices above are observed US listings checked 26 November 2026, not total kit costs. No app was installed or paired in this review. Network behavior, supported operating-system versions, and current terms need checking on the intended devices.

<h2 id="sensors">When the equipment must trigger a response</h2>

<div class="grid" markdown="1">

<article class="card" markdown="1">
<p class="kicker">Supported detection and measurement</p>

### REALITi accessories

[SimOxy, SimCap, and SimConnect](https://www.isimulate.com/simconnect-simgadgets) document specific interactions within **REALITi 360**.

The [technical guide](https://knowledge.isimulate.com/hc/en-us/articles/21820862742807-SimConnect) describes pulse-ox probes as switches enabling preset readings. Ventilation sensors measure volume or flow and derive rate, then trigger preset EtCO₂. They do **not** measure real expired CO₂ concentration.

Commercial supported hardware; no public drop-in printable sensor replacement established.
</article>

<article class="card" markdown="1">
<p class="kicker">Separate simulated devices</p>

### NAR monitoring suite

[Capnograph](https://www.narescue.com/simulator-capnograph.html), [pulse-ox](https://www.narescue.com/simulator-pulse-ox.html), and [wrist-style NIBP](https://www.narescue.com/simulator-nibp-cuff.html) simulators closely match the idea of separate information devices.

They require the proprietary **NAR-S control tablet**. The [linked suite excludes that tablet](https://www.narescue.com/simulator-pms-w-o-tablet.html). Generic iPad control and automatic grading of placement were not established.
</article>

<article class="card" markdown="1">
<p class="kicker">Complete kit reference</p>

### SimVS EMS

[SimVS EMS packages](https://www.simvs.com/products/ems-series) combine instructor and student tablets, a router, a bag, and simulated ECG, SpO₂, and BP leads.

The supplied network supports operation without internet. Included leads alone do not establish attachment sensing. Use this as a reference for an existing complete station and confirm any automatic detection separately.
</article>

</div>

**Detection does not establish correct technique.** A switch can report attachment without grading cuff choice, anatomical lead placement, or interpretation. Keep those instructor checks separate. No verified ready-to-use open sensor kit covering the entire cuff/probe/lead set emerged from this bounded search.

<h2 id="airway">Airway video equipment</h2>

**[Air Angel Blade](https://www.airangelblade.org/)** provides printable camera-blade designs and explicitly includes simulation use. It adds a live airway-camera view, separate from software-generated vital signs.

- **Files:** [standard adult variants](https://www.airangelblade.org/download) are listed free; XL and [pediatric variants](https://www.airangelblade.org/copy-of-pedi-download) are paid. Delivery uses Sellfy email. Exact archive contents and file formats were not inspected; no checkout was completed.
- **Other parts:** the [assembly guide](https://www.airangelblade.org/putting-it-together) describes a compatible camera with Android USB-OTG and a viewer app, or a dedicated camera/screen. Match the camera to the selected blade. A generic phone or iPad connection is not established.
- **Reuse:** the primary download page states **CC BY-NC**, without a version, alongside personal/noncommercial wording. Check the terms attached to the actual files before adapting or sharing them.
- **Scope:** listed here as an airway training resource. The project states that the device is not approved or FDA-reviewed. No Air Angel-specific validation or monitor-software integration was established in this review.

<h2 id="trial">Plan a first trial</h2>

An example station can combine a fabric training cuff, one pulse-ox prop, ECG clips, and two existing devices running compatible monitor software. Add capnography, temperature, or glucose when those actions support the lesson. This is a proposed trial, not a tested kit or compatibility claim.

1. **Define the observable actions.** Record what the learner must do before each finding appears, who confirms it, and how the equipment resets.
2. **Inspect the sources.** Check actual files, license, fit, nonprinted parts, and assembly before printing or buying. Compare the two pulse-ox listings.
3. **Rehearse the display.** Test pairing, hide/reveal controls, alarms, screen sleep, battery life, dropped connections, and offline startup where needed.
4. **Pilot the full sequence.** Have another instructor run the props and readings together, then record what confused learners or failed to reset.

[Download the assessment station plan](downloads/assessment-station-plan.md) · [General build guide](build-guide.html) · [Search simulation software and equipment](resources.html?category=Simulation%20software%20%26%20equipment)

<aside class="note" markdown="1">
**Training use only.** Keep these props separate from clinical equipment. Printed or modified parts here are not approved patient-care devices. Links and license labels do not establish educational validation or permission to redistribute files.
</aside>
