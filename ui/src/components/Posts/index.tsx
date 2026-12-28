import { Box, Center, Heading, Link, List, Stack, Text } from '@chakra-ui/react'
import { posts, type Post } from './posts'

export function Posts() {
  return (
    <Center>
      <Box>
        <Heading as="h1" size="4xl" textAlign="left" mt={10} mb={5}>
          Posts
        </Heading>
        <List.Root variant="plain" textAlign="left" gap={{ base: 4, md: 0 }}>
          {posts.map((post) => (
            <PostLink key={post.url} post={post} />
          ))}
        </List.Root>
      </Box>
    </Center>
  )
}

function PostLink({ post }: { post: Post }) {
  return (
    <List.Item>
      <Stack flex="1" direction={{ base: 'column', md: 'row' }} justifyContent="space-between" gap={{ base: 0, md: 4 }}>
        <Text fontSize="xl">{post.date}</Text>
        <Link href={post.url} fontSize="xl" fontWeight="bold">
          {post.title}
        </Link>
      </Stack>
    </List.Item>
  )
}
