
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';

export const DATABASE = 'DATABASE';

export const DatabaseProvider = {
  provide: DATABASE,

  inject: [ConfigService],

  useFactory: (configService: ConfigService) => {
    const pool = new Pool({
      host: configService.get<string>('DB_HOST'),
      port: Number(configService.get<string>('DB_PORT')),
      user: configService.get<string>('DB_USERNAME'),
      password: configService.get<string>('DB_PASSWORD'),
      database: configService.get<string>('DB_NAME'),
    });

    return drizzle(pool);
  },
};
