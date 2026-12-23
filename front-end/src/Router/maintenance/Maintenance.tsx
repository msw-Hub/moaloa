// src/Router/maintenance/Maintenance.tsx
import React from "react";
import { Link } from "react-router-dom";
import { DefaultMetas } from "../../metadatas/metadatas";

// 서비스 종료 안내 화면 (이전: 서버 점검 안내)
const Maintenance: React.FC = () => {
  return (
    <>
      {/* viewport 설정이 메타 컴포넌트에 있어, 빼면 모바일 화면이 깨진다 */}
      <DefaultMetas />
      <div className="flex flex-col items-center justify-center w-full min-h-[80vh] gap-4 p-4 text-ctdark dark:text-light">
        {/* 이전 문구: 서버 점검 중 / 현재 서버 점검 중입니다. 불편을 드려 죄송합니다. */}
        <h1 className="sm:text-4xl text-2xl font-bold text-center">서비스가 종료되었습니다</h1>
        <p className="text-center break-keep max-w-xl">로스트아크 2부 업데이트로 경매장과 전리품 경매가 없어지는 등 게임 구조가 바뀌어, 시세와 경매 계산 기능을 더 이상 제공할 수 없게 되었습니다.</p>
        <p className="text-center break-keep">2026년 12월 24일에 서비스를 종료했습니다. 그동안 이용해 주셔서 감사합니다.</p>
        <Link to="/" className="btn py-2 px-4">
          홈으로
        </Link>
      </div>
    </>
  );
};

export default Maintenance;
