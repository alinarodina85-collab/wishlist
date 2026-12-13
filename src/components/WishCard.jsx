import React from 'react'
import { ActionIcon, Badge, Text } from '@mantine/core'
import { CheckIcon, TrashIcon } from './Icons'
import { STATUS_DONE, STATUS_LABELS } from '../constants'

export function WishCard({ wish, onToggle, onDelete }) {
  const isDone = wish.status === STATUS_DONE

  return (
    <article className={`wish-card${isDone ? ' wish-card--done' : ''}`}>
      <div className="wish-card-content">
        <Badge className="wish-card-category" radius="sm" tt="none">
          {wish.category}
        </Badge>

        <h2 className="wish-card-title">{wish.title}</h2>

        {wish.description ? (
          <Text component="p" className="wish-card-description">
            {wish.description}
          </Text>
        ) : null}
      </div>

      <div className="wish-card-footer">
        <button
          type="button"
          className={`wish-card-status${
            isDone ? ' wish-card-status--done' : ' wish-card-status--want'
          }`}
          onClick={() => onToggle(wish.id)}
          aria-label={isDone ? 'Вернуть в «Хочу»' : 'Отметить как выполненное'}
          title={isDone ? 'Вернуть в «Хочу»' : 'Отметить как выполненное'}
        >
          <span className="wish-card-status-icon" aria-hidden="true">
            {isDone ? <CheckIcon size={11} /> : null}
          </span>
          {STATUS_LABELS[wish.status]}
        </button>

        <ActionIcon
          className="wish-card-action wish-card-action--delete"
          variant="subtle"
          color="gray"
          onClick={() => onDelete(wish.id)}
          aria-label="Удалить желание"
          title="Удалить желание"
        >
          <TrashIcon />
        </ActionIcon>
      </div>
    </article>
  )
}
