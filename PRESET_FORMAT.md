# Assimil8or 3.04+c3 preset format

Presets are Rossum's `prstNNN.yml` files with extra lines appended for the
EQ, filter, grain, Speed and loop travel settings. Rossum's software ignores these lines and
drops them on save. Lines at their defaults are not written.

The preset format is unchanged from 3.04+c2. [Loop Boundaries](manual.html#loop-boundary-modes) is a global rear-card preference in 3.04+c3. Select the same mode on each module for matching playback.

## Shared card presets in formats 19–25

A8 and Vinculum share the same records. Format 20 adds group trim and format 21 adds analog allocation.
Format 22 adds custom key maps, group ranges and voice variation. Format 23
shares lower-zone MPE settings between Vinculum and A8. Format 24 adds
upper-zone settings and simultaneous lower and upper operation. Format 25 adds release velocity (Lift) per group.
In 3.04+c2 and 3.04+c3,
[CHANNELS → Poly Groups](manual.html#poly-groups) edits membership, masters and
per-field overrides. Ordinary linked edits update the actual native and
extension settings of the member channels. Save and Save As carry those
values alongside the group data. An explicit group input enables allocation
on A8. Root, ordinary bend range, bank tracking and stealing come from VPKeys.
VPMPE and VPMPEUpper supply the member and manager bend ranges for each zone.
Never infer a group input from the desktop preview channel.

With tracking enabled, a group Note On in Gate Rise reads the allocated
voice's enabled VPMap and live zone minima. The map needs contiguous
occupied zones from 1, an in-range source, register centers within ±60
semitones and strictly descending minima ending at −5 V. Compare the
unbent key minus root with each internal boundary at 12 semitones/V.
Negate the boundary for ascending banks. Equality selects the higher
register. Pitch calculation is unchanged. An unusable map falls back to
ordinary selection. Manual zone sync retains priority. An active VPCV
route to Zones CV selects by its voltage instead of the bank map. See [playing banks](manual.html#group-input).
The earlier Group MIDI build preserves the same format and ignores tracking.

The third VPPoly field was reserved at −1 in earlier format 19 builds.
Keep −1 and omit VPAnalog for ordinary Locutus operation. Earlier builds can treat active
routes as unknown shared data. Set all inputs Off with this build and save
a separate copy before going back. Stock and c1 drop the block on save.
No live keys, pedal state, bends or rotation positions are written.

Creating a group in a preset without shared records adds VPKeys with Omni,
root 60, two semitones of bend, bank tracking and stealing enabled. Group
edits regenerate VPKeys, VPMPE, VPMPEUpper, VPPoly, VPAnalog, VPTrim, VPRange, VPVar, VPLift, VPLocal and the block checksum. Existing group
order, names and unrelated records survive. Dissolving a group drops its
name, MPE membership, analog routing, trim, range, Lift and variation. Changed channel modes can remove incompatible voices. An unrecognized
group layout disables panel editing and leaves that block intact.

Use the matching editor to convert older comment-based presets to shared
format **before** saving them on A8. A8 does not preserve comments. Back up
the front card before testing. Stock and 3.04+c1 discard shared settings
when they save. A file without shared data keeps the c1 output convention,
format 18 for extension fields or no marker for a stock-only file.

### Records

After the ordinary fields, write one ExtrasFormat marker for the preset,
followed by the ordinary extension fields and the shared block. Use
`ExtrasFormat : 25` when any group has nonzero Lift depth or a nondefault
Lift curve. Always include both MPE rows in format 25, using defaults if
unused. To return to earlier formats, set every depth to zero and every
curve to Linear and save a separate copy. Without Lift settings, use
`ExtrasFormat : 24` when the upper zone has any settings beyond its defaults.
Write both VPMPE and VPMPEUpper in that case, including a default lower row
for an upper-only preset. Otherwise use 23 for a nondefault lower row, or
`ExtrasFormat : 22` for any VPRange, VPVar or custom VPMap, even a disabled
custom map. Otherwise use 21 if any group has VPAnalog. Otherwise use 20 if
any group has VPTrim, or 19 if neither record is present. A8 preserves the format of an untouched shared block
on Save and Save As. A group edit selects the format again.

For a copy compatible with format 22, disable MPE on all groups in
Vinculum, restore both sets of saved member counts and bend ranges to 15, 48 and 2,
and check each group's ordinary MIDI or analog input before saving a copy.
For format 23, clear upper group assignments and reset just the upper defaults.
Check key ranges when restoring ordinary MIDI. Older builds may reject newer
formats or lose settings on save.

To go back to format 21, first put split groups on separate inputs or
switch their inputs off. Restore full key limits and zero all three
variation amounts. Remove any custom maps in Vinculum. Keep the original.

For a copy compatible with the trim build, switch Analog pitch Off in
all groups and save separately. Older readers can reject a newer shared
block or lose settings. For format 19, also set every group's
Manual level to −12.0 dB and turn Group trim Off before saving.
Allow for louder playback on firmware without trim.

Each shared line is printable ASCII, two leading spaces, a case-sensitive
key of at most 15 characters, ` : `, then the value. Use a single space
between decimal integers. Hex is lowercase. Limit each line to 94 bytes
before its LF or CRLF. The complete shared block including its header
must fit in 8192 bytes counting each newline as one LF.

```text
  ExtrasFormat : 19
  VPInfo : 3 93f063db
  VPKeys : 1 60 2 1 0
  VPPoly1 : 1 3 -1
  VPCV27 : 1 0 1 -4000 0 0 60 0
```

`VPInfo` must come first. It holds the count and eight hexadecimal digits
of standard CRC-32 (zlib) over all subsequent VP lines in file order,
including indentation and a final LF on each line. The example describes
a two-voice group on channels 1 and 2. Velocity drives each voice's C input.
`VPKeys` is required. Formats 23 through 25 require `VPMPE`. Formats 24 and 25 also require
`VPMPEUpper`. Each MPE key occurs exactly once in its supported formats.

| Key | Fields |
| --- | --- |
| `VPKeys` | Desktop fallback MIDI channel (0 omni, 1–16), root note (0–127), bend range (0–48 semitones), track banks and voice stealing. Flags are 0 or 1. |
| `VPMPE` | Group mask (0–15), member count (1–15), member bend range and manager bend range (each 0–96 semitones). Lower zone, formats 23–25. Defaults `0 15 48 2`. |
| `VPMPEUpper` | Same four fields and defaults for the upper zone. Formats 24 and 25. |
| `VPPolyG` | Master channel, member mask including the master, group MIDI input (−1 Off, otherwise 1–16, opposite MPE zones may retain the same fallback input across overlapping ranges). G is 1–4. Group order follows the file. A stereo pair occupies its left voice in the mask. |
| `VPAnalogG` | One physical pitch jack, 1–24 in 1A, 1B, 1C, 2A through 8C order. Omit when Off. Requires format 21 or later, a matching VPPolyG and its MIDI input set to −1. The master supplies the gate jack. |
| `VPRangeG` | Inclusive low and high MIDI notes, 0–127, low ≤ high. Requires VPPolyG and format 22 or later. Omit for 0 127. |
| `VPVarG` | Maximum detune in cents (0–50), pan in percentage points (0–100) and level in tenths of a dB (0–60). Requires VPPolyG and format 22 or later. Omit when all three are zero. |
| `VPLiftG` | Signed depth in percent (−100…100), curve (0 Linear, 1 Soft, 2 Hard). At most one per existing group G in format 25. Defaults are 0 0. Omit when both are zero. |
| `VPTrimG` | Group trim mode (0 Off, 1 Auto, 2 Manual) and remembered Manual level in tenths of a dB (−360 to 0). Requires VPPolyG and format 20 or later. Omit only when both values are at their defaults, 0 and −120. |
| `VPNameGxK` | Group name as UTF-8 hex chunks. The x is literal. |
| `VPLocalC` | Local override bitset for a member. Byte zero first, low bit first within each byte. Omit trailing zero bytes. [Field numbers](SharedFields.txt) are append-only. |
| `VPMapC` | Enabled, source zone, center in semitones from the 0 V note (−60…60), signed spacing (±12 or ±24 semitones). Formats 22 and later also accept `enabled 1 0 direction` for custom ranges, where direction is 1 or −1. Ordinary zone voltages and pitch remain in their native fields. |
| `VPCVN` | Enabled, source, CC number, low and high millivolts (each −5000…5000), curve, reference MIDI note and smoothing in microseconds (0–500000). N is 1–24 for fixed inputs 1A through 8C or 25–27 for per-voice A, B and C. |
| `VPDeskK` | UTF-8 JSON array of port identifier, port name and poly audition Boolean, encoded as hex chunks. Two-input editors may append the second port identifier, name and upper-remap Boolean. Preserve these desktop records unchanged on A8. |
| `VPOutside` | Channel mask for allowing loops outside the sample range in the editor. |
| `VPAutoCZ` | Zone marker hint mask and first 16 hex digits of the signature's SHA-256. |

### Lift to Release

For example, `VPLift1 : 100 0` applies the full linear response to group 1.
Only a matched MIDI Note Off carries Lift. An explicit 0 is valid. A Note On
with velocity zero releases normally without Lift. Store the response on
that voice until its pedal releases. Never transfer it to a replacement note.

For Lift v, use x = (v − 64) / 64 below 64 and (v − 64) / 63 otherwise.
Soft takes the signed square root of x. Hard takes its signed square.
Multiply by signed depth / 100 to obtain d. Multiply the gated Native AR
release time by 3 raised to −d for d below zero, or by 8 raised to −d
otherwise. Preserve zero and limit the result to the native range (99 s
maximum). Firmware rounds in the native logarithmic time representation.
This leaves the saved Release, note attack, pitch and CV assignments intact.
Physical gates, one-shots and Triggered AHD use their ordinary timing.

### MPE zones

`VPMPE : 3 15 48 2` enables groups 1 and 2, with MIDI channel 1 as
manager, channels 2 through 16 as members, ±48 semitones of individual
bend and ±2 of global bend. Include the row in the VPInfo count and CRC.
Bit G−1 identifies VPPolyG regardless of record order. Every set bit
must name an existing group. A zero mask disables MPE and can retain
nondefault settings for later.

For example, `VPMPE : 1 7 48 2` and `VPMPEUpper : 2 7 48 2` assign
group 1 to channels 1–8 and group 2 to channels 16–9. Channel 16 manages
the upper zone. Members descend from 15. Include both rows in the count
and CRC. Masks must be disjoint. Only assigned zones occupy channels.
With both active, their member counts must sum to at most 14.

Groups on the same zone require disjoint key ranges. Groups on opposite
zones may cover identical keys, even with the same remembered ordinary
channel. Recheck ordinary input conflicts when changing assignments.
MPE takes precedence for marked groups. A numbered input outside the
zone remains available for other groups. The original key selects the
group and tracked sample on Note On, even if a later bend crosses a split.
Use the existing VPCV sources for pressure (channel pressure), slide
(CC74) and velocity. Save the configured defaults. Received RPN overrides,
live expression and voice ownership are temporary.

Earlier Vinculum files may contain an `A8 Vinculum MPE v1` comment.
Open and convert these in Vinculum before an A8 save. A8 reads only
the checksummed zone records for MPE settings.

### Maps, ranges and group settings

A positive direction puts low keys in Zone 1. A negative direction puts
high keys there. Custom maps use the same live MinVoltage boundaries as
banks. They have no implied tuning or spacing. For a new split whose
higher range begins k semitones above the preset root, use floor(100k/12)
hundredths of a volt, clamped inside ±500, and negate for positive direction.
Preserve existing fractional boundaries when they already select the
requested key. Test the unbent key before adding variation or bend.

With `VPRange1 : 0 59` and `VPRange2 : 60 127`, both groups can use
MIDI channel 1. Gaps are silent. An analog group compares the nearest
key at gate rise and retains the continuous pitch. Endpoints 0 and 127
leave the corresponding side open for analog notes beyond MIDI range.

For n voices in ascending physical order, number the voices i = 0…n−1.
Each signed offset is amount × (2i − n + 1)/(n − 1), rounded to the
nearest integer with ties away from zero. Reverse the sign for level.
Both lanes of a stereo voice receive the same offsets on top of their
own settings. These offsets are temporary renderer values. Never add
them to the saved channel parameters.

For example, `VPPoly1 : 3 12 -1` with `VPAnalog1 : 7` assigns channels
3 and 4 to group 1. TRIG 3 captures pitch from 3A. Each allocated voice
keeps its signed pitch offset at 1200 cents per volt relative to 0 V.
Gate Rise bank selection compares that offset with the same splits as
MIDI. No semitone rounding or extra root transposition applies.

For example, `VPTrim1 : 1 -120` selects Auto for group 1 and remembers
−12.0 dB for Manual. Include this line in both the VPInfo count and CRC.
Auto uses the number of member bits, including the master. For one through
eight voices the gains in tenths of a dB are 0, −61, −96, −121, −140,
−156, −170 and −181. See [Group trim](manual.html#group-trim).

C and Z are one-based channel and zone digits, each 1–8. Channel masks
use bit zero for channel 1. Consecutive K chunks start at 1 and hold
32 bytes each except the last, which may be shorter. CV sources 0–5
are velocity, note, CC, channel pressure, poly pressure and pitch bend.
Curves 0–3 are linear, soft, hard and octave. Octave requires note input.

A8 applies enabled VPCV records on assigned group inputs. An enabled
numbered route overrides the corresponding per-voice default. The latter
applies to physical lanes in routed groups. Incoming MIDI writes virtual
voltages internally. No live controller state is stored. CC choices run
from 0 to 119. As in Vinculum, stored selectors 120–127 resolve to 119.
Malformed or duplicate destinations are inactive. Saving preserves
untouched records, including disabled mappings. The panel's
[MIDI Mapping](manual.html#midi-mapping) editor replaces only the selected
destination. Clearing it or restoring all defaults removes its record.
Editing these fields uses the existing format 19 mapping layout and
preserves any newer format required by the group settings. The previous octave-bank
build preserves VPCV without generating voltages. The wire layout and
format number are unchanged. See [routing and priority](manual.html#midi-mapping).

Marker hint bits have values 1 for automatic Loop Start, 2 for automatic
Loop Length, 4 for explicit zero Sample Start and 8 for explicit zero
Loop Start. Bits 1 and 8 are mutually exclusive. Hash the UTF-8 single-line
JUCE JSON array of five strings for sample name, sample start, sample end,
loop start and loop length as written. Convert numbers with juce::String.
Use 0 for absent starts and −1 for other absent markers. A8 omits zero
starts. Vinculum ignores stale hints if the signature changes.

### Protection and memory

The firmware checks the format marker, block size, line lengths, count and
checksum. It carries unfamiliar unrelated VP records through group edits.
Vinculum validates their meaning and rejects unsupported keys. A detectable
partial read, broken block or newer format protects that preset against save
as source or destination. Recover from a backup or repair the file off the
module and reload the folder. Explicit preset erase still deletes a preset.
A checksum cannot detect removal of both the format marker and entire block.

The resident code keeps one reference byte per library slot and one for
the working preset, plus one format byte per shared block. Up to 203 blocks of 8196 bytes each occupy
1,663,788 bytes at 0x9b350000 through 0x9b4e632b, above the folder sector
cache. Two spare blocks let a parser and a panel edit build replacements
without changing snapshots used by queued saves. The extension image and
BSS end by 0x9b140000, where the 4096-sector cache starts. Save As shares a reference. The foreground writer uses the queued
library snapshot for both ordinary and extension data and checks the full
write before replacing the file. No shared block work runs per audio sample.

## Earlier formats

3.04+c1 writes `ExtrasFormat : 18`. `ZoneTail<c>` is the outgoing
zone fade in integer milliseconds: zero or an absent line means Off; 1–3000
sets the duration. Earlier formats and all existing field meanings remain
readable. Format 9 introduced ZoneTail up to 500 ms; format 10 extended it to
1000 ms. Those earlier firmwares reject values beyond their own limits instead
of clamping them. Format 11 extends the range to 3000 ms without changing units
or other fields. Firmware predating ZoneTail ignores it and drops it on save.

Format 12 adds channel-only `ZoneReattack<c> : 0|1`: absent/0 is Off;
1 restarts the incoming Attack from zero when the zone changes on a running
voice with a held gate, including after Triggered AHD has decayed to silence. It is independent of the ZoneTail duration
and inherits the stereo master's value; dormant right-side values survive.
Earlier firmware ignores this field and drops it on save. Other field ranges
and meanings are unchanged.

A8 Vinculum 3.5 supports formats 1–18. It preserves unchanged
legacy markers where the values fit (9 up to 500 ms, 10 up to 1000 ms), and
requires at least format 17 for Fixed Speed (including Fixed/Off), and format
18 for Fog. Other edits retain their existing format requirements. Keep separate
preset copies when comparing builds. Format 8's Speed, format 7's choke groups
and format 6's ping-pong retain their meanings. The audition remains a single
channel/stereo-pair preview. See [Zone Tail in the visual guide](manual.html#zone-tail).

## Format 18: Fog mix reverb

Fog shares the Mix reverb bus. The MixFX block stays at layout 1 with the
same sixteen-byte lines. Byte 89 retains its existing range 0–9. Write 2
(Rev Mod) there and 1 at byte 163 (the fourth value on `MixFX11`) to select
Fog. Selecting any other algorithm writes its usual index to byte 89 and 0
to byte 163. A missing flag reads as zero. Only the pair (2, 1) selects Fog.
Decay uses the existing 2–100 range at byte 90. For Fog the panel shows
this as 0–100% feedback control, rounded to the nearest percent. Damp,
Level, sends, CV routes and the Reverb bypass retain their usual fields.

The previous extended firmware plays Rev Mod for this pair. Its ordinary
preset save preserves the unknown flag but writes its older format marker.
Loading that saved pair again in this build still selects Fog. Changing the
algorithm on older firmware changes byte 89 alone. A different base wins
over the retained flag, but selecting Rev Mod there can reactivate Fog when
the preset comes back. Editing the algorithm on a Fog-aware build writes
both bytes. Vinculum builds limited to format 17 reject a format-18 marker;
use the matching editor for these presets. Stock drops the MixFX lines on save.

## Format 17: selectable Fixed Speed

`SpeedFixed<c> : -148..148` selects Fixed as the channel's Speed reference.
Its dial and range are identical to SpeedRel: center -3..3 is Off, +/-4 is
active 1x, and the endpoints are 1/64x and 64x. Traversal follows the recorded
sample rate times this ratio, independently of native Pitch, MIDI keytracking,
pitch CV and FM. Grains keep their audible native pitch. Fixed active 1x must
remain processed; Off restores normal pitch-linked playback.

A `SpeedFixed<c> : 0` line is written to remember Fixed while Speed is Off.
Missing Speed fields default to Follow Pitch/Off. Exactly one of Speed,
SpeedRel or SpeedFixed is written for a channel; the firmware accepts the last
valid line if duplicates occur. A8 Vinculum rejects ambiguous multiple modes.
The stored selection is channel-specific, follows the stereo master, and is
included in native channel copies. The existing one-owner Speed/Grain limit
and independent Grain switch remain unchanged.

Earlier firmware ignores SpeedFixed and therefore loads it with Speed Off;
saving there drops the Fixed choice. Older preset editors may reject format
17. Use copied presets when comparing builds. Legacy Speed and SpeedRel retain
their old meanings and dial mappings. No extra preferences are needed.

## Format 16: explicit effect bypass

MixFX layout 1 appends byte 161 `reverb_off` and byte 162 `delay_off`.
These are inverse flags: **0 On, 1 Off**. Old saved MixFX blocks have zero
reserved bytes and therefore keep their existing effects enabled. A preset
without MixFX uses new defaults with both effects Off. In `MixFX11`, these
are the second and third byte (the first is channel 8's send point).
All older bytes and parameter meanings stay unchanged. Set/readback IDs use
normal logical 0 Off / 1 On, not the inverse storage flags.

Off fades the output, stops/clears that network, and retains every parameter,
CV assignment and send. On starts with empty buffers. Earlier firmware ignores
these appended bytes: an Off state will not disable its effect there. Earlier
apps may reject marker 16. Preserve separate test presets for older builds.

## Format 15: AHD repetition

`EnvRepeat<c> : 0|1|2` is channel-only: 0/absent Off, 1 Each audio loop,
2 Repeat AHD. Default Off is omitted on save. Stereo/Right follows its master
while retaining dormant stored values. Native channel copies carry the field.
Repeat is used only by Triggered AHD, captured on the next trigger/re-attack.
Loop repetition counts real wraps or full ping-pong cycles; AHD repetition uses
output-time A+H+D. Scrub captures and grain launches are excluded. See [Envelope Mode in the visual guide](manual.html#envelope-mode).
Older firmware ignores/drops EnvRepeat on save; older apps may reject format 15.

## Format 14: triggered AHD envelope

Channel-only `EnvMode<c> : 0|1`: absent/0 uses the native Attack/Release
behavior; 1 selects a triggered Attack-Hold-Decay cycle. `EnvHold<c> : 0..9900`
is Hold in **centiseconds** (200 = 2 seconds), default zero. Zero lines are
omitted; Hold may be retained while Native mode is selected. Existing native
Attack and Release fields supply AHD Attack and Decay, respectively. Their
stored units and meanings in Native mode are unchanged.

Stereo/Right uses the master's settings; its dormant raw fields survive save,
reload and split. Native channel copies carry both fields. No per-zone override.
Earlier firmware ignores the two keys and drops them on save; older preset editors
may reject format 14. See [Envelope Mode in the visual guide](manual.html#envelope-mode) for timing and gate semantics.

## Format 13: Time Lock and Mix effects

Format 13 adds Tallent's TimeLock and MixFX fields with their upstream names,
units and byte layout. Formats 1–12 still read. Earlier merged firmware ignores
these new fields and drops them on save; older apps may reject marker 13.
Tallent's own format 3 uses the same TimeLock/MixFX lines. A8 Vinculum recognizes
those lines and promotes the marker when writing them alongside our features.

Native channel copy, clone, explode, chop, split, flip and temporary-record
operations now carry extended settings with the native records. Channel copies
include Speed, LoopTravel, ChokeGroup, ZoneTail, ZoneReattack, EnvMode, EnvHold, EnvRepeat, Time Lock, EQ,
filter, grain texture, compressor and sends. Grain On stays at its destination;
copying active Speed transfers the single engine owner. Zone operations carry
zone EQ/filter overrides and Time Lock Beats. Shared Mix effects stay at preset
level. Resetting/removing a zone clears its overrides.

## EQ default compatibility

As in Tallent 1.0.1, a missing channel
EQ line means flat and Off; earlier merged builds and Tallent 1.0.0 used On.
Explicit EQ tuples retain their first on/off value. A zone with no override
continues to inherit its channel; an EQCV-only zone initializes its own flat
EQ to Off. Reset/flatten also returns EQ Off and retains CV routes.
The native writer omits a default flat/Off channel EQ line; an explicitly
On flat channel writes its EQ line. A8 Vinculum keeps explicitly read
On/Off tuples, so these values survive its own saves without guessing.

With no gain CV these flat defaults sound alike. Older EQCV-only presets may
rely on the previous implicit On; enable EQ and save if modulation is intended.
Earlier readers interpret an omitted EQ as On again. The EQ layout is unchanged,
as in upstream's default change; use matching app/firmware and copied presets
when comparing older versions.

## Scrub and legacy preset compatibility

The existing channel `LoopMode` field also accepts 3 (Scrub) and 4 (ScrIn).
These loop-mode additions do not change the extra lines or their layout.
Modes 0 (Off), 1 (On) and 2 (Gated) are unchanged.
Official v3.04 and unmodified Tallent v1.0.0 clamp 3 and 4 to Gated on loading.
Keep a separate preset when saving with earlier firmware.
Pickup ownership and its indicator are transient and are not saved.
Zoom is also transient. Global pickup preferences and `ScrubLeftHoldMs` belong
in rear-card `prefs.yml`, not in these preset files. Older extension builds
before format 3 ignore `Speed<c>` and drop it when saving. Format 3 builds
read legacy `Speed<c>` as before but ignore `SpeedRel<c>` and drop it on save;
a channel with only a relative-speed line therefore loads with Speed Off in
those builds. Existing EQ/filter/grain lines remain readable.
Format 4 builds accept `SpeedRel<c>` values within −100…100 unchanged, but
reject values outside that old domain. A new wider-range line therefore
leaves Speed Off in a format 4 build unless an earlier valid line set it.
Format 5–7 builds likewise reject relative values outside −124…124, leaving
Speed Off unless an earlier valid line set it. Older readers do not clamp
the new endpoint values to their former range; rejected values are lost on save.

## Lines

`<c>` is a channel and `<z>` a zone, both 1–8. Values are space-separated
integers, except frequencies, which may have two decimals.

| Line | Values |
| --- | --- |
| `EQ<c>` | on hpf, then freq gain q for Low, Mid, High |
| `EQCV<c>` | source amount ×7: Low freq, Low gain, Mid freq, Mid gain, High freq, High gain, HPF |
| `FILT<c>` | type cutoff resonance extra |
| `FILTCV<c>` | source amount ×4: cutoff, resonance, extra, type |
| `FILTR<c>` | right-side cutoff offset (stereo pairs) |
| `Grain<c>` | on size overlap spray detune octave reverse pan shape scan slide skew |
| `GrainCV<c>` | source amount ×8: size, overlap, spray, detune, slide, scan, shape, pan |
| `Speed<c>` | legacy absolute dial position, −100…100; 0 Off |
| `SpeedRel<c>` | Follow Pitch dial position, −148…148; 0 Off |
| `SpeedFixed<c>` | Fixed dial position, −148…148; 0 retains Fixed while Off |
| `LoopTravel<c>` | 0 Wrap (default), 1 Ping-pong |
| `ChokeGroup<c>` | 0 Off (default), 1–8 mutual choke group |
| `ZoneTail<c>` | 0 Off (default), 1–3000 ms outgoing-zone fade |
| `ZoneReattack<c>` | 0 Off (default), 1 restart incoming Attack from zero on zone change |
| `TimeLock<c>` | on [tempo speed input pulses]: on is 1 for Time Lock on; the rest, written when any is set, as below |
| `TimeLock<c>Z<z>` | beats: the zone's loop length in beats, 1–128 (written only when set; without the line, Auto) |
| `MixFX<n>` | 16 bytes, 0–255, of the mix effect settings from byte 16(n−1), as below; written when any is not 0 |

Add `Z<z>` (for example `EQ1Z2`, `FILTR1Z2`) for a zone with its own EQ or
filter.

LoopTravel is per channel, not per zone. Stereo/Right playback follows its
master's choice. It does not enable a loop: the existing LoopMode still
controls Off, On, Gated, Scrub and ScrIn. Only nondefault 1 is written; a
missing line or an explicit 0 selects Wrap. Malformed values are ignored;
the last valid line wins. It is a preset setting, not a prefs.yml option.

ChokeGroup is per channel, not per zone. Stereo/Right uses the master’s group;
editing either side changes the master and retains the dormant right value.
The writer stores raw per-channel nondefault values so splitting a pair can
restore its earlier setting. Missing or explicit 0 means Off. Only a single
digit 0–8, optional whitespace and a trailing comment are accepted; malformed
lines do not replace a previous valid value. Last valid line wins.
A real trigger ends other voices in its group with a 96-frame (2 ms at 48 kHz)
output fade; a same-frame tie picks the lowest-numbered master. Choking does
not rewrite play mode, envelope, mute/solo, loop travel or engine ownership.
A stopped note stays silent until retrigger or preset replacement, including
when membership is changed to Off. Extension reload restores stock fallback
while its callbacks are removed. No new prefs.yml key is needed.

ZoneTail is channel-only, with the same master/dormant-right ownership as
ChokeGroup. The parser accepts an unsigned decimal 0–3000, optional whitespace
and a trailing comment. It rejects overflow, fractions, negative numbers and
zone-qualified keys without replacing an earlier valid value. Last valid line
wins; zero is omitted on save. It belongs in the preset, not `prefs.yml`.
The incoming zone keeps its ordinary envelope. The old source continues with
captured pitch, level, loop direction/bounds and filter/EQ state, fading out.
If the outgoing voice owns Speed or Grain, its captured engine continues under
the fade. Its transport and Grain settings remain independent of the new voice.
This behavior uses the same ZoneTail duration.

Units:

- Frequencies and cutoff: Hz. HPF: Hz, 0 for off.
- EQ gain: 0.1 dB. EQ q: 0 for the band's default shape, else 1–41.
- Filter type: 0 Off, 1 LP 24, 2 LP 12, 3 BP 24, 4 BP 12, 5 HP 24, 6 HP 12,
  7 Notch 24, 8 Notch 12, 9 Band Stop, 10 Dual L/BP.
- `FILTR`: cents.
- Grain size: 0.1 ms. Spray: ms. Detune: cents. Slide: 0.1%. Others: %.
- All three Speed keys hold a dial position, not a percentage or a pitch offset.
  Values −3…3 become 0 (Off); −4 and +4 are active unity speed. Negative values
  slow traversal and positive values accelerate it; the existing Reverse
  setting controls direction.
- `SpeedRel<c>` multiplies the current pitch-derived playback speed. Each
  outward dial step changes the multiplier by 50 cents (2^(50/1200)). −28 is
  0.5×, +28 is 2×, −52 is 0.25×, +52 is 4×, −100 is 0.0625× (1/16×), and +100
  is 16×. −124 and +124 remain 0.03125× (1/32×) and 32×. The new
  endpoints −148 and +148 are 0.015625× (1/64×) and 64×.
  Pitch and pitch CV continue to set the audible grain pitch and the
  speed to which this multiplier applies. Off and both adjacent 1× positions
  use the same pitch-derived traversal rate. The native signed Q25 step
  saturates at approximately ±64 source frames per output frame; high pitch
  or sample-rate combinations can reach this limit before the dial endpoint.
- Legacy `Speed<c>` keeps its original absolute meaning, independent of PITCH:
  each outward step changes the ratio by 25 cents (2^(25/1200)); −52 is 50%,
  +52 is 200%, −100 is 25%, and +100 is 400% of the sample's recorded speed.
- CV source: −4 Off, −3 to −1 the channel's CV A–C, 0–23 inputs 1A–8C.
  Amount: −100 to 100.

Format 1 used `Grain` and `GrainCV` with no channel number: the playing
channel (0 for none) followed by the `Grain<c>` values. They load into all
eight channels.

Speed Off restores native traversal following pitch. Follow Pitch/Off is
omitted; Fixed/Off writes SpeedFixed with zero. Only one Speed key is written:
SpeedRel for Follow Pitch, SpeedFixed for Fixed, or Speed for a loaded legacy
absolute setting. If duplicate keys occur, the firmware's last valid line wins.
Invalid lines leave an earlier valid value alone. The reader accepts a complete
signed decimal integer with optional whitespace and a trailing comment.
Speed remains limited to -100..100; the wider domain applies to SpeedRel and
SpeedFixed. The modern Fixed transport uses the same signed native step limit
as Follow Pitch; legacy absolute retains its previous 16-frame cap.

Loading an old absolute preset preserves its speed and ordinary Speed edits
retain the original range. Reference displays Fixed with legacy help text;
explicitly editing Reference converts to the nearest modern 50-cent dial step.
Selecting Off in legacy mode still restores Follow Pitch. Changing Reference
between modern Follow Pitch and Fixed preserves the exact dial and On/Off state.

Pickup acquisition alone does not switch modes. Saving an active legacy setting
continues to write `Speed<c>`, preserving its meaning for older firmware.

A channel with Speed can have `Grain<c>`'s manual On field at either
0 or 1: Speed uses the shared engine without changing that manual choice.
Changing Grain On/Off preserves Speed; changing Speed preserves Grain. Repeating
the same Grain state does not restart the engine. With Grain Off, Speed uses a
separate internal profile and ignores stored texture fields/CV without changing
them. Waveform alignment is the global rear-card preference `SpeedAlign` (default
1). When it is 0, internal Spray comes from `SpeedSprayMs` (default 5, range
0–2000); alignment On ignores that Spray value. Stereo spread stays zero.
Neither preference is a preset field; manual Grain bypasses both. With Grain On, those fields/CV apply, except that active Speed temporarily
makes effective Scan 100%. Scan and its CV assignment remain saved. These
independent flags use the existing format-7 layout; no new fields are required.

Only one channel or Master/Stereo-Right pair can own the shared engine. Claiming
it clears other channels' manual Grain On and Speed. On loading a file with
multiple active owners, the first non-Stereo-Right channel with Speed takes
priority; if none has Speed, the first valid manual Grain On is used. Other
active choices are cleared, without changing their remaining grain settings.

```yaml
  ExtrasFormat : 18
  EQ1 : 1 80 150 30 0 1000 -45 12 10000 0 0
  EQCV1 : -4 100 -4 100 0 50 -4 100 -4 100 -4 100 -4 100
  FILT1 : 1 800 55 50
  FILT1Z1 : 6 3000 55 50
  Grain1 : 1 800 400 20 0 0 25 50 100 0 0 -60
  SpeedRel1 : -28
  LoopTravel1 : 1
  ChokeGroup1 : 1
  ChokeGroup3 : 1
```

## Time Lock and Mix field layout

- Time Lock tempo: 0 channel 1's (on channel 1, Own), 1 Own, 2 Speed,
  3 MIDI clock, 4 CV clock. Speed: 0.1%
  from 100%, −750 to 3000. Input: the CV clock's source, as CV source.
  Pulses: the CV clock's pulses a beat, 0 for 4. Absent numbers are 0, and
  input −4.

Mix effect bytes (signed values as 0–255, two's complement). All zero, or
no `MixFX` lines, means the defaults.

| Bytes | Settings |
| --- | --- |
| 0 | layout: 1 |
| 1–64 | channel 1–8 compressors, 8 bytes each: ratio threshold attack release drive gain mix sidechain |
| 65–72 | mix compressor, as a channel's |
| 73–80, 81–88 | channel 1–8 reverb sends, then delay sends, % |
| 89–94 | reverb algo, decay, damp, level, chorus rate, chorus depth |
| 95–100 | delay time, feedback, low cut, high cut, level, tempo |
| 101–132 | channel 1–8 send CV: source amount for reverb, then delay |
| 133–152 | CV source amount for decay, damp, reverb level, time, feedback, low cut, high cut, delay level, chorus rate, chorus depth |
| 153–160 | channel 1–8 send point: 0 Post (after level and mute), 1 Pre |
| 161, 162 | reverb_off, delay_off: 0 On, 1 Off |
| 163 | Fog selector: 1 alongside byte 89 = 2, otherwise use the base algorithm |

- Ratio: 0 Off, 1 1.5:1, 2 2:1, 3 3:1, 4 4:1, 5 6:1, 6 10:1, 7 20:1,
  8 Limit. Threshold: dB below full scale, 0–40. Attack: 0.05, 0.1, 0.2,
  0.5, 1, 2, 5, 10, 20, 50, 100 ms as 0–10. Release: 20, 50, 100, 200,
  500, 1000, 2000 ms as 0–6. Gain: dB. Drive, mix: %. Sidechain: 0 the
  channel itself, 1–8 a channel, 9 the Sample input.
- Algo: byte 89 is 0–9 for DEP-5 algorithms 1–9 and 11. Decay: 2–100;
  tenths of a second for Hall, 5 ms steps for nonlinear gates, relative feedback for Fog.
- Time: 1/16, 1/8T, 1/16D, 1/8, 1/4T, 1/8D, 1/4, 1/2T, 1/4D, 1/2, 1/1 as
  0–10. Low cut: Off, 20, 50, 100, 200, 400, 800 Hz as 0–6. High cut: 1, 2,
  3, 5, 8, 12 kHz, Off as 0–6. Tempo: 0 MIDI clock, 1–8 a channel's Time
  Lock tempo, 9–209 for 40–240 BPM.
- CV source and amount as above.


Time Lock is separate from relative Speed. Speed or Grain on a channel/pair
takes precedence; Reverse and Ping-pong bypass Time Lock. Moving Scrub bounds
bypass Time Lock until its foreground table matches the new bounds. The old
backward-tail hold remains in charge during contact. Time Lock currently does
not snapshot its transient-join renderer into outgoing ZoneTail voices: those
tails continue ordinary sample playback at their captured pitch.
