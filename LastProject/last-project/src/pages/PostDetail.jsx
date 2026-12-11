import React, { useContext } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router';
import { PostsContext } from '../Contexts/PostContext';

const PostDetail = () => {
    const { posts } = useContext(PostsContext);
    const { postId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const currentId = parseInt(postId);
    const post = posts.find((p) => p.id === currentId);

    if (!post) {
        return <p>Post not found.</p>;
    }

    const handleNavigation = (direction) => {
        const newId = direction === 'next' ? currentId + 1 : currentId - 1;
        const newPost = posts.find((p) => p.id === newId);

        if (newPost) {
            navigate(`/posts/${newId}`, {
                state: { fromPostId: currentId },
            });
        }
    };

    return (
        <div className='max-w-2xl mx-auto bg-white rounded-md shadow-2xl p-4 mt-2'>
            <div className='p-2'>
                <h2>{post.title}</h2>
                <p>{post.content}</p>
                <button className='bg-blue-600 px-3 py-2 m-2 rounded-md text-white' onClick={() => handleNavigation('prev')}>Previous</button>
                <button className='bg-blue-600 px-3 py-2 m-2 rounded-md text-white' onClick={() => handleNavigation('next')}>Next</button>
                {location.state && (
                    <p>You navigated here from post ID: {location.state.fromPostId}</p>
                )}
            </div>

        </div>
    );
};

export default PostDetail;
