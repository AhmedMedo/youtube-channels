# Ep 4 direction files

`ins/b01.txt` ... `ins/b10.txt` are the delivery directions used for Ep 4, one per beat. They are direction
only - nothing here is audio, and no spoken line lives in this folder. The spoken lines are the `text` fields in
`../beats.json`.

Every file starts with the same fixed narrator sentence and then adds that beat's own direction. Keep that opening
sentence byte-identical when writing a new episode's directions; it is what holds the voice steady across beats and
episodes. It is quoted in [`../../VOICE.md`](../../VOICE.md).

To regenerate the voice for a beat, call Google's Gemini API text-to-speech with voice Leda, the beat's text from
`../beats.json`, and `ins/<id>.txt` as the style instruction. Request shape and the voice list are in Google's docs:
<https://ai.google.dev/gemini-api/docs/speech-generation>
