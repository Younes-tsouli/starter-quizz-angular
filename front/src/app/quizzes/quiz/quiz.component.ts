import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Quiz } from '../../../models/quiz.model';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss'],
})
export class QuizComponent implements OnInit {
  /**
   * Input here could be undefined, if the parent component doesn't give any quiz.
   * If you remove `undefined`, you will have an error saying:
   * "Property 'quiz' has no initializer and is not definitely assigned in the constructor."
   * We can also define the initial value of the quiz in the constructor.
   */
  @Input()
  quiz: Quiz | undefined;

  @Output()
  quizDeletion: EventEmitter<Quiz> = new EventEmitter<Quiz>();

  constructor() {}

  ngOnInit() {
    if (this.quiz) {
      console.log(`le id est = ${this.quiz.id}`)
    }
  }

  deleteQuiz() {
    if (this.quiz) this.quizDeletion.emit(this.quiz);
  }
}
