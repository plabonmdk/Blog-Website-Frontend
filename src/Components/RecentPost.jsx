import React, { useEffect, useState } from "react";
import { FaCalendarAlt, FaEye } from "react-icons/fa";
import { useNavigate } from "react-router";
import { get } from "../services/Endpoint";
import AOS from "aos";
import "aos/dist/aos.css";


export default function RecentPost() {

  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);



  const getPost = async () => {

    try {

      const response = await get("/blog/getposts");


      if(response.data.success){

        setPosts(response.data.posts);

      }


    } catch(error){

      console.log(error);

    }

  };



  useEffect(()=>{

    getPost();


    AOS.init({
      duration:800,
      once:true,
    });


  },[]);



  return (

<section className="container ">


<div 
className="text-center mb-5"
data-aos="fade-up"
>

<h2 className="fw-bold text-black display-5">
Recent Posts
</h2>


<p className="text-secondary">
Discover our latest blogs and stay updated.
</p>


</div>





<div className="row g-4">


{
posts.map((post,index)=>(


<div

className="col-12 col-md-6 col-lg-4"

key={post._id}

data-aos="zoom-in"

data-aos-delay={index * 100}

>


<div

className="card h-100 shadow-lg border-success"

style={{

backgroundColor:"#1e1e1e",

borderWidth:"2px",

borderRadius:"15px",

overflow:"hidden"

}}

>



<img

src={`https://blog-website-backend-one.vercel.app/images/${post.image}`}

alt={post.title}

className="card-img-top"

style={{

height:"240px",

objectFit:"cover"

}}

/>





<div className="card-body text-white d-flex flex-column">


<h4 className="card-title fw-bold">

{post.title}

</h4>




<p className="card-text text-secondary flex-grow-1">

{post.desc}

</p>





<div className="d-flex justify-content-between align-items-center mb-3">


<small className="text-secondary d-flex align-items-center gap-2">

<FaCalendarAlt />

{

post.createdAt

?

new Date(post.createdAt).toLocaleDateString()

:

"No Date"

}

</small>




<small className="text-warning d-flex align-items-center gap-2">

<FaEye />

{

post.views || 0

}

 Views

</small>



</div>





<button

onClick={()=>navigate(`/post/${post._id}`)}

className="btn btn-success w-100 fw-semibold"

>

Read Article →

</button>




</div>



</div>



</div>



))

}


</div>





{
posts.length===0 &&

<div className="text-center text-white mt-5">

<h4>
No Posts Found
</h4>

</div>

}


</section>


  );

}