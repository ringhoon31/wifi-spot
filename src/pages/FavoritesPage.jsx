import React from 'react'
import { useFavoritesContext } from '../contexts/FavoritesContext'
import { Link } from 'react-router-dom'

const FavoritesPage = () => {
  const { favorites, remove } = useFavoritesContext()

  return (
    <div className='mx-auto max-w-3xl'>

      <h1 className='text-xl font-bold'>
        Favorites
      </h1>

      <p className='mt-1 text-sm text-slate-500'>
        즐겨찾기한 편의점 {favorites.length}개
      </p>

      {favorites.length === 0 && (
        <div className='mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center'>

          <div className='mb-3 text-4xl'>♡</div>

          <p className='text-sm text-slate-500'>
            아직 등록된 즐겨찾기가 없습니다.
          </p>

          <Link
            to='/map'
            className='mt-4 inline-block rounded-xl bg-blue-600 px-4 py-2 text-sm text-white'
          >
            편의점 찾기
          </Link>

        </div>
      )}

      <ul className='mt-6 space-y-3'>

        {favorites.map((f) => (
          <li
            key={f.id}
            className='flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between'
          >

            <div className='min-w-0'>
              <div className='font-semibold'>
                {f.name}
              </div>

              <p className='mt-1 text-sm text-slate-500'>
                {f.detail}
              </p>

              <span className='mt-2 inline-block rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600'>
                {f.category}
              </span>
            </div>

            <div className='flex shrink-0 gap-2'>

              <Link
                to='/map'
                state={{ selectedSpot: f }}
                className='rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-100'
              >
                지도에서 보기
              </Link>

              <button
                onClick={() => remove(f)}
                className='rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-500 transition hover:bg-rose-100'
              >
                삭제
              </button>

            </div>

          </li>
        ))}

      </ul>
    </div>
  )
}

export default FavoritesPage