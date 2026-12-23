---
title: Specification
description: The Sheaf resource format specification, draft 0.3.
---

The current specification is **draft 0.3**. Breaking changes are expected before 1.0.

- [Read the specification](https://github.com/sheafpack/Sheaf/blob/main/spec/SPEC.md)
- [Normative SQL schema](https://github.com/sheafpack/Sheaf/blob/main/spec/schema/sheaf-0.3.sql)

## What it covers

- **The container:** a SQLite 3 database with its own application id, one resource per file.
- **Metadata:** identity, title, language, licence (SPDX and permitted uses) and provenance.
- **References:** pluggable reference schemes, with explicit versification mappings between them.
- **Tokens and layers:** the running text as tokens with stable ids, and annotation layers on tokens and spans.
- **Profiles:** Bibles, lexicons, commentaries, dictionaries and books.
- **Packs:** signed, compressed transport files, with a normative procedure for installing them safely.
- **Repositories:** static folders with a signed catalogue, for publishing and mirroring.

## Licence

The specification is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The schema files are [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). A royalty-free patent commitment will accompany the first non-draft release.

Questions and suggestions are welcome on [GitHub](https://github.com/sheafpack/Sheaf/issues).
