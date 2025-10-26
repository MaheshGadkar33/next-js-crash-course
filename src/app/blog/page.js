import Link from "next/link";
import { Suspense } from "react";
import Posts from "./components/posts";

export default async function BlogPage() {
  console.log("server component");
  // const data = await fetch("https://jsonplaceholder.typicode.com/posts");
  // const posts = await data.json();
  // const posts = [
  //   {
  //     id: 1,
  //     title: "post 1",
  //     body: "post body 1",
  //   },
  //   {
  //     id: 2,
  //     title: "post 2",
  //     body: "post body 2",
  //   },
  // ];
  const promise = fetch("https://jsonplaceholder.typicode.com/posts").then(
    (res) => res.json()
  );

  return (
    <div>
      <h1>Welcome to Blog Page in Next App</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <Posts promise={promise} />
      </Suspense>
    </div>
  );
}
