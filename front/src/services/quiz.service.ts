import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Quiz } from '../models/quiz.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class QuizService {
  private quizzes: Quiz[] = [];
  dataUrl: string = 'http://localhost:9428/api/quizzes';

  /**
   * Observable which contains the list of the quiz.
   * Naming convention: Add '$' at the end of the variable name to highlight it as an Observable.
   */
  public quizzes$: BehaviorSubject<Quiz[]> = new BehaviorSubject<Quiz[]>([]);

  constructor(private http: HttpClient) {
    // charger les données
    this.getQuizzes();
  }

  addQuiz(quiz: Quiz) {
    console.log("Données envoyées au serveur :", quiz); // <--- Vérifie ceci dans la console
    // Étape 1 : Ajout du nouveau quiz dans la liste (le tableau array)
    if (!quiz.name) return;
    // On fait le POST et on S'ABONNE (subscribe) pour déclencher l'envoi
    this.http.post<Quiz>(this.dataUrl, quiz).subscribe((newQuizFromServer) => {
      // Étape 1 : On ajoute le quiz
      this.quizzes.push(newQuizFromServer);

      // Étape 2 : On informe les voisins
      this.quizzes$.next(this.quizzes);
    });

    // Étape 2 : Mise à jour de l'observable avec la nouvelle valeur
    // On diffuse la nouvelle liste complète à tous les abonnés
  }
  deleteQuiz(quiz: Quiz) {
    const urlWithId = `${this.dataUrl}/${quiz.id}`;
    this.http.delete(urlWithId).subscribe(() => {
      // Une fois que le serveur a supprimé, on met à jour notre liste locale
      this.quizzes.filter((q) => q.id !== quiz.id);
      // on diffuse la nouvelle liste
      this.quizzes$.next(this.quizzes);
    });

    this.quizzes$.next(this.quizzes);
  }

  getQuizzes() {
    this.http.get<Quiz[]>(this.dataUrl).subscribe((quizzesList) => {
      this.quizzes = quizzesList;
      this.quizzes$.next(this.quizzes);
    });
  }
}
