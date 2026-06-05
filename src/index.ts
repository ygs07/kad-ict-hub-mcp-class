import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'

import { z } from 'zod'

import { CLASSES } from '../data/classes'

const server = new McpServer({
  name: 'ict-classes-server',
  version: '1.0.0',
})

/**
 * Get all classes
 */
server.tool(
  'get_classes',
  'Get all available ICT classes',
  {},
  async () => {
    const formatted = CLASSES.map((c) => {
      const availableSeats = c.capacity - c.currentStudents

      return `
${c.name}
Category: ${c.category}
Price: ₦${c.price.toLocaleString()}
Time: ${c.startTime} - ${c.endTime}
Available Seats: ${availableSeats}
`
    }).join('\n')

    return {
      content: [
        {
          type: 'text',
          text: formatted,
        },
      ],
    }
  }
)

/**
 * Find class by category
 */
server.tool(
  'find_classes_by_category',
  'Find ICT classes by category',
  {
    category: z.string(),
  },
  async ({ category }) => {
    const results = CLASSES.filter((c) =>
      c.category.toLowerCase().includes(category.toLowerCase())
    )

    if (!results.length) {
      return {
        content: [
          {
            type: 'text',
            text: 'No classes found.',
          },
        ],
      }
    }

    return {
      content: [
        {
          type: 'text',
          text: results.map((c) => `
${c.name}
₦${c.price.toLocaleString()}
${c.description}
`).join('\n'),
        },
      ],
    }
  }
)

/**
 * Find free classes
 */
server.tool(
  'get_free_classes',
  'Get all free ICT classes',
  {},
  async () => {
    const freeClasses = CLASSES.filter(c => c.price === 0)

    return {
      content: [
        {
          type: 'text',
          text: freeClasses.map((c) => c.name).join('\n'),
        },
      ],
    }
  }
)

// const transport = new StdioServerTransport()

// await server.connect(transport)

async function main() {
  const transport = new StdioServerTransport()

  await server.connect(transport)
}

main()