import React from 'react'
import { useSelector } from 'react-redux';

export default function Faq() {

  const like = useSelector((state) => state.comments);

  let favariteItemCom = like.map((item, index) => {
    if (item.like) {
      return (
        <div className='comment' key={index}>
          <div className='comment-wow'>
            <h2 className='comment-item like'>
              {index + 1} Имя пользователя: {item.name}
            </h2>
            <div className='comment-text'>
              <p>Комментарий: {item.comment}</p>
            </div>
          </div>
        </div>
      );
    }
  })


    return (
      <div className='faq'>
        <h1>Favarite Comment</h1>
        {favariteItemCom}
      </div>
    )
} 
