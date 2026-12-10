// Vercel serverless route: reuses the same code as the Netlify Function.
import handler from '../netlify/functions/chat.js';
export const POST = handler;
export const GET = handler;
