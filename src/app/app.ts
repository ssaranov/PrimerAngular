import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentCard } from './student-card/student-card';
import { TaskList } from './task-list/task-list';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,StudentCard,TaskList,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title="Student portal";
  description="Portal for students";
  author="Aldar";
}
