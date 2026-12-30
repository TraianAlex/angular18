import { inject, Injectable } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';

import { Todo } from '../../shared/models/todos.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ResourceService {
  private http = inject(HttpClient);

  getTodos(apiUrlFn: () => string) {
    return httpResource<Todo[]>(apiUrlFn);
  }

  addTodo(todo: Todo) {
    return this.http.post<Todo>(environment.apiTodosUrl, todo);
  }

  deleteTodo(id: number) {
    return this.http.delete<Record<string, never>>(`${environment.apiTodosUrl}/${id}`);
  }

  toggleTodo(id: number, completed: boolean) {
    return this.http.patch<Todo>(`${environment.apiTodosUrl}/${id}`, { completed });
  }
}
