import { Component, computed, effect, inject, input, afterNextRender, ElementRef, viewChild, asNativeElements } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { ProjectService } from '../../shared/services/project-service';
import { ValidationError } from '@angular/forms/signals';
import { MatError, MatFormField, MatHint, MatInput, MatLabel } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatButton } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatInput,
    MatSelect,
    MatOption,
    MatHint,
    MatError,
    MatButton,
  ],
  selector: 'app-form',
  styleUrl: './form.css',
  templateUrl: './form.html',
})
export class Form {
  firstField = viewChild<ElementRef<HTMLInputElement>>('firstField');
  private fb = inject(FormBuilder).nonNullable;
  private service = inject(ProjectService);
  readonly projectId = input<string>(); // private project = inject();
  private snackBar = inject(MatSnackBar);

  // project = this.service.projectList;

  projectForm = this.fb.group(
    {
      name: ['', [Validators.required, this.nameValidator()]],
      imagePath: [''],
      videoPath: [''],
      description: ['', [Validators.required, Validators.maxLength(70)]],
      // programmingLanguages: this.fb.control<string[]>([], Validators.required),
      // tools: this.fb.control<string[]>([], Validators.required),
      // skills: this.fb.control<string[]>([], Validators.required),
      languages: ['', Validators.required],
      tools: ['', Validators.required],
      skills: ['', Validators.required],
      status: this.fb.control<'in-progress' | 'completed'>('completed'),
    },
    { validators: this.sameNameAndDesc() },
  );

  //convert the user's input before sending it to the service
  constructor() {
    effect(() => {
      // const project = this.;
      const project = this.project();
      if (project) {
        console.log(project);
        // this.projectForm.patchValue(project);
        //convert array back to string
        this.projectForm.patchValue({
          ...project,
          languages: project.languages.join(', '),
          tools: project.tools.join(', '),
          skills: project.skills.join(', '),
        });
      }
    });
    //use afteNextRender because even though the element is created, thr focus cannot be applied until it is rendered on the screen
    afterNextRender(() => {
      this.firstField()?.nativeElement.focus();
    });
  }

  //checks that the user does not enter an input that is not accepted
  nameValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value == 'bad word' && control.value == 'not good') {
        return { invalidProject: true };
      }
      return null;
    };
  }

  //uses cross-validation to check if name and description have the same value and returns error if true
  sameNameAndDesc(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const name = control.get('name');
      const description = control.get('description');
      return name && description && name.value === description.value
        ? { unambiguousRole: true }
        : null;
    };
  }

  project = computed(() => this.service.projectList().find((b) => b.id === this.projectId()));

  onSubmit(): void {
    if (this.projectForm.invalid) {
      this.projectForm.markAllAsTouched();
      return;
    }

    const value = this.projectForm.getRawValue();
    // const project = this.service.projectList;
    // const nextId = project().length>0 ? Math.max(...project().find(p =>p.id)) + 1 : 1;

    //convert the user's input before sending it to the service
    const projectData = {
      ...value,
      languages: value.languages.split(',').map((s) => s.trim()),
      tools: value.tools.split(',').map((s) => s.trim()),
      skills: value.skills.split(',').map((s) => s.trim()),
    };
    //checks the last id and increments by 1
    const nextId = String(
      this.service.projectList().length > 0
        ? Math.max(...this.service.projectList().map((p) => Number(p.id))) + 1
        : 1,
    );
    let newVal;
    const existingProject = this.project();
    // checks if an existing project is selected
    if (existingProject) {
      this.service.updateProject(Number(existingProject.id), projectData);
      this.onComplete('Project updated')
    } else {
      this.service.addProject({
        html_url: '',
        private: false,
        id: nextId,
        ...projectData,
      });
      this.onComplete('Project added')
    }
    this.projectForm.reset();

    console.log(value);
  }

  onComplete(text: string){
    this.snackBar.open('Project created', 'OK', { duration: 2000 });
  }

  // protected readonly onsubmit = onsubmit;
}
