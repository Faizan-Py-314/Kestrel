import React, { useState } from 'react'
import Dropdown from './Dropdown'

const Search = () => {
    const [query, setQuery] = useState('')

    const StatusDropdown = [
        { label: "Beginner", action: () => console.log('Beginner') },
        { label: "Intermediate", action: () => console.log('Intermediate') },
        { label: "Advanced", action: () => console.log('Advanced') },
    ]

  return (
    <div className='my-4 flex items-center justify-between'>
      <span className='hidden xl:block'>All Monitores</span>
      <div className='flex flex-col sm:flex-row items-center justify-between w-full gap-3 xl:justify-end xl:w-max'>
        <div className='flex items-center gap-3 w-full justify-between sm:w-max sm:justify-end'>
          <Dropdown title='Filter by Status' items_list={StatusDropdown}/>
          <Dropdown title='Filter by Latency' items_list={StatusDropdown}/>
        </div>
        <div className="relative w-full sm:w-max">
        <svg className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-neutral-600 dark:text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
          <input id="in-icons-search" onChange={(event) => setQuery(event.target.value)} name="q" type="search" autoComplete="off" enterKeyHint="search" placeholder='Search Monitors' aria-describedby="in-icons-search-msg" value={query} className="block h-11 w-full rounded-lg bg-neutral-100 pr-12 pl-10 text-base text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-600 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 aria-invalid:outline-red-600 dark:bg-neutral-900 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50 dark:aria-invalid:outline-red-500 [&::-webkit-search-cancel-button]:appearance-none" />
          <button type="button" id="in-icons-clear" hidden={!query} onClick={() => setQuery('')} aria-label="Clear search" className="absolute top-1/2 right-1.5 inline-flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-neutral-600 transition-colors duration-150 hover:bg-neutral-950/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 motion-reduce:transition-none dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50"><svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg></button>
        </div>
      </div>
    </div>
  )
}

export default Search