export interface PageParams {
  limit?: number
  skip?: number
  q?: string
}

// Для пагінації потрібен total, тому getAll повертає сторінку, а не лише масив
export interface Page<T> {
  items: T[]
  total: number
  skip: number
  limit: number
}

export interface Readable<T> {
  getAll(params?: PageParams): Promise<Page<T>>
  getById(id: number): Promise<T>
}

export interface Creatable<T, TCreate> {
  create(data: TCreate): Promise<T>
}

export interface Editable<T, TUpdate> {
  update(id: number, data: TUpdate): Promise<T>
}

// DummyJSON у відповідь на DELETE повертає видалений об'єкт
export interface Deletable<T> {
  delete(id: number): Promise<T>
}
