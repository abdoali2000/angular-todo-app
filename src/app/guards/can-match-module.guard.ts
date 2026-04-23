import { CanActivateFn } from '@angular/router';

export const canMatchModuleGuard: CanActivateFn = (route, state) => {
  return true;
};
