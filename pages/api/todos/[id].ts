import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '../auth/[...nextauth]'
import { prisma } from '@/lib/prisma'
import { Priority } from '@/lib/types'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getServerSession(req, res, authOptions)

  if (!session?.user?.id) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  const { id } = req.query
  const userId = session.user.id

  if (typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid todo ID' })
  }

  switch (req.method) {
    case 'PUT':
      try {
        const { title, description, completed, priority, dueDate } = req.body

        // Verify the todo belongs to the user
        const existingTodo = await prisma.todo.findFirst({
          where: { id, userId }
        })

        if (!existingTodo) {
          return res.status(404).json({ error: 'Todo not found' })
        }

        const todo = await prisma.todo.update({
          where: { id },
          data: {
            title,
            description,
            completed,
            priority,
            dueDate: dueDate ? new Date(dueDate) : null,
          }
        })

        return res.status(200).json(todo)
      } catch (error) {
        return res.status(500).json({ error: 'Failed to update todo' })
      }

    case 'DELETE':
      try {
        // Verify the todo belongs to the user
        const existingTodo = await prisma.todo.findFirst({
          where: { id, userId }
        })

        if (!existingTodo) {
          return res.status(404).json({ error: 'Todo not found' })
        }

        await prisma.todo.delete({
          where: { id }
        })

        return res.status(200).json({ message: 'Todo deleted successfully' })
      } catch (error) {
        return res.status(500).json({ error: 'Failed to delete todo' })
      }

    default:
      res.setHeader('Allow', ['PUT', 'DELETE'])
      return res.status(405).end(`Method ${req.method} Not Allowed`)
  }
}