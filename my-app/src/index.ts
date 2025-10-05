// import { Hono, Next } from 'hono'
// import { PrismaClient } from '@prisma/client/edge'
// import { withAccelerate } from '@prisma/extension-accelerate'

// const app = new Hono()

// // jwt, headers, middlewares, database (prisma)

// app.post('/api/v1/signup', async (c) => {
//   const body = await c.req.json()
//   console.log(body);
//   console.log(c.req.header("Authorization"));
//   console.log(c.req.query("userId"));

//   return c.json({
//     message: "User is harkirat"
//   })
// })

// app.post('/api/v1/signin', (c) => {
//   return c.json({
//     message: "User is harkirat"
//   })
// })

// app.post('/api/v1/todo', (c) => {
//   return c.json({
//     message: "User is harkirat"
//   })
// })

// export default app


import { Hono, Next } from 'hono'
import { PrismaClient } from '@prisma/client/edge'
import { withAccelerate } from '@prisma/extension-accelerate'
import { env } from 'hono/adapter'

const app = new Hono()

app.post('/', async (c) => {
  // Todo add zod validation here
  const body: {
    name: string;
    email: string;
    password: string
  } = await c.req.json()
  const { DATABASE_URL } = env<{ DATABASE_URL: string }>(c)

  const prisma = new PrismaClient({
      datasourceUrl: DATABASE_URL,
  }).$extends(withAccelerate())

  console.log(body)

  const user =await prisma.user.create({
    data: {
      name: body.name,
      email: body.email,
      password: body.password
    }
  })
  
  return c.json({id: user.id})
})

export default app
