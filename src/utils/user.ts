import type { CreateUserDto, User } from '@/types/user'

export function fullName(user: Pick<User, 'firstName' | 'lastName'>): string {
  return `${user.firstName} ${user.lastName}`
}

export function toUserDto(user: User): CreateUserDto {
  return {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    username: user.username,
    password: user.password,
    age: user.age,
    gender: user.gender,
    phone: user.phone,
  }
}
