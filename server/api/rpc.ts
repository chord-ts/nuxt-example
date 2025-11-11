import { eventHandler, readBody } from 'h3';
import { Composer, toRPC } from '@chord-ts/rpc'


class Say {
  hello(name: string): string {
    return `Hello, ${name}!`;
  }
}

const composer = Composer.init({
  Say: toRPC(new Say()),
});

export type Client = typeof composer.clientType;

export default eventHandler(async (event) => {
  const body = await readBody(event);
  const result = await composer.exec(body); 
  return result;
});