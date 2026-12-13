import React from 'react'
import { Button, Group, Text, Title } from '@mantine/core'
import { HeartIcon, PlusIcon } from './Icons'

export function Header({ user, onLogout, onAddClick }) {
  return (
    <header className="app-header">
      <div className="app-header-main">
        <HeartIcon size={38} className="app-header-heart" />
        <div className="app-header-text">
          <Title order={1} className="app-title">
            Мой список желаний
          </Title>
          <p className="app-subtitle">Мечтай • Планируй • Исполняй</p>
        </div>
      </div>

      <Group justify="flex-end" gap="sm">
        {user && (
          <Text size="sm" className="header-user">
            {user.email}
          </Text>
        )}
        <Button
          className="add-wish-button"
          leftSection={<PlusIcon size={16} />}
          onClick={onAddClick}
        >
          Добавить желание
        </Button>
        {user && (
          <Button variant="subtle" className="logout-button" onClick={onLogout}>
            Выйти
          </Button>
        )}
      </Group>
    </header>
  )
}
