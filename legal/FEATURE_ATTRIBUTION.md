# Assimil8or feature credits

Original additions by vwal use the custom MIT-style non-commercial license in LICENSE.txt, which grants Rossum Electro-Music commercial use in official Assimil8or firmware. The upstream contributions retain their respective MIT licenses.

Upstream project: https://github.com/brandon-tallent/assimil8or-extended-firmware

## Polyphonic playing

**Poly groups** (This edition). Link settings across voices and keep individual overrides. Play chords through Locutus or allocate voices from one pitch CV and gate. A stereo pair takes one note. Choose whether to steal busy voices.

**Key splits and octave banks** (This edition). Give bass and lead separate ranges. Track the played note across Normal, Wide or custom zone splits. Bends stay on the selected sample.

**Voice variation and group trim** (This edition). Spread tuning, pan and level by voice. Leave headroom for chords with automatic or manual trim on the mix and effects sends.

## MIDI, MPE and monitoring

**MIDI Mapping** (This edition). Route velocity, note number, CCs, pressure or bend to CV inputs. Set the voltage range, curve and smoothing.

**Single and dual MPE zones** (This edition). Play each note with independent expression. Assign groups to the lower or upper zone and check incoming notes in MPE Monitor.

**Lift to Release** (This edition). Use key release velocity to shorten or lengthen a gated Native AR tail in ordinary Group MIDI or MPE.

**Performance and card handling** (This edition). Check audio timing, panel response and MIDI traffic under Utilities. The module reconnects a reinserted front card automatically and checks the matching rear-card extension at startup.

## Scrubbing & loop editing

**Sample markers on the Loop screens** (This edition). Use the green Sample Start and red Sample End triangles above the waveform to place the loop between the sample markers, even when zoomed in.

**Loop Boundaries** (This edition). Set one playback rule for all channels in Utilities → Preferences. Keep Native, shorten the loop at either marker with Mask, slide it inside with Clamp, or move a captured loop anywhere in the file with Free. Your programmed loop points stay intact.

**Scrub & ScrIn** (This edition). Scrub starts playback inside the loop. ScrIn plays from the sample start and catches the playhead as it enters the loop. Move the loop live with DATA 2. SMOOTH gives these two modes a gentler transition.

**Backward scrub & ping-pong** (This edition). When the moving loop end catches the playhead, choose a short playing window at the edge or a restart from the loop start. Set loop travel to Ping-pong to alternate direction at the boundaries, including with Speed or Grain.

**Waveform zoom & fine scrub** (This edition). Press and turn DATA 1 to zoom as far as one source frame per display column. Local vertical scaling reveals quiet detail. Hold DATA 1 and turn DATA 2 for fine boundary edits. Hold LOOP MODE to reposition the pot for another sweep.

## Pitch, timing & grains

**Pitch-preserving Speed** (Tallent + this edition). Our Speed control builds on Tallent’s grain engine. Set 1/64×–64×. Follow Pitch scales the pitched playback rate. Fixed keeps movement at the chosen rate as MIDI notes or pitch CV change the tuning. Stereo-aligned overlaps reduce flanging in Speed-only playback.

**Grain & Grain CV** (Tallent + this edition). Tallent’s engine layers up to eight grains, with CV control of size, overlap, spray and more. We gave manual Grain and Speed independent controls. Use either or combine them on one active channel or stereo pair.

**Time Lock** (Brandon Tallent). Retune rhythmic loops while keeping their hits in time. Use the loop’s own tempo, a percentage of it, MIDI or CV clock, or follow channel 1. Each zone can have its own beat count.

## Envelopes & zone transitions

**Triggered AHD & repeat** (This edition). Give each trigger a timed Attack, Hold and Decay. While latched, repeat on each audio loop or let the envelope cycle at its own rate. Choose Native AR for the stock envelope.

**Zone Tail & Re-attack** (This edition). Let the outgoing zone keep playing and fade for up to three seconds as the next zone begins. Independently restart the incoming attack on a held zone change. Tails work with ordinary playback, Speed and Grain.

**Mutual choke groups** (This edition). Assign channels to any of eight groups. Trigger one member to stop the others with a short fade, as with open and closed hi-hats. A linked stereo pair acts as one voice.

## Tone, dynamics & mix effects

**EQ & multimode filter** (Brandon Tallent). Shape a whole channel or override an individual zone with three-band EQ, a high-pass stage and a resonant multimode filter. Assign CV to tone controls and offset the right filter cutoff on a stereo pair.

**Channel & mix compressors** (Brandon Tallent). Use drive, makeup gain and parallel compression on each channel and the mix outputs. A channel or the Sample input can drive the sidechain.

**Reverb, chorus & tempo delay** (Tallent + this edition). Tallent’s shared effects add reverb, gated reverb, chorus and tempo-synced ping-pong delay to the mix outputs, with pre/post sends per channel. We added independent Reverb and Delay bypass with fade-out and retained settings, and DATA 2 editing on the effects pages. Fog adds a gently moving stereo tail derived from Émilie Gillet’s Mutable Instruments Beads reverb.

## Front panel & resampling

**DATA 2 soft pickup** (This edition). Enable pickup to catch the stored value before a change takes effect. The triangle points toward it, a bar appears as you approach, and a dot confirms the lock. The same shapes work in High Contrast.

**High Contrast & panel shortcuts** (Tallent + this edition). Tallent added a white high-contrast display, fine and coarse editing and reset gestures. We added directional DATA 2 switching on supported On/Off fields, a neutral Pitch notch, and hold-DATA 1 shortcuts for neutral Pitch and Speed Off.

**Resample the selected channel** (Tallent + this edition). Tallent’s recorder captures a channel or its linked stereo pair. Our shortcut works from any page. Hold SAMPLE and tap SAMPLING SETUP, tap SAMPLE again to stop, then choose OK to place the verified take in the next empty zone or Erase to discard it.

## Card, presets & MIDI

**Folder loading & preset editing** (Tallent + this edition). Tallent sped up folder loads and made extended settings follow native copy, clone and zone operations. We carry our added fields through those operations and check the complete preset or preferences write before reporting success. Removing a zone over MIDI keeps its WAV available to other presets.

**Global preferences** (This edition). Tune pickup sensitivity, approach width and indicator timeout in prefs.yml. Set scrub smoothing, backward hold or restart, and Speed alignment or spray there too. Soft Pickup can also be switched on the module.

**Locutus MIDI remote control** (Tallent + this edition). Tallent’s SysEx interface edits presets, browses and auditions samples, transfers small WAVs, reads waveforms and screen pixels, operates the panel and controls recording. Our additions include Speed readback and automation for Speed reference, loop travel and choke groups.
