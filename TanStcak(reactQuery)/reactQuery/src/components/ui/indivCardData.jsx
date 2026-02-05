import { useQuery } from "@tanstack/react-query";
import { NavLink, useParams } from "react-router-dom";
import { IndiviualPost } from "../../API/postApiData";

export const IndividualCard = () => {
  const { id } = useParams();

  const { data, isPending, isError, error } = useQuery({
        // neechay wali line mian ham posts k saath comma sy seperate kr k 
        // id bhi de skty hain jo k aik best practice hai 

    queryKey: ["posts",id],
    // individual data get krty waqt ham direct 
    // function main id pass kr k ham data access nahi 
    // kr skty is liayt hamain aik fat arrow function lana 
    // parta hai
    queryFn: () => IndiviualPost(id),
  });

  if (isPending) return <div className="loading"></div>
  if (isError) return <h1>Chutya {error.message} aa gya </h1>
  console.log(data);

  return(
    <> 
    {/* yahan pr jo data ayta hai us ky liay ham 
    dubara sy map nahi chalaingy bal k direct deata ko acces kr laingy */}
        <h3>{data.id}</h3>
        <h3>{data.title}</h3>
        <h3>{data.body}</h3>
        <NavLink to={`/fetchrq`}>
            Go Back
        </NavLink>
            </>
  )
};
