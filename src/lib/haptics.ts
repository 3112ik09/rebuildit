/** navigator.vibrate wrappers. Silent no-ops where unsupported (iOS Safari). */
function buzz(p: number | number[]) {
  try {
    navigator.vibrate?.(p)
  } catch {
    /* ignore */
  }
}
export const hapticSnap = () => buzz(30)
export const hapticError = () => buzz([20, 40, 20])
export const hapticTap = () => buzz(10)
export const hapticWin = () => buzz([30, 50, 30, 50, 90])
