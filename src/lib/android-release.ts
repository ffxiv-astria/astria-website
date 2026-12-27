export interface AndroidRelease {
  versionName: string;
  size: number;
}

/** 校验下载站的 latest.json；内容不完整时返回 null，页面只保留下载按钮。 */
export function parseAndroidRelease(value: unknown): AndroidRelease | null {
  if (typeof value !== 'object' || value === null) return null;
  const { versionName, size } = value as Record<string, unknown>;
  if (typeof versionName !== 'string' || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.]+)?$/.test(versionName)) return null;
  if (typeof size !== 'number' || !Number.isFinite(size) || size <= 0) return null;
  return { versionName, size };
}

export function describeAndroidRelease(release: AndroidRelease): string {
  return `当前版本 ${release.versionName} · ${Math.round(release.size / 1024 / 1024)} MB`;
}
