import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';

export type Todo = {
  id: number;
  todoText: string;
  completed: boolean;
};

@Service()
export class TodosService {
  private http = inject(HttpClient);

  getTodosX() {
    return httpResource<Todo[]>(() => environment.apiTodosUrl);
  }

  addTodo(todo: Pick<Todo, 'todoText' | 'completed'>) {
    return this.http.post<Todo>(environment.apiTodosUrl, todo);
  }

  deleteTodo(id: number) {
    return this.http.delete<Record<string, never>>(`${environment.apiTodosUrl}/${id}`);
  }

  toggleTodo(id: number, completed: boolean) {
    return this.http.patch<Todo>(`${environment.apiTodosUrl}/${id}`, { completed });
  }
}
