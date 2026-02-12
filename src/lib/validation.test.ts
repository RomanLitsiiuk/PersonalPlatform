import { describe, it, expect } from 'vitest'
import {
  schemas,
  loginSchema,
  registerSchema,
} from './validation'

describe('validation schemas', () => {
  describe('schemas.email', () => {
    it('accepts valid email', () => {
      expect(schemas.email.safeParse('user@example.com').success).toBe(true)
    })

    it('rejects invalid email', () => {
      expect(schemas.email.safeParse('invalid').success).toBe(false)
    })
  })

  describe('loginSchema', () => {
    it('accepts valid login data', () => {
      const result = loginSchema.safeParse({
        email: 'user@example.com',
        password: 'password123',
      })
      expect(result.success).toBe(true)
    })

    it('rejects empty password', () => {
      const result = loginSchema.safeParse({
        email: 'user@example.com',
        password: '',
      })
      expect(result.success).toBe(false)
    })
  })

  describe('registerSchema', () => {
    it('accepts valid register data when passwords match', () => {
      const result = registerSchema.safeParse({
        email: 'user@example.com',
        password: 'Password1',
        confirmPassword: 'Password1',
        name: 'John Doe',
      })
      expect(result.success).toBe(true)
    })

    it('rejects when passwords do not match', () => {
      const result = registerSchema.safeParse({
        email: 'user@example.com',
        password: 'Password1',
        confirmPassword: 'Password2',
        name: 'John Doe',
      })
      expect(result.success).toBe(false)
    })
  })
})
