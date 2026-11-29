import { resolve } from 'path';
import { generateApi } from 'swagger-typescript-api';

generateApi({
  name: 'Api.ts',
  output: resolve(process.cwd(), './src/api'),
  // FastAPI по умолчанию отдаёт OpenAPI-схему в JSON по адресу /openapi.json
  url: 'http://localhost:8000/openapi.json',
  httpClientType: 'axios',
});
