import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Quiz } from '../models/quiz.model';
import { QUIZ_LIST } from '../mocks/quiz-list.mock';

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  /**
   * Services Documentation:
   * https://angular.io/docs/ts/latest/tutorial/toh-pt4.html
   */

   /**
    * The list of quiz.
    * The list is retrieved from the mock.
    */
  private quizzes: Quiz[] = QUIZ_LIST;

  /**
   * Observable which contains the list of the quiz.
   * Naming convention: Add '$' at the end of the variable name to highlight it as an Observable.
   */
  public quizzes$: BehaviorSubject<Quiz[]> = new BehaviorSubject(QUIZ_LIST);

  constructor() {
  }

  addQuiz(quiz: Quiz) {
  // Étape 1 : Ajout du nouveau quiz dans la liste (le tableau array)
  this.quizzes.push(quiz);

  // Étape 2 : Mise à jour de l'observable avec la nouvelle valeur
  // On diffuse la nouvelle liste complète à tous les abonnés
  this.quizzes$.next(this.quizzes);
}
}
