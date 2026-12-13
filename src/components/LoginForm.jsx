import React, { useState } from 'react'
import { Button, Group, Stack, TextInput, Text } from '@mantine/core'

export function LoginForm({ onLogin, errors }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const hasErrors = !!(errors && (errors.email || errors.password))

  const handleSubmit = (event) => {
    event.preventDefault()
    onLogin(email, password)
  }

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1 className="login-title">Вход в Wishlist</h1>
        <Text className="login-hint">
          Демо: введите любой email и пароль (мин. 4 символа)
        </Text>

        <Stack spacing="sm">
          <TextInput
            label="Email"
            placeholder="you@example.com"
            withAsterisk
            value={email}
            error={errors?.email}
            onChange={(event) => {
              setEmail(event.currentTarget.value)
            }}
          />

          <TextInput
            label="Пароль"
            type="password"
            placeholder="Введите пароль"
            withAsterisk
            value={password}
            error={errors?.password}
            onChange={(event) => {
              setPassword(event.currentTarget.value)
            }}
          />

          {hasErrors && (
            <Text className="login-error" size="sm">
              {errors.email || errors.password}
            </Text>
          )}

          <Group justify="flex-end">
            <Button type="submit" className="login-submit">
              Войти
            </Button>
          </Group>
        </Stack>
      </form>
    </div>
  )
}
