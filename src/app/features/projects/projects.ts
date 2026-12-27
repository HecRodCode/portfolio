import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LanguageService } from '../../core/i18n/language.service';
import { PROJECTS } from '../../data/projects';
import { Icon } from '../../shared/ui/icon/icon';
import { ProjectCover } from '../../shared/ui/project-cover/project-cover';

/** Technologies shown on a card; the detail page lists them all. */
const MAIN_STACK = 4;

@Component({
  selector: 'app-projects',
  imports: [RouterLink, TranslocoPipe, Icon, ProjectCover],
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly lang = inject(LanguageService).current;
  protected readonly projects = PROJECTS.map((project) => ({
    ...project,
    mainStack: project.stack.slice(0, MAIN_STACK),
    moreStack: Math.max(project.stack.length - MAIN_STACK, 0),
  }));
  /** Two cards per row on wide screens, one below */
  protected readonly coverSizes = '(min-width: 64rem) 34rem, 92vw';
}
