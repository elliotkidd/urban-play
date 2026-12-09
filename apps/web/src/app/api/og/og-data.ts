import { client } from "@/lib/sanity/client";
import {
  queryBlogPageOGData,
  queryGenericPageOGData,
  querySlugPageOGData,
} from "@/lib/sanity/query";
import { handleErrors } from "@/utils";

export async function getSlugPageOGData(id: string) {
  return await handleErrors(client.fetch(querySlugPageOGData, { id }));
}

export async function getBlogPageOGData(id: string) {
  return await handleErrors(client.fetch(queryBlogPageOGData, { id }));
}

export async function getGenericPageOGData(id: string) {
  return await handleErrors(client.fetch(queryGenericPageOGData, { id }));
}
