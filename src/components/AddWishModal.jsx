import React, { useEffect, useState } from 'react'
import { Button, Group, Modal, Select, Stack, Textarea, TextInput } from '@mantine/core'
import { CATEGORIES } from '../constants'

const EMPTY_FORM = { title: '', description: '', category: '' }

export function AddWishModal({ opened, onClose, onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (opened) {
      setForm(EMPTY_FORM)
      setErrors({})
    }
  }, [opened])

  // Reset before the modal closes: the Select must mount with an empty value
  // on the next open, otherwise Mantine keeps showing the previous category.
  const resetForm = () => {
    setForm(EMPTY_FORM)
    setErrors({})
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!form.title.trim()) {
      nextErrors.title = 'Введите название желания'
    }
    if (!form.category) {
      nextErrors.category = 'Выберите категорию'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onAdd({
      title: form.title,
      description: form.description,
      category: form.category,
    })
    resetForm()
    onClose()
  }

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Добавить желание"
      centered
      radius="md"
      overlayProps={{ backgroundOpacity: 0.3, blur: 0 }}
      classNames={{
        content: 'wish-modal',
        header: 'wish-modal-header',
        title: 'wish-modal-title',
      }}
    >
      <form onSubmit={handleSubmit} noValidate>
        <Stack spacing="sm">
          <TextInput
            label="Название"
            placeholder="Например: Увидеть северное сияние"
            withAsterisk
            value={form.title}
            error={errors.title}
            onChange={(event) => {
              const title = event.currentTarget.value
              setForm((prev) => ({ ...prev, title }))
              if (errors.title && title.trim()) {
                setErrors((prev) => ({ ...prev, title: undefined }))
              }
            }}
          />

          <Textarea
            label="Описание"
            placeholder="Дополнительные детали..."
            autosize
            minRows={3}
            maxRows={6}
            value={form.description}
            onChange={(event) => {
              const description = event.currentTarget.value
              setForm((prev) => ({ ...prev, description }))
            }}
          />

          <Select
            label="Категория"
            placeholder="Выберите категорию"
            withAsterisk
            data={CATEGORIES}
            value={form.category}
            error={errors.category}
            onChange={(category) => {
              setForm((prev) => ({ ...prev, category: category || '' }))
              if (errors.category && category) {
                setErrors((prev) => ({ ...prev, category: undefined }))
              }
            }}
          />

          <Group justify="flex-end" spacing="sm" mt="xs">
            <Button variant="subtle" className="modal-cancel-button" onClick={handleClose}>
              Отмена
            </Button>
            <Button type="submit" className="modal-save-button">
              Сохранить
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  )
}
