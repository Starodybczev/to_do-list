import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addComment  } from '../../redux/actions';
import AllComents from '../AllComents/AllComents';

export default function CommentBlock() {

  const [name, setName] = useState('');
  const [comment, setComment] = useState('');

  const dispatch  = useDispatch();

  const addUserComment = (e) => {
    e.preventDefault();
    dispatch (addComment({name, comment}));
    e.target.reset();
  }


return (
  <div className='comment-block-wrapper'>
    <form onSubmit={addUserComment} className='comment-block'>
      <h1>Comment Block</h1>
      <input onChange={(e) => setName(e.target.value)} type="text" placeholder="Enter your name"  required />
      <input onChange={(e) => setComment(e.target.value)} type="text" placeholder="Enter your comment" required />
      <button>Add Comment</button>
    </form>

 
  </div>
)
}
