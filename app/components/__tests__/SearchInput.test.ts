import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SearchInput from '../common/SearchInput.vue'

describe('SearchInput', () => {
  it('renders with placeholder', () => {
    const wrapper = mount(SearchInput, {
      props: { modelValue: '', placeholder: 'Rechercher...' },
    })
    const input = wrapper.find('input')
    expect(input.attributes('placeholder')).toBe('Rechercher...')
  })

  it('displays the modelValue', () => {
    const wrapper = mount(SearchInput, {
      props: { modelValue: 'test query' },
    })
    const input = wrapper.find('input')
    expect(input.element.value).toBe('test query')
  })

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(SearchInput, {
      props: { modelValue: '' },
    })
    const input = wrapper.find('input')
    await input.setValue('hello')
    // Input event triggers the emit
    await input.trigger('input')
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
  })

  it('shows clear button when value is not empty', () => {
    const wrapper = mount(SearchInput, {
      props: { modelValue: 'something' },
    })
    const clearBtn = wrapper.findAll('button')
    expect(clearBtn.length).toBe(1)
  })

  it('hides clear button when value is empty', () => {
    const wrapper = mount(SearchInput, {
      props: { modelValue: '' },
    })
    const clearBtn = wrapper.findAll('button')
    expect(clearBtn.length).toBe(0)
  })

  it('emits empty string when clear button is clicked', async () => {
    const wrapper = mount(SearchInput, {
      props: { modelValue: 'something' },
    })
    const clearBtn = wrapper.find('button')
    await clearBtn.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([''])
  })
})
