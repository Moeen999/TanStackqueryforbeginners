import {useInView} from "react-intersection-observer"
import { useInfiniteQuery } from "@tanstack/react-query";
import { FetchUsers } from "../API/postApiData";
import { useEffect } from "react";

export const InfiniteScrollComp = () => {
  const {
    data,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    isLoading,
    isError,
    error,
  } = useInfiniteQuery({
    queryKey: ["users"],
    queryFn: FetchUsers,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === 10 ? allPages.length + 1 : undefined;
    },
  });

  // ! useInterSectionObserver()
     useInView()

  const handleScroll = () => {
    const isBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 1;
    if (isBottom && hasNextPage) {
      fetchNextPage();
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasNextPage]);

  if (isLoading) return <div className="text-center py-10">Loading...</div>;
  if (isError) return <h1 className="text-center text-red-500">{error.message}</h1>;

  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center pt-10 pb-4">Welcome to Infinite Scrolling</h1>

      <div className="flex flex-wrap justify-center gap-6 px-4">
        {data?.pages?.map((pages, idx) => (
          pages.map((user, index) => {
            const { id, login, avatar_url } = user;
            return (
              <div
                key={`${idx}-${index}`}
                className="bg-white rounded-xl shadow-md w-72 p-4 text-center"
              >
                <img
                  src={avatar_url}
                  alt={login}
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
                <h2 className="font-semibold text-lg">Name: {login}</h2>
                <p className="text-sm text-white/50">User ID: {id}</p>
              </div>
            );
          })
        ))}
      </div>

      {isFetchingNextPage && (
        <div className="text-center py-8 font-medium">Loading more users...</div>
      )}
    </div>
  );
};
