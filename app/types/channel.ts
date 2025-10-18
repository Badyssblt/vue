export interface Channel {
    id: string,
    name: string,
    slug: string,
}

export interface Publication {
    channel: Channel,
    auteur: Member,
    titre: string,
    body: string,
    createdAt: Date,
    updatedAt: Date,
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