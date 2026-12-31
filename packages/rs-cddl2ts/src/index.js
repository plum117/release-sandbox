import { parse } from 'rs-cddl'

export const toTs = (text) => text.trim() === ''
  ? ''
  : parse(text).map((name) => `type ${name} = unknown`).join('\n')
