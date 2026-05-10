import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Validators } from '@angular/forms';

import { QuizService } from '../../../services/quiz.service';
import { Quiz } from '../../../models/quiz.model';

@Component({
  selector: 'app-quiz-form',
  templateUrl: './quiz-form.component.html',
  styleUrls: ['./quiz-form.component.scss'],
})
export class QuizFormComponent implements OnInit {
  // Note: We are using here ReactiveForms to create our form. Be careful when you look for some documentation to
  // avoid TemplateDrivenForm (another type of form)

  /**
   * QuizForm: Object which manages the form in our component.
   * More information about Reactive Forms: https://angular.io/guide/reactive-forms#step-1-creating-a-formgroup-instance
   */
  public quizForm: FormGroup;
  public themesList: String[] = ['actor', 'sports', 'cuisine'];

  constructor(
    public formBuilder: FormBuilder,
    public quizService: QuizService,
  ) {
    // Form creation
    this.quizForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      theme: ['', Validators.required],
      questions: ['', Validators.required],
      creationDate: [new Date().toLocaleDateString('FR-fr')],
    });
  }

  ngOnInit() {}

  addQuiz() {
    // 1. We retrieve here the quiz object from the quizForm and we cast the type "as Quiz".
    const quizToCreate: Quiz = this.quizForm.getRawValue() as Quiz;

    // Do you need to log your object here in your class? Uncomment the code below
    // and open your console in your browser by pressing F12 and choose the tab "Console".
    // You will see your quiz object when you click on the create button.
    // console.log('Add quiz: ', quizToCreate);

    // Now, add your quiz in the list!
    // 2. APPEL AU SERVICE : On envoie le nouveau quiz au service
    this.quizService.addQuiz(quizToCreate);

    // 3. Optionnel : Réinitialiser le formulaire après l'ajout
    this.quizForm.reset();

    // On remet la date par défaut pour le prochain quiz
    this.quizForm.patchValue({
      creationDate: new Date().toLocaleDateString('fr-FR'),
    });
  }
  patchQuiz() {
    this.quizForm.patchValue({
      name: 'younes',
      theme: 'art',
      questions: 'is a good person?',
    });

    console.log('Valeurs après patch :', this.quizForm.value);
    console.log('Erreurs name :', this.quizForm.get('name')?.errors);
    console.log('Erreurs questions :', this.quizForm.get('questions')?.errors);
  }
}
