# Assimil8or 3.04+c1 preset format

The firmware writes `ExtrasFormat : 18` in Rossum’s `prstNNN.yml` presets.
Tallent’s EQ, filter, Grain, Time Lock and Mix fields retain their original
names. Additional fields store Speed, loop travel, choke groups, zone tails,
zone re-attack and envelope settings. Stock firmware drops unrecognized
extension lines when saving. The field descriptions below specify which
defaults are omitted.

`ZoneTail<c>` is the outgoing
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
