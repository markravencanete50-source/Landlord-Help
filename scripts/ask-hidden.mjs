import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'

/** Asks a question without showing what is typed: the prompt is printed here, and everything readline echoes is dropped. */
export async function askHidden(prompt) {
  process.stdout.write(prompt)
  const nowhere = new Writable({ write: (_chunk, _encoding, done) => done() })
  const rl = createInterface({ input: process.stdin, output: nowhere, terminal: true })
  const answer = await rl.question('')
  rl.close()
  process.stdout.write('\n')
  return answer.trim()
}
