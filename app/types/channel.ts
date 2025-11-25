export interface Channel {
    '@id'?: string,
    id: string,
    name: string,
    slug: string,
    description?: string,
    image?: string,
    publications?: string[],
}

export interface Publication {
    '@id'?: string,
    channel: Channel | string,
    author?: Member,
    title: string,
    body: string,
    createdAt?: Date,
    updatedAt?: Date,
}

export interface Comment {
    auteur: Member,
    publication: Publication,
    body: string,
    createdAt: Date,
    updatedAt: Date,
}

export interface Member {
    displayName: string,
    email: string,
    avatar: string,
    createdAt: Date
}

export interface Reaction {
    type: string,
    auteur: Member,
    publication: Publication,
    comment: Comment,
    createdAt: Date,
}

export interface Media {
    owner: Member,
    originalName: string,
    path: string,
    createdAt: Date,
    publication: Publication,
    comment?: Comment
}