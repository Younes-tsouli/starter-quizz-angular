import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-question-form',
  templateUrl: './question-form.component.html',
  styleUrls: ['./question-form.component.scss']
})
export class QuestionFormComponent implements OnInit {
  questionForm!: FormGroup; // Utilise le type FormGroup

  constructor(private formBuilder: FormBuilder) { 
    this.initializeQuestionForm();
  }

  ngOnInit(): void { }

  private initializeQuestionForm() {
    this.questionForm = this.formBuilder.group({
      label: [''],
      answers: this.formBuilder.array([]) // Initialise le FormArray
    });
  }

  // Ton getter est correct, on va l'utiliser dans le HTML et le TS
  get answers() {
    return this.questionForm.get('answers') as FormArray;
  }

  private createAnswer() {
    return this.formBuilder.group({
      value: [''],
      isCorrect: [false] // Harmonisé avec le HTML
    });
  }

  addAnswer() {
    this.answers.push(this.createAnswer());
  }
}
