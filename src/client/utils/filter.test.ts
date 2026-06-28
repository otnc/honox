import { filterByPattern } from './filter'

describe('filterByPattern', () => {
  it('Should filter files by regex patterns', () => {
    const files = {
      '/app/islands/Counter.tsx': 'counter',
      '/app/islands/create-project.form.tsx': 'form',
      '/app/islands/nested/widget.menu.tsx': 'widget',
      '/app/islands/_hidden.tsx': 'hidden',
      '/app/components/_Badge.island.tsx': 'badge',
      '/app/components/Badge.island.tsx': 'no-island',
      '/app/routes/$id.tsx': 'id',
    }
    const patterns = [
      /^\/app\/islands\/(?:.+\/)?[a-zA-Z0-9-][^/]*\.tsx$/,
      /\/_[a-zA-Z0-9-]+\.island\.tsx$/,
      /\/\$[a-zA-Z0-9-]+\.tsx$/,
    ]

    expect(filterByPattern(files, patterns)).toEqual({
      '/app/islands/Counter.tsx': 'counter',
      '/app/islands/create-project.form.tsx': 'form',
      '/app/islands/nested/widget.menu.tsx': 'widget',
      '/app/components/_Badge.island.tsx': 'badge',
      '/app/routes/$id.tsx': 'id',
    })
  })
})
