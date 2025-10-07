import React, { useEffect, useState } from "react";

type Post = {
    id: number;
    title: string;
};

export default function DataFetcher() {
    const [data, setData] = useState<Post[]>([]);
    useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
        .then((res) => res.json())
        .then((json: Post[]) => setData(json));
    return () => console.log("Cleanup");
    }, []);
    return <div>{data.length} posts loaded</div>;
}