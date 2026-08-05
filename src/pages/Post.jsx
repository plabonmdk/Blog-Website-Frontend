import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import axios from "axios";
import Swal from "sweetalert2";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Post() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post,setPost] = useState(null);
  const [comments,setComments] = useState([]);
  const [comment,setComment] = useState("");
  const getPost = async()=>{
    try{
      const res = await axios.get(
        `https://blog-website-backend-one.vercel.app/blog/post/${id}`
      );
      if(res.data.success){
        setPost(res.data.post);
      }
    }catch(error){
      console.log(error);
    }
  };
  const getComments = async()=>{
    try{
      const res = await axios.get(
        `https://blog-website-backend-one.vercel.app/comment/${id}`
      );
      if(res.data.success){
        setComments(res.data.comments || []);
      }
    }catch(error){
      console.log(error);
    }
  };
  useEffect(()=>{
    AOS.init({
      duration:800,
      once:true
    });
    getPost();
    getComments();
  },[id]);
  const handleSubmit = async(e)=>{
    e.preventDefault();
    if(!comment.trim()){
      return Swal.fire({
        icon:"warning",
        title:"Empty Comment",
        text:"Please write something"
      });
    }
    try{
      const res = await axios.post(
        "https://blog-website-backend-one.vercel.app/comment/addComment",
        {
          postId:id,
          comment
        },
        {
          withCredentials:true
        }
      );
      if(res.data.success){
        Swal.fire({
          icon:"success",
          title:"Comment Added",
          timer:1200,
          showConfirmButton:false
        });
        setComment("");
        getComments();
      }
    }catch(error){
      Swal.fire({
        icon:"error",
        title:"Failed",
        text:error.response?.data?.message || "Error"
      });
    }
  };
  if(!post){
    return(

      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <h2 className="text-2xl">
          Loading...
        </h2>
      </div>

 )}
return(
<section
className="py-5"
style={{
background:"#111",
minHeight:"100vh"
}}>
<div className="container">
<div
data-aos="fade-up"
className="shadow-lg overflow-hidden"
style={{
background:"#1d1d1d",
borderRadius:"25px"
}}>
<img
data-aos="zoom-in"
src={`https://blog-website-backend-one.vercel.app/images/${post.image}`}
alt={post.title}
className="w-100"
style={{
height:"450px",
objectFit:"cover"
}}/>
<div className="p-4 p-md-5 text-white">
<h1 data-aos="fade-right"className="fw-bold display-5">{post.title}</h1>
<div className="text-secondary mb-4">
📅 {new Date(post.createdAt).toLocaleDateString()}
</div>
<hr/>
<p data-aos="fade-up"className="fs-5 text-light">{post.desc}</p>
<div data-aos="fade-up"className="mt-4 lh-lg">{post.content}</div>
<button onClick={()=>navigate(-1)}className="btn btn-success mt-4 px-4">← Back</button>
<hr className="my-5"/>
<h3 data-aos="fade-right"className="fw-bold">💬 Leave a Comment</h3>
<form data-aos="fade-up"onSubmit={handleSubmit}>
<textarea className="form-control bg-dark text-white border-0 mt-3"rows="4"placeholder="Write your comment..."value={comment}onChange={(e)=>setComment(e.target.value)}/>
<button className="btn btn-success mt-3 px-4">Post Comment</button>
</form>
<hr className="my-5"/>
<h3 className="fw-bold">Comments ({comments.length})</h3>{comments.length===0 ?
<p className="text-secondary mt-3">No comments yet</p>:comments.map((item)=>(<div data-aos="fade-left" key={item._id} className="mt-4 p-3 rounded-4 d-flex align-items-start" style={{background:"#292929"}}>
<img src={item.userId?.imagePath ? `https://blog-website-backend-one.vercel.app/images/${item.userId.imagePath}` : "https://cdn-icons-png.flaticon.com/512/149/149071.png"}alt="profile" className="rounded-circle me-3" style={{width:"60px",height:"60px",objectFit:"cover"}}/>
<div>
<h5 className="text-success fw-bold mb-1">{item.userId?.FullName || "User"}</h5>
<p className="mb-2 text-white">{item.comment}</p>
<small className="text-secondary">{new Date(item.createdAt).toLocaleDateString()}</small>
</div>
</div>
))}
</div>
</div>
</div>
</section>
)}