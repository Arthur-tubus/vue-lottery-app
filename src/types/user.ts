export type Gender = 'male' | 'female'

export interface Address {
  address: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface Company {
  name: string
  title: string
  department: string
}

// Підмножина схеми DummyJSON Users, потрібна застосунку
export interface User {
  id: number
  firstName: string
  lastName: string
  maidenName?: string
  age: number
  gender: Gender
  email: string
  phone: string
  username: string
  password: string
  birthDate: string
  image: string
  role?: string
  address?: Address
  company?: Company
}

export type CreateUserDto = Pick<
  User,
  'firstName' | 'lastName' | 'email' | 'username' | 'password' | 'age' | 'gender' | 'phone'
>
export type UpdateUserDto = Partial<CreateUserDto>

export interface UsersResponse {
  users: User[]
  total: number
  skip: number
  limit: number
}
