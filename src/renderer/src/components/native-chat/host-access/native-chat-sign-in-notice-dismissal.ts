const STORAGE_KEY_PREFIX = 'orca.nativeChat.signInNotice.dismissed'

export function nativeChatSignInNoticeDismissalKey(
  agent: string,
  account: string | undefined
): string {
  return `${STORAGE_KEY_PREFIX}.${agent}${account ? `.${account}` : ''}`
}

export function isNativeChatSignInNoticeDismissed(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

export function dismissNativeChatSignInNotice(key: string): void {
  try {
    window.localStorage.setItem(key, '1')
  } catch {}
}
