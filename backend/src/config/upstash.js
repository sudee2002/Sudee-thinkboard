import {Ratelimit} from '@upstash/ratelimit'; // for rate limiting
import { Redis } from '@upstash/redis'; // for redis

import dotenv from 'dotenv';
dotenv.config();
// Create a new ratelimiter, that allows 5 requests per 10 seconds

const ratelimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(30, '10 s'),
});

export default ratelimit;