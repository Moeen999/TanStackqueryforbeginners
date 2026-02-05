import { useEffect, useState } from "react";
import { FetchData } from "../API/postApiData";
export const FetchOld = () => {
  // const [isPending, setTransition] = useTransition();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const postsData = async () => {
    try {
        setLoading(true);
      const res = await FetchData();
      setPosts(res.data);

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };
  useEffect(() => {
    postsData();
  }, []);
  if (loading) {
    return <h1>Loading.....</h1>;
  } else
    return (
      <ul>
        <h1>Hi FetchOld</h1>
        {posts.map((currPost) => {
          return(
            <li key={currPost.id}>
             <p>{currPost.id}</p>
             <p>{currPost.title}</p>
             <p>{currPost.body}</p>
            </li>
          )
        })}
      </ul>
    );
};
