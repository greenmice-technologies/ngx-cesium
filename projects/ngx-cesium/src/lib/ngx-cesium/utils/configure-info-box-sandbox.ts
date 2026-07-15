/**
 * Cesium's InfoBox iframe is created with a restrictive sandbox that omits
 * `allow-scripts`. Entity descriptions written via innerHTML then fail with:
 * "Blocked script execution in 'about:blank' because the document's frame
 * is sandboxed and the 'allow-scripts' permission is not set."
 */
export function configureInfoBoxSandbox(viewer: { infoBox?: { frame?: HTMLIFrameElement } } | null | undefined): void {
  const frame = viewer?.infoBox?.frame;
  if (!frame) {
    return;
  }

  const sandbox = frame.sandbox;
  if (!sandbox.contains('allow-scripts')) {
    sandbox.add('allow-scripts');
  }

  const initialized = frame.contentDocument?.body?.querySelector('.cesium-infoBox-description');
  if (!initialized) {
    frame.src = 'about:blank';
  }
}
