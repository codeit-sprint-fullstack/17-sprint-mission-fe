import React from "react";
import HeartIcon from "@/assets/images/icons/ic_heart.svg";
import DefaultImage from "@/assets/images/icons/img_default.svg";

function ItemCard({ item }) {
  return (
    <div className="itemCard">
      <img src={DefaultImage.src} alt="" />
      <div className="itemSummary">
        <h2 className="itemName">{item.name}</h2>
        <p className="itemPrice">{item.price.toLocaleString()}원</p>
        <div className="favoriteCount">
          <img src={HeartIcon.src} alt="" />
          {item.favoriteCount}
        </div>
      </div>
    </div>
  );
}

export default ItemCard;
