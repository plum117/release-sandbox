import { parse } from 'rs-cddl'

export const toTs = (text) => parse(text).map((name) => `type ${name} = unknown`).join('\n')
