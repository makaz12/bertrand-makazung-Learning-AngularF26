import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ErrorService } from './shared/errorService/error-service';
import { PreferedService } from './shared/preferedService/prefered-service';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { MatListItem, MatNavList } from '@angular/material/list';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ProjectCardList } from './feature/project-card/project-card-list';


@Component({
  imports: [
    RouterOutlet,
    MatSidenav,
    MatSidenavContainer,
    MatNavList,
    MatListItem,
    RouterLink,
    MatSidenavContent,
    MatToolbar,
    MatIconButton,
    MatIcon,
    MatButton,
    ProjectCardList,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  errorService = inject(ErrorService);
  readonly preferedService = inject(PreferedService);

  private breakPointObserver = inject(BreakpointObserver);

  //background change
  readonly preferenceService = inject(PreferedService);

  isHandset = toSignal(
    this.breakPointObserver.observe(Breakpoints.Handset).pipe(map((result) => result.matches)),
    {
      initialValue: false,
    },
  );
}
