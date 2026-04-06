import type { Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import type { AuthUser } from '../../shared/types.js'

export interface Context {
  user: AuthUser | null
  req: Request
  res: Response
}

export function createContext({ req, res }: { req: Request; res: Response }): Context {
  const token = req.cookies?.ltn_session as string | undefined
  if (!token) return { user: null, req, res }

  try {
    const secret = process.env.JWT_SECRET
    if (!secret) return { user: null, req, res }

    const payload = jwt.verify(token, secret) as AuthUser
    return { user: payload, req, res }
  } catch {
    return { user: null, req, res }
  }
}

export function signToken(user: AuthUser): string {
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error('JWT_SECRET is not set')
  return jwt.sign(user, secret, { expiresIn: '30d' })
}

export function setSessionCookie(res: Response, token: string): void {
  res.cookie('ltn_session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    path: '/',
  })
}

export function clearSessionCookie(res: Response): void {
  res.clearCookie('ltn_session', { path: '/' })
}
