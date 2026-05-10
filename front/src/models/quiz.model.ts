import { Question } from './question.model';

export interface Quiz {
    id?: number;            // Généré par le serveur
    name: string;           // Rempli par l'utilisateur
    theme: string;          // Rempli par l'utilisateur
    questions?: Question[]; // Vide au début
    creationDate?: Date;    // Ajouté plus tard
}