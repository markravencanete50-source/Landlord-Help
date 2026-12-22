'use client'

import Link from 'next/link'
import { useOptimistic, useState, useTransition } from 'react'
import { statusAction } from '@/app/admin/actions'
import { showDay, stageOf, stagesFor } from '@/lib/crm'
import type { OrderStatus } from '@/lib/crm'

export type BoardCard = { id: string; number: string; name: string; company: string; services: string; place: string; price: string; status: OrderStatus; due: string; late: boolean }

const STAGES = stagesFor('order')
const COLUMNS = STAGES.filter((s) => s.id !== 'cancelled')

export function Board({ cards }: { cards: BoardCard[] }) {
  const [list, setMoved] = useOptimistic(cards, (now, m: { id: string; status: OrderStatus }) => now.map((c) => (c.id === m.id ? { ...c, status: m.status } : c)))
  const [saving, start] = useTransition()
  const [over, setOver] = useState('')
  const [stage, setStage] = useState<OrderStatus>('new')
  const [message, setMessage] = useState('')

  const move = (id: string, status: OrderStatus) => {
    const card = list.find((c) => c.id === id)
    if (!card || card.status === status) return
    start(async () => {
      setMoved({ id, status })
      const f = new FormData()
      f.set('id', id)
      f.set('status', status)
      try {
        await statusAction(f)
        setMessage(`${card.number} moved to ${stageOf('order', status).label}.`)
      } catch {
        setMessage(`${card.number} could not be moved. Check the connection and try again.`)
      }
    })
  }

  return (
    <>
      <p className="adm-muted adm-boardnote" role="status">
        {saving ? 'Saving' : message}
      </p>
      {/* A phone shows one stage at a time. */}
      <div className="adm-pills adm-stagepick" role="group" aria-label="Stage">
        {COLUMNS.map((s) => (
          <button key={s.id} type="button" aria-pressed={stage === s.id} onClick={() => setStage(s.id)}>
            {s.label} <span>{list.filter((c) => c.status === s.id).length}</span>
          </button>
        ))}
      </div>
      <div className="adm-board">
        {COLUMNS.map((s) => {
          const mine = list.filter((c) => c.status === s.id)
          return (
            <section
              key={s.id}
              aria-label={s.label}
              className={`adm-col adm-col--${s.id}${stage === s.id ? ' is-picked' : ''}${over === s.id ? ' is-over' : ''}`}
              onDragOver={(e) => {
                e.preventDefault()
                setOver(s.id)
              }}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver('')
              }}
              onDrop={(e) => {
                e.preventDefault()
                setOver('')
                move(e.dataTransfer.getData('text/plain'), s.id)
              }}
            >
              <h2>
                {s.label} <span>{mine.length}</span>
              </h2>
              {mine.map((c) => (
                <article key={c.id} className={c.late ? 'is-late' : undefined} draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', c.id)}>
                  <Link href={`/admin/orders/${c.id}`} draggable={false}>
                    {c.name}
                  </Link>
                  <small>{[c.number, c.company].filter(Boolean).join(', ')}</small>
                  <p>{c.services}</p>
                  <p className="adm-col__foot">
                    <span>{c.place}</span>
                    <strong>{c.price}</strong>
                  </p>
                  {c.due && <p className={`adm-due${c.late ? ' adm-due--late' : ''}`}>{c.late ? 'Overdue' : 'Next step'}, {showDay(c.due)}</p>}
                  <select className="input" value={c.status} aria-label={`Move ${c.number} to`} onChange={(e) => move(c.id, e.target.value as OrderStatus)}>
                    {STAGES.map((x) => (
                      <option key={x.id} value={x.id}>
                        {x.id === c.status ? `Stage: ${x.label}` : `Move to ${x.label}`}
                      </option>
                    ))}
                  </select>
                </article>
              ))}
              {!mine.length && <p className="adm-col__none">None</p>}
            </section>
          )
        })}
      </div>
    </>
  )
}
