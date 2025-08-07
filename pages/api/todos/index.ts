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

  const userId = session.user.id

  switch (req.method) {
    case 'GET':
      try {
        const todos = await prisma.todo.findMany({
          where: { userId },
          orderBy: [
            { completed: 'asc' },
            { priority: 'desc' },
            { createdAt: 'desc' }
          ]
        })
        return res.status(200).json(todos)
      } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch todos' })
      }

    case 'POST':
      try {
        const { title, description, priority, dueDate } = req.body

        if (!title) {
          return res.status(400).json({ error: 'Title is required' })
        }

        const todo = await prisma.todo.create({
          data: {
            title,
            description,
            priority: priority || Priority.MEDIUM,
            dueDate: dueDate ? new Date(dueDate) : null,
            userId
          }
        })

        return res.status(201).json(todo)
      } catch (error) {
        return res.status(500).json({ error: 'Failed to create todo' })
      }

    default:
      res.setHeader('Allow', ['GET', 'POST'])
      return res.status(405).end(`Method ${req.method} Not Allowed`)
  }
}