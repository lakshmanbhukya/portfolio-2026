import type { Post } from './types'

export const post: Post = {
  slug: 'how-atlasmind-turns-questions-into-mongodb-queries',
  title: 'How AtlasMind turns questions into MongoDB queries',
  date: '2026-12-12',
  description: 'A look at how AtlasMind uses schema context, clarifying questions, and validation to turn plain English into charts.',
  cover: '/projects/atlasmind.svg',
  tags: ['MongoDB', 'LLMs', 'Full-stack development'],
  content: [
    {
      type: 'paragraph',
      content:
        'AtlasMind is a conversational analytics tool for MongoDB. A user can type or speak a question, run the generated aggregation, and explore the result in a table or chart. For a question like “Which categories drove sales last month?”, the system first needs to know where sales are stored and which field represents their value.',
    },
    { type: 'heading', content: 'Start with the schema' },
    {
      type: 'paragraph',
      content:
        'The Express backend profiles collections in the active workspace and builds context for the query generator. It also retrieves relevant examples from the current connection. Keeping examples scoped to that connection matters because two databases may use similar names while organizing their data differently.',
    },
    { type: 'heading', content: 'Ask when the question is ambiguous' },
    {
      type: 'paragraph',
      content:
        'If the schema suggests multiple plausible interpretations, AtlasMind asks for clarification. A question about revenue, for example, might refer to gross sales or net revenue. The interface presents the choices, and the server checks the selected field before using the revised question to generate a pipeline.',
    },
    { type: 'heading', content: 'Validate the query before it runs' },
    {
      type: 'paragraph',
      content:
        'Generated pipelines pass through a validator that checks the stages and collection scope. AtlasMind defaults to reads and requires explicit approval for eligible writes. The same backend path handles typed questions and voice transcripts, so both inputs pass through the same checks.',
    },
    { type: 'heading', content: 'Make the result easy to inspect' },
    {
      type: 'paragraph',
      content:
        'The React interface presents the result alongside the generated query and an explanation. Charts help surface patterns, and the table gives the user the underlying rows to inspect. The query itself is available for anyone who wants to see exactly which fields and filters produced the answer.',
    },
    {
      type: 'paragraph',
      content:
        'Try the [AtlasMind demo](https://atlasmind19.netlify.app/) or read the [architecture notes on GitHub](https://github.com/lakshmanbhukya/AtlasMind/blob/main/docs/ARCHITECTURE.md).',
    },
  ],
}
