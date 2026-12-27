import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Project } from '../../models/project';

/** Cover of a project: its site in a browser window, its app in phones, or its pipeline. */
@Component({
  selector: 'app-project-cover',
  imports: [TranslocoPipe],
  templateUrl: './project-cover.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCover {
  readonly project = input.required<Project>();
  /** `sizes` of the browser screenshot, which depends on where the cover is shown */
  readonly sizes = input('100vw');
  /** Load it right away: for covers visible when the page opens */
  readonly priority = input(false);

  protected readonly loading = computed(() => (this.priority() ? 'eager' : 'lazy'));
  protected readonly host = computed(() => {
    const demo = this.project().links.demo;
    return demo && new URL(demo).hostname;
  });
}
