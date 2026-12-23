---
title: Tools
description: The Sheaf reference tools, written in Rust.
---

The reference tools are written in Rust and licensed MIT or Apache-2.0. The source is on [GitHub](https://github.com/sheafpack/Sheaf).

## The `sheaf` command

One command reads, validates, converts, signs and publishes resources:

```sh
cargo build --release
./target/release/sheaf validate wlc.sheaf
./target/release/sheaf verse wlc.sheaf "Gen 1:1" --words
./target/release/sheaf find wlc.sheaf H430
./target/release/sheaf pack wlc.sheaf -o wlc.sheafpack --key publisher.key --sequence 1
./target/release/sheaf repo build *.sheafpack -o site --name "My library" --key repo.key --sequence 1
```

## Converters

Each converter records the licence and provenance of what it converts, and refuses content with an unknown licence.

- **Open Scriptures Hebrew Bible:** the Westminster Leningrad Codex with morphology.
- **STEPBible:** the Greek New Testament with all major editions, and the TBESG and TBESH lexicons.
- **Berean Standard Bible:** aligned word for word to the Hebrew and Greek.
- **USFM:** Bibles such as those from eBible.org.
- **CCEL ThML:** commentaries.
- **EPUB:** books, converted once into Sheaf books (books locked with DRM are refused).

## Libraries

| Crate | Purpose |
|---|---|
| `sheaf-refs` | Bible books and reference parsing |
| `sheaf-core` | Read and write `.sheaf` files, versification mapping, validation |
| `sheaf-pack` | Signed packs and repositories |
| `sheaf-fetch` | Download repositories and packs over HTTPS, optionally through Tor |
| `sheaf-conformance` | Check imports against independent data |
