import { useState } from 'hono/jsx'

export default function DottedCounter({ initial = 0, id = '' }: { initial?: number; id?: string }) {
  const [count, setCount] = useState(initial)
  const increment = () => setCount(count + 1)
  return (
    <div id={id}>
      <p>DottedCount: {count}</p>
      <button onClick={increment}>Dotted Increment</button>
    </div>
  )
}
