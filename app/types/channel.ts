export interface Channel {
  '@id'?: string
  id: string
  name: string
  slug: string
  description?: string
  image?: string
  publications?: string[]
  createdAt?: string
  updatedAt?: string
}

export interface Publication {
  '@id'?: string
  channel: Channel | string
  author?: Member
  title: string
  body: string
  comments?: string[]
  reactions?: Reaction[]
  media?: Media[]
  createdAt?: string
  updatedAt?: string
}

export interface Comment {
  '@id'?: string
  auteur?: Member
  publication: Publication | string
  body: string
  reactions?: Reaction[]
  createdAt?: string
  updatedAt?: string
}

export interface Member {
  '@id'?: string
  displayName: string
  email: string
  avatar?: string
  createdAt?: string
}

export interface Reaction {
  '@id'?: string
  type: ReactionType
  auteur?: Member
  publication?: Publication | string
  comment?: Comment | string
  createdAt?: string
}

export type ReactionType = 'like' | 'love' | 'haha' | 'wow' | 'sad' | 'angry'

export interface Media {
  '@id'?: string
  owner?: Member
  originalName: string
  path: string
  mimeType?: string
  size?: number
  createdAt?: string
  publication?: Publication | string
  comment?: Comment | string
}