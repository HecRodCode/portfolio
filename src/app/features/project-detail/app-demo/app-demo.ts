import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { AppDemo as AppDemoData } from '../../../shared/models/project';
import { Icon } from '../../../shared/ui/icon/icon';

/** Demo of a mobile app: a recorded walkthrough inside a phone, and its main screens. */
@Component({
  selector: 'app-app-demo',
  imports: [TranslocoPipe, Icon],
  templateUrl: './app-demo.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppDemo {
  readonly demo = input.required<AppDemoData>();
  /** Translation key of the project: `projects.items.<key>` */
  readonly base = input.required<string>();

  protected readonly started = signal(false);
  protected readonly screens = computed(() =>
    this.demo().screens.map((id) => ({
      id,
      image: `${this.demo().folder}/${id}.webp`,
      key: `${this.base()}.demo.screens.${id}`,
    })),
  );

  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('video');

  /** The big button gives way to the browser's own controls, which also take the focus. */
  protected play(): void {
    const video = this.video().nativeElement;
    this.started.set(true);
    video.controls = true;
    video.focus();
    // Rejected when the browser blocks it: the controls are there to try again.
    video.play()?.catch(() => undefined);
  }
}
