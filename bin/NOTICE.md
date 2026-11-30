# Bundled executable inventory

`bundled-tool` is a precompiled self-contained executable (Mach-O arm64). It statically embeds `zlib@1.2.11` (Zlib license), which is intentionally vulnerable (CVE-2018-25032, CVE-2022-37434; fixed in 1.2.12 / 1.2.13). The component and version are also recorded in `bundled-tool.dependencies.txt` and in the executable's embedded strings (`zlibVersion()` and the `deflate 1.2.11` / `inflate 1.2.11` copyright banners) so binary scanners can identify the relationship.

zlib (C) 1995-2017 Jean-loup Gailly and Mark Adler.
