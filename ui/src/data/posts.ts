export type Post = {
  // ISO 8601, e.g. 2021-11-08.
  date: string
  title: string
  url: string
}

// Newest first.
export const posts: Post[] = [
  {
    date: '2021-11-08',
    title: 'Software Engineering Interviews in 2021',
    url: 'https://medium.com/@michal.bock/software-engineering-interviews-in-2021-37b644253527',
  },
  {
    date: '2019-08-30',
    title: 'Managing Groups of Goroutines in Go',
    url: 'https://medium.com/swlh/managing-groups-of-gorutines-in-go-ee7523e3eaca',
  },
  {
    date: '2018-10-10',
    title: 'Deploying Certificate Authority Service on Kubernetes',
    url: 'https://medium.com/@michal.bock/deploy-certificate-authority-service-on-kubernetes-21853c152ade',
  },
  {
    date: '2018-05-14',
    title: 'Fix weird exceptions when running Django tests',
    url: 'https://medium.com/@michal.bock/fix-weird-exceptions-when-running-django-tests-f58def71b59a',
  },
]
