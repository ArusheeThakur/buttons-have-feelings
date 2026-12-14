// URL for a file in public/, prefixed with the deploy base path (/buttons-have-feelings/).
// Use for everything loaded at runtime: HDRIs, textures, fonts, models.
//   <Environment files={asset("hdri/studio_small_08_1k.hdr")} />
//   useTexture(asset("textures/knitted_fleece/diff_1k.jpg"))
// Files imported from src/ (import url from "./x.png") are already handled by Vite.
export const asset = (path: string): string => import.meta.env.BASE_URL + path.replace(/^\/+/, "")
