import { Directive, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../../../feature/confirmDialog/confirm-dialog/confirm-dialog';

@Directive({
  selector: '[appRemove]',
  host: {
    '(click)': 'ask()'
  },
})
export class Remove {
  message = input('', { alias: 'appRemove' });
  protected confirmed = output();

  private dialog = inject(MatDialog);

  ask(){
    this.dialog.open(ConfirmDialog, {
      data: this.message()
    }).afterClosed().subscribe(result =>{
      if (confirm(this.message())) {
        this.confirmed.emit();
      }
    })

  }
}
