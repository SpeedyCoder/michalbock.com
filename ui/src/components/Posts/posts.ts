export type Post = {
  date: string
  title: string
  url: string
}

// Newest first.
export const posts: Post[] = [
  {
    date: 'November 8, 2021',
    title: 'Software Engineering Interviews in 2021',
    url: 'https://medium.com/@michal.bock/software-engineering-interviews-in-2021-37b644253527',
  },
  {
    date: 'August 30, 2019',
    title: 'Managing Groups of Goroutines in Go',
    url: 'https://medium.com/swlh/managing-groups-of-gorutines-in-go-ee7523e3eaca',
  },
  {
    date: 'October 10, 2018',
    title: 'Deploying Certificate Authority Service on Kubernetes',
    url: 'https://medium.com/@michal.bock/deploy-certificate-authority-service-on-kubernetes-21853c152ade',
  },
  {
    date: 'May 14, 2018',
    title: 'Fix weird exceptions when running Django tests',
    url: 'https://medium.com/@michal.bock/fix-weird-exceptions-when-running-django-tests-f58def71b59a',
  },
]
