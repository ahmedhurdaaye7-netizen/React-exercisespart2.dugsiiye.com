import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router';
import { PostsContext } from '../Contexts/PostContext';

const Home = () => {
    const { posts } = useContext(PostsContext);
    const location = useLocation();
    const query = new URLSearchParams(location.search);
    const searchTerm = query.get('search') || '';

    const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className='max-w-4xl mx-auto mt-7 bg-white shadow-2xl rounded-md '>
            <div className='flex  justify-center flex-col p-4'>
                <h2 className=' font-bold capitalize mb-2'>Blog Posts</h2>
                <form className='w-full'
                >
                    <input
                        type="text"
                        name="search"
                        placeholder="Search posts"
                        defaultValue={searchTerm}
                        className='w-1/2 bg-white shadow-3xl p-2 border-2 border-grey-600'
                    />
                    <br />
                    <button className='w-1/2 bg-blue-600 rounded-md p-1 mt-2 text-white' type="submit">Search</button>
                </form>
                <ul>
                    {filteredPosts.map((post) => (
                        <li key={post.id}>
                            <Link
                                className='text-blue-600 underline  capitalize' to={`/posts/${post.id}`}>{post.title}</Link>
                        </li>
                    ))}
                </ul>
            </div>


        </div>
    );
};

export default Home;
