import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { map } from 'rxjs';
import { LanguageService } from '../../core/i18n/language.service';
import { findProject } from '../../data/projects';
import { ExternalLink } from '../../shared/directives/external-link';
import { Icon } from '../../shared/ui/icon/icon';
import { ProjectCover } from '../../shared/ui/project-cover/project-cover';
import { AppDemo } from './app-demo/app-demo';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, TranslocoPipe, Icon, ExternalLink, ProjectCover, AppDemo],
  templateUrl: './project-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetail {
  protected readonly lang = inject(LanguageService).current;

  private readonly slug = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((params) => params.get('slug'))),
  );
  /** The route guard guarantees the slug exists. */
  protected readonly project = computed(() => findProject(this.slug()));
  protected readonly base = computed(() => `projects.items.${this.project()?.key}`);
  protected readonly coverSizes = '(min-width: 56rem) 48rem, 92vw';
}
