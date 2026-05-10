import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Importe tes composants ici
import { QuizListComponent } from './quizzes/quiz-list/quiz-list.component';
import { EditQuizComponent } from './quizzes/edit-quiz/edit-quiz.component';
import { QuestionFormComponent } from './questions/question-form/question-form.component';

const routes: Routes = [
  { path: '', redirectTo: '/quiz-list', pathMatch: 'full' },
  { path: 'quiz-list', component: QuizListComponent },
  { path: 'edit-quiz/:id', component: EditQuizComponent },
  { path: 'question/:id', component: QuestionFormComponent},
  // Route "Wildcard" : si l'URL n'existe pas, on redirige vers la liste
  { path: '**', redirectTo: '/quiz-list' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }