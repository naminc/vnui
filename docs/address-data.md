# Administrative divisions

The address picker bundles Vietnamese names, codes and parent relationships for 34 provincial units and 3,321 commune-level units. It includes wards, communes and special zones. Codes are strings so leading zeroes survive form submission. The data contains no resident records or geographic polygons.

The snapshot is dated **20 September 2026**. It reflects the national two-level hierarchy established in July 2025 and includes the Bắc Ninh changes effective in September 2026. Its last included resolution is **388/NQ-UBTVQH16**. [2025 national code list](https://vanban.chinhphu.vn/?classid=0&docid=214409&pageid=27160) · [Bắc Ninh resolution](https://vanban.chinhphu.vn/?docid=219223&pageid=27160) · [National Statistics Office directory and resolutions](https://danhmuchanhchinh.nso.gov.vn/NghiDinh.aspx)

The redistributable source is Thang Le Quoc’s Vietnamese Provinces Database v5.2.0, derived from the statistics office’s administrative directory. The importer extracts the Vietnamese display names and codes and preserves the supplied parent relationships. The embedded upstream MIT license must accompany distributed copies. [Pinned upstream revision](https://github.com/thanglequoc/vietnamese-provinces-database/tree/62b1abdfe39625289c37a58ef6678e9db3d37f84) · [Upstream license](https://github.com/thanglequoc/vietnamese-provinces-database/blob/62b1abdfe39625289c37a58ef6678e9db3d37f84/LICENSE)

## Reproduce or refresh

Run `node packages/registry/src/data/addresses.import.mjs` from the repository root with Node.js 22 or later. Internet access is needed only for this maintainer operation. The importer verifies both upstream files by SHA-256 and checks code shape, uniqueness, parent codes and row counts before writing the TypeScript snapshot.

For a new release, review the effective decrees and changes in the official directory, then update the commit, expected digests, counts and metadata in the importer. Regenerate the file and inspect changes to identifiers and labels before rebuilding the registry. Persist the snapshot version with saved addresses if your app needs to reproduce historical labels. Records and boundaries can change after the snapshot date. Automatic migration of addresses predating the 2025 reorganization requires a separate historical crosswalk.
