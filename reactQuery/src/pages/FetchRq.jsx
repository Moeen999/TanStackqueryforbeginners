import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { deletePost, FetchData, updatePost } from "../API/postApiData";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { NavLink } from "react-router-dom";
import { useState } from "react";

export const FetchRq = () => {
  const [updatedPages, setUpdatedpages] = useState(0);
  const queryClient = useQueryClient();
  const { data, isError, isPending, error } = useQuery({
    queryKey: ["posts", updatedPages],
    queryFn: () => FetchData(updatedPages),
    placeholderData: keepPreviousData,
    // ?ye btata hai k apka data fresh hai ya nahi , aur time ka ye matlab hai k
    // ?apka data itnay time k baad baasi ho
    // ?jayga aur new request pr hi fresh data miliy
    // ?ga let suppose data ma later koi bhi changing hoti hai to us sy
    // ?hamain pata chal jayga

    // ?gcTime:1000,

    // ?neechay waly react tan stack polling k
    // ? andr  atay hain mtlab auto,atically
    // ?refetch krta hia data ko
    // ?data ko har 10 second me refetch karna hai
    // ?refetchInterval: 1000,
    // ?background
    // ?me bhi data ko refetch karna hai
    // ?kab tak data fresh rakhna hai using staleTime
    // ?refetchIntervalInBackground: true,
    // ?let suppose agr data pehly se fetch kiya hua hai
    // ?to 10 second ke andar agar data ko refetch kiya jata hai to wo data fresh
    // ? hi rahega agar 10 second ke baad data ko refetch
    // ?kiya jata hai to wo data stale ho jayega
    staleTime: 10000,
  });

  //!useMutation Hook
  const testMutation = useMutation({
    mutationFn: (id) => deletePost(id),
    // mutationFn: (id) => updatePost(id),
    // below is for deleting the post from the cache

    // onSuccess: (data, id) => {
    //   console.log(data);
    //   queryClient.setQueryData(["posts", updatedPages], (currElem) => {
    //     return currElem?.filter((post) => post.id !== id);
    //   });
    // },

    // onSuccess hamesha do parameters leta hai
    // pehla parameter hamesha data hota hai jo mutationFn se return hota hai
    // aur doosra wo id hai jispr click hoga to koi na koi kaam hoga
    onSuccess: (postsData, postsId) => {
      // ?update the post in the cache
      // ?note: postsdata k andar sara 100 posts ka data hoga
      // ?and postsId is the id of the post which we want to update
      // ?jab is ky ooper map lagyga to usky andr currPost k andar aik post ka data hoga
      //? jisko ham id k saath match karwaa k update karaingy aur phir CONDITION laga
      //? k agar currPost ka id postsId k barabar hai to usky title ko  update kar do
      //? aur agar nahi hai to currPost ko waise hi rakh do
      queryClient.setQueryData(["posts", updatedPages], (postsData) => {
        return postsData?.map((currPost) => {
          return currPost.id === postsId
            ? {
                ...currPost,
                title: "i have been updated",
                body: "main updated body hon",
                id: "meri id hai " + postsId,
              }
            : currPost;
        });
      });
    },
  });

  if (isPending) return <div className="loading"></div>;
  if (isError) return <h1>{`${error.message}`}</h1>;

  return (
    <div>
      <h1>Hi FetchRQ</h1>
      <ul className="container">
        {data?.slice(0, 20).map((currPost) => {
          const { id, title, body } = currPost;
          return (
            <li
              key={currPost.id}
              className="border border-orange-400 md:p-4 rounded-md"
            >
              <NavLink to={`/fetchrq/${id}`}>
                <h3>{id}</h3>
                <h3>{title}</h3>
                <h3>{body}</h3>
              </NavLink>
              <button
                onClick={() => testMutation.mutate(id)}
                className="border border-red-500 p-2 "
              >
                Delete Post
              </button>
              <button
                onClick={() => testMutation.mutate(id)}
                className="border border-green-500 p-2 "
              >
                Update Post
              </button>
            </li>
          );
        })}
      </ul>
      <div className="buttons">
        <button
          onClick={() => setUpdatedpages((prevVal) => prevVal - 3)}
          disabled={updatedPages < 1 ? true : false}
          className="prevBtn"
        >
          Previous
        </button>
        <h2>{updatedPages / 3 + 1}</h2>
        <button
          onClick={() => setUpdatedpages((prevVal) => prevVal + 3)}
          disabled={updatedPages > 55 ? true : false}
          className="nextBtn"
        >
          Next
        </button>
      </div>
    </div>
  );
};
