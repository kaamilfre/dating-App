import { PrismaPg as pg} from '@prisma/adapter-pg';
import {PrismaClient as pr } from'./prisma/lib/generated/prisma/client.ts'
import 'dotenv/config';
let adapter = new pg({connectionString:process.env.DATABASE_URL})
let prisma = new pr({adapter});
export default prisma;