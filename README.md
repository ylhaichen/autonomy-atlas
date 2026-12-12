# Autonomy Atlas

**Where do humans remain necessary in robot learning?**

[Explore the atlas](https://ylhaichen.github.io/autonomy-atlas/) · [Reading list](https://ylhaichen.github.io/autonomy-atlas/#library) · [Methodology](https://ylhaichen.github.io/autonomy-atlas/#method)

This is the companion site for *Where Do Humans Remain Necessary? A Survey of Autonomy Boundaries in Robot Learning*, a survey in progress. Each entry describes a specific experiment. Follow the source link and locator to see how assistance was provided and which outcome was measured.

## Explore the evidence

[Eight visual comparisons](https://ylhaichen.github.io/autonomy-atlas/#evidence) include the effect of [human corrections](https://ylhaichen.github.io/autonomy-atlas/#evidence/correction), the [cost of automatic resets](https://ylhaichen.github.io/autonomy-atlas/#evidence/time), and [how a judge can miss successes](https://ylhaichen.github.io/autonomy-atlas/#evidence/feedback). Each chart links to a study and its experimental protocol.

## Start with a question

- [What does a correction change during training or execution?](https://ylhaichen.github.io/autonomy-atlas/#compare/hil-serl-dashboard,thriftydagger)
- [How do two robots decide what to practice next?](https://ylhaichen.github.io/autonomy-atlas/#compare/find,soar)
- [When can a hardware failure guide the next revision?](https://ylhaichen.github.io/autonomy-atlas/#compare/reskill,enpire-pin)
- [Which capabilities does each GR00T 2 experiment test?](https://ylhaichen.github.io/autonomy-atlas/#compare/groot-transfer,groot-insertion,groot-autorl)
- [What evidence distinguishes skill reuse from changes in development rules?](https://ylhaichen.github.io/autonomy-atlas/#compare/roborsi-reuse,roborsi-repair,recursia)

## Browse or contribute

The atlas and the full reading list have separate CSV downloads. Select a human role or use the question menus before downloading to export a subset. Entries in the atlas describe selected protocols. The role counts describe these records and a record can have several roles. For a new study or correction, [open an issue](https://github.com/ylhaichen/autonomy-atlas/issues) with a source URL, section or table, task, human input, and reported result with its denominator.

The site uses HTML, CSS and JavaScript. Open `index.html` locally. Edit `data.js` to update the source records and experiments. Edit `evidence.js` for chart values, units and source locators. Preserve existing slugs so comparison links continue to work. A profile identifies the practical question left open by the experiment. These questions are survey interpretations.

The header illustration was generated for this project. DM Sans and Instrument Serif are bundled under the SIL Open Font License. Font licenses are included in [assets](assets/).
