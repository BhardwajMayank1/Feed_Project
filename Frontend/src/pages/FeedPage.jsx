import React from 'react'
import{useState,useEffect} from 'react'
import axios from 'axios'

const FeedPage =()=>{
    const [posts ,setPosts]=useState([{
        _id:"1",
        image :"https://ik.imagekit.io/dbjntr19m/image_xSkcp-ZiJ.jpg",
        caption:"sample caption"
    }])

    useEffect(()=>{
        axios.get("http://localhost:3000/posts")
        .then((res)=>{
            setPosts(res.data.posts)
        })
    },[])

    return(
            <section className='feed-section'>

                {
                    posts.length>0?(
                        posts.map((post)=>(
                            <div key={post._id} className='post-card'>
                                <img src={post.image} alt={post.caption} />
                                <p>{post.caption}</p>
                            </div>
                        ))
                    ):(
                        <h1>N0 Post Available</h1>
                    )
                }

            </section>
    )
}

export default FeedPage