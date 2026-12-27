import { site } from '../data/site';
import { describeAndroidRelease, parseAndroidRelease } from '../lib/android-release';

// 版本号在打开页面时读取，发布新版 Android 后不用重新部署官网。
const targets = document.querySelectorAll<HTMLElement>('[data-android-version]');
if (targets.length > 0) {
  try {
    const response = await fetch(`${site.androidDownloadURL}/latest.json`, {
      signal: AbortSignal.timeout(8000),
    });
    const release = response.ok ? parseAndroidRelease(await response.json()) : null;
    if (release) {
      for (const target of targets) {
        target.textContent = describeAndroidRelease(release);
        target.hidden = false;
      }
    }
  } catch {
    // 读取失败时不显示版本，下载按钮不受影响。
  }
}
