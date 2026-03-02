import { Pool } from 'pg';
import * as bcrypt from 'bcrypt';

const pool = new Pool({
    connectionString: process.env.DATABASE_URL?.split('?')[0],
    ssl: {
        rejectUnauthorized: false,
    },
});

async function main() {
    const passwordHash = await bcrypt.hash('Admin123!', 10);

    await pool.query(
        `
        INSERT INTO public.usuarios (username, password, email, rol, "createdAt", "updatedAt")
        VALUES ($1, $2, $3, $4, NOW(), NOW())
        ON CONFLICT (username)
        DO UPDATE SET
          password = EXCLUDED.password,
          email = EXCLUDED.email,
          rol = EXCLUDED.rol,
          "updatedAt" = NOW();
        `,
        ['admin', passwordHash, 'admin@suples.com', 'admin'],
    );

    console.log('Seed OK -> usuario: admin / password: Admin123!');
}

main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(async () => {
        await pool.end();
    });
