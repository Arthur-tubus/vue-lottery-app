import { http } from '@/api/http-client'
import type { CreateUserDto, UpdateUserDto, User, UsersResponse } from '@/types/user'
import type { Creatable, Deletable, Editable, Page, PageParams, Readable } from './interfaces'

export class UserService
  implements Readable<User>, Creatable<User, CreateUserDto>, Editable<User, UpdateUserDto>, Deletable<User>
{
  async getAll({ limit = 10, skip = 0, q = '' }: PageParams = {}): Promise<Page<User>> {
    const query = new URLSearchParams({ limit: String(limit), skip: String(skip) })
    let path = '/users'
    if (q.trim()) {
      path = '/users/search'
      query.set('q', q.trim())
    }
    const data = await http<UsersResponse>(`${path}?${query.toString()}`)
    return { items: data.users, total: data.total, skip: data.skip, limit: data.limit }
  }

  getById(id: number): Promise<User> {
    return http<User>(`/users/${id}`)
  }

  create(data: CreateUserDto): Promise<User> {
    return http<User>('/users/add', { method: 'POST', body: JSON.stringify(data) })
  }

  update(id: number, data: UpdateUserDto): Promise<User> {
    return http<User>(`/users/${id}`, { method: 'PUT', body: JSON.stringify(data) })
  }

  delete(id: number): Promise<User> {
    return http<User>(`/users/${id}`, { method: 'DELETE' })
  }
}
