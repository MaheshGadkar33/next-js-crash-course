"use client";
import React from "react";
import Link from "next/link";
import { use } from "react";
function Posts({ promise }) {
  console.log("client component");
  // console.log(promise);
  const posts = use(promise);
  // console.log(allPosts);
  return (
    <div>
      {posts.map((post) => (
        <div key={post.id}>
          <Link href={`/blog/${post.id}`}>
            <h2 className="text-indigo-500">{post.title}</h2>
          </Link>

          <p>{post.body}</p>
        </div>
      ))}
    </div>
    // <div></div>
  );
}

export default Posts;
