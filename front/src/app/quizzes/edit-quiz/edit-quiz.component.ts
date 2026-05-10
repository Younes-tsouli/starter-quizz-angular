import { Component, OnInit } from '@angular/core';
import { Quiz } from 'src/models/quiz.model';
import { ActivatedRoute } from '@angular/router';
import { QuizService } from 'src/services/quiz.service'; // Adapte le chemin


@Component({
  selector: 'app-edit-quiz',
  templateUrl: './edit-quiz.component.html',
  styleUrls: ['./edit-quiz.component.scss']
})
export class EditQuizComponent implements OnInit {
  public quiz?: Quiz;

  constructor(
    private route: ActivatedRoute,
    private quizService: QuizService
  ) {}

  ngOnInit(): void {
    // 1. On extrait l'id de l'URL
    const idFromUrl = this.route.snapshot.paramMap.get('id');
    
    // 2. On cherche le quiz correspondant via le service
    if (idFromUrl) {
      // Le "+" devant idFromUrl convertit la string en number
      const idNumber = +idFromUrl
      this.quizService.quizzes$.subscribe((quizzes) => {
        this.quiz = quizzes.find(q => q.id === idNumber);
      });
    }
  }
}