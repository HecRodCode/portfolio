import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LanguageService } from '../../core/i18n/language.service';
import { PROJECTS } from '../../data/projects';
import { Icon } from '../../shared/ui/icon/icon';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, TranslocoPipe, Icon],
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly lang = inject(LanguageService).current;
  protected readonly projects = PROJECTS;
}
