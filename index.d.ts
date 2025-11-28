
/**
 * push an action to the caller stack of back button handler
 * @param callback a function that is called when the back button is pressed
 * 
 * you should return `false` if the action was not handle by the caller, in this case the action will bubble downward to the previous subscription instead.
 * 
 * by default `true` is returned in the callback argument (i.e the action was handled by the caller)
 * 
 * a function for unsubscribing is return
 */
export function pushBackListener(callback: () => boolean | undefined): () => void;

export function useBackButton<T extends () => boolean | unknown>(callback: T, disabled?: boolean | undefined): T;