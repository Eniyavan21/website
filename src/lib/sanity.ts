import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

const projectId = 'iyuqyxv5';
const dataset = 'production';
const apiVersion = '2025-02-04';

export const client = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: true,
});

const builder = imageUrlBuilder(client);

export function urlFor(source: any) {
    return builder.image(source);
}

// Exact queries from ragnild-website
export const BLOG_POSTS_QUERY = `*[_type == "blog"] | order(publishedate desc) {
  _id,
  title,
  "slug": slug.current,
  description,
  coverimage,
  publishedate
}`;

export const BLOG_POST_BY_SLUG_QUERY = `*[_type == "blog" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  description,
  coverimage,
  publishedate
}`;
