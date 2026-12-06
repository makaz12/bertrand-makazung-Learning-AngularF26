import { Component, computed, inject, signal } from '@angular/core';
import { ProjectCardListItem } from './project-card-list-item/project-card-list-item';
import { ContentEvent } from '../../shared/events/content-event';
import { ProjectService } from '../../shared/services/project-service';
import { RouterLink, RouterOutlet} from '@angular/router';
import { form } from '@angular/forms/signals';
import { Guard } from '../../shared/services/guard/guard';
import { LoadingService } from '../../shared/loadingService/loading-service';
import { DatePipe, DecimalPipe } from '@angular/common';
import { PreferedService } from '../../shared/preferedService/prefered-service';
import { HighLight } from '../../shared/directives/highLight/high-light';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { httpResource } from '@angular/common/http';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { Project } from '../../shared/models/project';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIcon } from '@angular/material/icon';
import { MatListItem, MatNavList } from '@angular/material/list';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';


@Component({
  imports: [
    ProjectCardListItem,
    RouterLink,
    DatePipe,
    DecimalPipe,
    HighLight,
    MatToolbar,
    MatButton,
    MatIconButton,
    MatProgressSpinner,
    MatPaginator,
    MatIcon,
    MatListItem,
    MatNavList,
    MatSidenav,
    MatSidenavContainer,
    MatSidenavContent,
  ],

  selector: 'app-project-card',
  styleUrl: './project-card.css',
  templateUrl: './project-card.html',
})
export class ProjectCardList {
  protected projectService = inject(ProjectService);

  //background change
  readonly preferenceService = inject(PreferedService);

  projectList = this.projectService.projectList;

  guard = inject(Guard);

  loadingService = inject(LoadingService);

  date = Date.now();



  //snackBAr
  private snackBar = inject(MatSnackBar);

  //pagination
  pageIndex = signal(0);
  pageSize = signal(20);

  projects = httpResource<Project[]>(
    () => ({
      url: 'https://api.github.com/users/makaz12/repos',
      params: {
        page: this.pageIndex() + 1,
        per_page: this.pageSize(),
      },
    }),
    {
      defaultValue: [],
    },
  );

  //Github repo endpoint returns an array
  user = httpResource<{ public_repos: number }>(() => 'https://api.github.com/users/makaz12');
  total = computed(() => this.user.value()?.public_repos);

  onPage(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  openedProjects: number[] = [];
  //event handler reads from project item
  protected handleEvent(event: ContentEvent) {
    this.projectService.removeProject(event.id);

    this.snackBar.open('Projedt  removed', 'OK', { duration: 2500 });
  }

  protected readonly form = form;


}
