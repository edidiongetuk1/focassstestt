import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { sql } from '@vercel/postgres';

const SECRET_KEY = process.env.SECRET_KEY || 'focosa-super-secret-key-change-in-prod';
const ALGORITHM = 'HS256';
const ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24; // 1 day

// Helper: Hash password using crypto
function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password + SECRET_KEY).digest('hex');
}

// Helper: Verify password
function verifyPassword(plain: string, hashed: string): boolean {
  return hashPassword(plain) === hashed;
}

// Helper: Create JWT token
function createAccessToken(data: any): string {
  const header = { alg: ALGORITHM, typ: 'JWT' };
  const now = Date.now();
  const exp = now + ACCESS_TOKEN_EXPIRE_MINUTES * 60 * 1000;
  
  const payload = {
    ...data,
    iat: Math.floor(now / 1000),
    exp: Math.floor(exp / 1000),
  };

  const headerEncoded = Buffer.from(JSON.stringify(header)).toString('base64url');
  const payloadEncoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SECRET_KEY)
    .update(`${headerEncoded}.${payloadEncoded}`)
    .digest('base64url');

  return `${headerEncoded}.${payloadEncoded}.${signature}`;
}

// POST /api/auth/register
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { full_name, email, password, matric_number, department, level } = body;

    if (!email || !password) {
      return NextResponse.json(
        { detail: 'Email and password required' },
        { status: 400 }
      );
    }

    // Check if user exists
    const existing = await sql`SELECT id FROM users WHERE email = ${email}`;
    if (existing.rows.length > 0) {
      return NextResponse.json(
        { detail: 'Email already registered' },
        { status: 400 }
      );
    }

    const hashedPassword = hashPassword(password);
    const result = await sql`
      INSERT INTO users (full_name, email, password, matric_number, department, level, role)
      VALUES (${full_name}, ${email}, ${hashedPassword}, ${matric_number || null}, ${department || null}, ${level || null}, 'student')
      RETURNING id
    `;

    return NextResponse.json(
      { id: result.rows[0].id, message: 'Registration successful' },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { detail: 'Registration failed' },
      { status: 500 }
    );
  }
}

// POST /api/auth/login
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    const result = await sql`SELECT * FROM users WHERE email = ${email}`;
    const user = result.rows[0];

    if (!user || !verifyPassword(password, user.password)) {
      return NextResponse.json(
        { detail: 'Invalid email or password' },
        { status: 401 }
      );
    }

    if (!user.is_active) {
      return NextResponse.json(
        { detail: 'Account deactivated' },
        { status: 403 }
      );
    }

    const token = createAccessToken({
      sub: user.id.toString(),
      role: user.role,
    });

    return NextResponse.json({
      access_token: token,
      token_type: 'bearer',
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
        department: user.department,
        level: user.level,
      },
    });
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json(
      { detail: 'Login failed' },
      { status: 500 }
    );
  }
}
