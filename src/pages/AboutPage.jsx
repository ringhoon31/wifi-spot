import React from 'react'

const AboutPage = () => {
  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-xl font-bold">About</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Shop Spot은 서울 지역의 편의점, 마트, 문구점,
        생활용품점 등 일상생활에 필요한 상점의 위치를
        지도에서 검색하고 확인할 수 있는 서비스입니다.
      </p>
      <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
        <li className="rounded-xl bg-slate-50 p-4"><b className="block text-blue-600">검색</b>이름·주소로 찾기</li>
        <li className="rounded-xl bg-slate-50 p-4"><b className="block text-blue-600">지도</b>카카오맵 마커로 위치 확인</li>
        <li className="rounded-xl bg-slate-50 p-4"><b className="block text-blue-600">즐겨찾기</b>자주 가는 곳 저장</li>
      </ul>
      <p className="mt-6 text-xs text-slate-500">
        데이터 출처 : 소상공인시장진흥공단 상가(상권)정보
        (2026년 9월 기준)
      </p>
    </div>
  )
}

export default AboutPage