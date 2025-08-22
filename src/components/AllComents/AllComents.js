import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DelateUser, FavariteUser } from "../../redux/actions";

export default function AllComments() {
  const [searchName, setSearchName] = useState("");

  const comments = useSelector((state) => state.comments);
  const dispatch = useDispatch();

  const handleDeleteUser = (index) => {
    dispatch(DelateUser(index));
  };

  const handleToggleFavorite = (index) => {
    dispatch(FavariteUser(index));
  };

  // фильтрация списка по имени
  const filteredComments = comments.filter((item) =>
    item.name.toLowerCase().includes(searchName.toLowerCase())
  );

  

  return (
    <div className="all_Comment_Block">
      <h1>All Comments</h1>

      <input
        type="text"
        placeholder="Поиск по имени..."
        value={searchName}
        onChange={(e) => setSearchName(e.target.value)}
      />

    // filter block
    {filteredComments.length > 0 ? (
  filteredComments.map((item, index) => {
    const styleItem = item.like ? "comment-item like" : "comment-item";

    return (
      <div className="comment" key={index}>
        <div className="comment-wow">
          <h2 className={styleItem}>
            {index + 1} Имя пользователя: {item.name}
          </h2>
          <div className="comment-text">
            <p>Комментарий: {item.comment}</p>
            <button
              onClick={() => handleDeleteUser(index)}
              className="delate"
            >
              Удалить
            </button>
            <button
              onClick={() => handleToggleFavorite(index)}
              className="favorite"
            >
              {item.like ? "Убрать из избранного" : "В избранное"}
            </button>
          </div>
        </div>
      </div>
    );
  })
) : (
  <p style={{ color: "red" }}>Пользователь не найден</p>
)}
    </div>
  );
}
