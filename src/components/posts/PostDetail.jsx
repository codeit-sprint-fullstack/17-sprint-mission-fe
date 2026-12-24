"use client";

import { getArticles } from "@/lib/articleApi";

export default function PostDetail({data}){

const postDetail = await getArticles()

  return (

    <>
      <span>{data.title}</span>
    </>
  )
}