'use client';

import React, { useEffect, useState } from "react";
import { getProducts } from "../../../api/itemApi";
import ItemCard from "./ItemCard";
import SearchIcon from "@/assets/images/icons/ic_search.svg";
import Link from "next/link";
import DropdownMenu from "../../../components/UI/DropdownMenu";
import PaginationBar from "../../../components/UI/PaginationBar";

const getPageSize = () => {
  const width = window.innerWidth;
  if (width < 768) {
    // Mobile viewport
    return 4;
  } else if (width < 1280) {
    // Tablet viewport
    return 6;
  } else {
    // Desktop viewport
    return 10;
  }
};

function AllItemsSection() {
  const [orderBy, setOrderBy] = useState("recent");
  const [page, setPage] = useState(1);
  // 서버에서 미리 그릴 때는 window 가 없으므로 기본값 10, 브라우저에서는 화면 크기에 맞는 개수
  const [pageSize, setPageSize] = useState(() =>
    typeof window === "undefined" ? 10 : getPageSize()
  );
  const [itemList, setItemList] = useState([]);
  const [totalPageNum, setTotalPageNum] = useState();
  const [word, setWord] = useState(""); // 검색어 상태 추가

  const handleSortSelection = (sortOption) => {
    setOrderBy(sortOption);
  };

  const handleSearch = (e) => {
    setWord(e.target.value);
  };

  // 화면 크기가 바뀌면 한 페이지에 보여줄 개수를 다시 계산
  useEffect(() => {
    const handleResize = () => {
      setPageSize(getPageSize());
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // 정렬/페이지/개수/검색어가 바뀌면 상품 목록을 다시 요청
  useEffect(() => {
    getProducts({
      orderBy,
      skip: (page - 1) * pageSize,
      take: pageSize,
      word: word || undefined,
    }).then((products) => {
      setItemList(products.data);
      setTotalPageNum(Math.ceil(products.count / pageSize));
    });
  }, [orderBy, page, pageSize, word]);

  const onPageChange = (pageNumber) => {
    setPage(pageNumber);
  };

  return (
    <div className="allItemsContainer">
      <div className="allItemsSectionHeader">
        <h1 className="sectionTitle">판매 중인 상품</h1>
        <Link href="/registration" className="loginLink button">
          상품 등록하기
        </Link>
      </div>

      <div className="allItemsSectionHeader">
        <div className="searchBarWrapper">
          <img src={SearchIcon.src} alt="" />
          <input
            className="searchBarInput"
            placeholder="검색할 상품을 입력해 주세요"
            value={word}
            onChange={handleSearch} // 검색어 입력 핸들러 추가
          />
        </div>
        <DropdownMenu onSortSelection={handleSortSelection} />
      </div>

      <div className="allItemsCardSection">
        {itemList?.map((item) => (
          <ItemCard item={item} key={`market-item-${item.id}`} />
        ))}
      </div>

      <div className="paginationBarWrapper">
        <PaginationBar
          totalPageNum={totalPageNum}
          activePageNum={page}
          onPageChange={onPageChange}
        />
      </div>
    </div>
  );
}

export default AllItemsSection;
