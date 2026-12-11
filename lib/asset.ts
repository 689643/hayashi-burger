/** public/ 配下のファイルへのパスに basePath を付与（GitHub Pages のサブパス配信用） */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const asset = (path: string) => (path.startsWith("/") ? `${BASE_PATH}${path}` : path);
