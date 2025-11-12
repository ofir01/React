import React, { useEffect, useState } from "react";

export default function Posts(props) {
    const [posts, setPosts] = useState([]);
    const [users, setUsers] = useState([]);


    useEffect(() => {
        fetchData();
        async function fetchData() {
            try {
                const postsData = await fetch("https://jsonplaceholder.typicode.com/posts").then(response => response.json());//הפוסטים
                const usersData = await fetch("https://jsonplaceholder.typicode.com/users").then(response => response.json());//משתמשים

                setPosts(postsData);
                setUsers(usersData);
            } catch (error) {
                console.error("שגיאה בשליפת הנתונים:", error);
            }
        }

    }, []);



    function FilterDivPost(post, author) {
        return (
            <div className="Post">
                <h2 className="h2Post">{post.title}</h2>
                <p>{post.body}</p>
                <p className="pPost">מאת: {author ? author.name : "לא ידוע"}</p>
                <span className="spamPost">Post id: {post.id}</span>
            </div>
        );
    }


    function FilterPost(query) {
        if (!query || query == 0) {
            return posts.map((post) => {
                const author = users.find((u) => u.id == post.userId);
                return (FilterDivPost(post, author));
            })
        } else {
            const author = users.find((u) => u.id == query);
            const postQuery = posts.filter((u) => u.userId == query);
            if (author && postQuery) {
                return (
                    <>
                        <div className="author-card">
                            <h2>{author.name}</h2>
                            <p><strong>אימייל:</strong> {author.email}</p>
                            <p><strong>כתובת:</strong> {author.address.street}, {author.address.suite}, {author.address.city}</p>
                            <p><strong>טלפון:</strong> {author.phone}</p>
                            <p><strong>אתר:</strong> <a href={`http://${author.website}`} target="_blank">{author.website}</a></p>
                        </div>

                        {postQuery.map((post) => {
                            return (FilterDivPost(post, author));
                        })
                        }
                    </>
                )
            }



        }
    }




    return (
        <div className="continerPost">
            <h1 className="h1Post">📜 רשימת פוסטים</h1>
            {FilterPost(props.query)}
        </div>
    );
}





