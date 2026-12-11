import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router';
import { PostsContext } from '../Contexts/PostContext';

const CreatePost = () => {
    const { addPost } = useContext(PostsContext);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        addPost({ title, content });
        navigate('/');
    };

    return (
        <div className='max-w-3xl mx-auto bg-white rounded-2xl mt-4 shadow-2xl p-5'>
            <h2>Create a New Post</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>
                        Title:{' '}
                        <input
                            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-blue-500 focus:ring-2 focus: ring-blue-100 w-1/3"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </label>
                </div>
                <div>
                    <label>
                        Content:{' '}
                        <textarea
                            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-blue-500 focus:ring-2 focus: ring-blue-100 w-1/3"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            required
                        ></textarea>
                    </label>
                </div>
                <button className='w-1/2 bg-blue-600 rounded-md p-1 mt-2 text-white' type="submit">Create Post</button>
            </form>
        </div>
    );
};

export default CreatePost;
