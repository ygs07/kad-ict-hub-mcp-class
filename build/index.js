"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
const zod_1 = require("zod");
const classes_1 = require("../data/classes");
const server = new mcp_js_1.McpServer({
    name: 'ict-classes-server',
    version: '1.0.0',
});
/**
 * Get all classes
 */
server.tool('get_classes', 'Get all available ICT classes', {}, async () => {
    const formatted = classes_1.CLASSES.map((c) => {
        const availableSeats = c.capacity - c.currentStudents;
        return `
${c.name}
Category: ${c.category}
Price: ₦${c.price.toLocaleString()}
Time: ${c.startTime} - ${c.endTime}
Available Seats: ${availableSeats}
`;
    }).join('\n');
    return {
        content: [
            {
                type: 'text',
                text: formatted,
            },
        ],
    };
});
/**
 * Find class by category
 */
server.tool('find_classes_by_category', 'Find ICT classes by category', {
    category: zod_1.z.string(),
}, async ({ category }) => {
    const results = classes_1.CLASSES.filter((c) => c.category.toLowerCase().includes(category.toLowerCase()));
    if (!results.length) {
        return {
            content: [
                {
                    type: 'text',
                    text: 'No classes found.',
                },
            ],
        };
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
    };
});
/**
 * Find free classes
 */
server.tool('get_free_classes', 'Get all free ICT classes', {}, async () => {
    const freeClasses = classes_1.CLASSES.filter(c => c.price === 0);
    return {
        content: [
            {
                type: 'text',
                text: freeClasses.map((c) => c.name).join('\n'),
            },
        ],
    };
});
// const transport = new StdioServerTransport()
// await server.connect(transport)
async function main() {
    const transport = new stdio_js_1.StdioServerTransport();
    await server.connect(transport);
}
main();
