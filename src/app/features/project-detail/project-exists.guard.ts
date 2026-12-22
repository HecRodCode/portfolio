import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { findProject } from '../../data/projects';

/** An unknown slug sends the visitor to the project list instead of an empty page. */
export const projectExists: CanActivateFn = (route) =>
  findProject(route.paramMap.get('slug')) !== undefined ||
  inject(Router).createUrlTree(['/', route.parent?.paramMap.get('lang') ?? '', 'projects']);
