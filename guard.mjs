export function allowed(action, context = {}) {
  if (action === 'read') return true;
  return action === 'sync' && context.clean === true &&
    context.currentHead === context.reviewedHead;
}
