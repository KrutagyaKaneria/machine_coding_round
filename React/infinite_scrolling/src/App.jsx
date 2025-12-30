import  { useEffect, useState} from "react";

function InfiniteScroll(){
  const [item,setitem] = useState([]);
  const [page,setPage] = useState(1);
  const [loading,setloading] = useState(false);
  const [hasMore,setHasMore] = useState(true);

  const fetchData = async () => {
    if(loading || !hasMore){
      return;
    }

    setloading(true);

    const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${page}`);
    const data = await res.json();

    if(data.length === 0){
      setHasMore(false);
    }else{
      setitem
    }

  }
}
