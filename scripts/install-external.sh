#!/bin/sh
# moment@2.29.1 is intentionally vulnerable (CVE-2022-24785, CVE-2022-31129; fixed in 2.29.4).
set -eu
mkdir -p .external
curl --fail --location --silent --show-error \
  https://registry.npmjs.org/moment/-/moment-2.29.1.tgz \
  --output .external/moment-2.29.1.tgz
tar -xzf .external/moment-2.29.1.tgz -C .external
printf 'Downloaded moment@2.29.1 into .external/package\n'
