import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PublicationActions from '../features/publications/PublicationActions.vue'

describe('PublicationActions', () => {
  it('renders edit and delete buttons', () => {
    const wrapper = mount(PublicationActions)
    const buttons = wrapper.findAll('button')
    expect(buttons.length).toBe(2)
  })

  it('emits edit when edit button is clicked', async () => {
    const wrapper = mount(PublicationActions)
    const editBtn = wrapper.findAll('button')[0]
    await editBtn.trigger('click')
    expect(wrapper.emitted('edit')).toHaveLength(1)
  })

  it('emits delete when delete button is clicked', async () => {
    const wrapper = mount(PublicationActions)
    const deleteBtn = wrapper.findAll('button')[1]
    await deleteBtn.trigger('click')
    expect(wrapper.emitted('delete')).toHaveLength(1)
  })
})
