import { Component, input, output } from '@angular/core';
import { Project } from '../../../shared/models/project';
import { ContentEvent } from '../../../shared/events/content-event';
import {RouterLink} from '@angular/router';
import {Guard} from '../../../shared/services/guard/guard';
import {TitleCasePipe} from '@angular/common';
import { DescShortPipe } from '../../../shared/pipes/descShort/desc-short-pipe';
import {RepoNamePipe} from '../../../shared/pipes/repoName/repo-name-pipe';
import {HighLight} from '../../../shared/directives/highLight/high-light';
import { Remove } from '../../../shared/directives/remove/remove';
import { MatButton } from '@angular/material/button';
import { MatBadge } from '@angular/material/badge';

@Component({
  imports: [
    RouterLink,
    TitleCasePipe,
    DescShortPipe,
    RepoNamePipe,
    HighLight,
    Remove,
    MatButton,
    MatBadge,
  ],
  selector: 'app-project-card-list-item',
  styleUrl: './project-card-list-item.css',
  templateUrl: './project-card-list-item.html',
  hostDirectives: [
    {
      directive: HighLight,
      inputs: ['appHoghlight: highlightColour'],
    },
  ],
})
export class ProjectCardListItem {
  //receives projects from the projectList array
  project = input.required<Project>();

  //flows data up to the parent
  contentEvent = output<ContentEvent>();
  // opened = output<Project>()
  expanded = false;
  //emits the event action
  toggle(): void {
    this.contentEvent.emit({
      id: Number(this.project().id),
      action: 'opened',
    });
  }

  isFirst = input(false);
  isLast = input(false);

  // protected detail(event:Project){
  //   this.project.
  // }
  protected readonly Number = Number;
}
