import React from 'react'
import { useQuery } from '@tanstack/react-query'

const Childthree = () => {
  // ✅ Define the API call function correctly
  const apiCall = async () => {
    const res = await fetch('https://api.github.com/repos/Gayathri-0115/Quotes-Generator')
    if (!res.ok) {
      throw new Error('Network response was not ok')
    }
    return res.json()
  }

  // ✅ Correct useQuery syntax for TanStack v5
  const { isLoading, data, error } = useQuery({
    queryKey: ['githubData'],
    queryFn: apiCall,
  })

  if (isLoading) {
    return <h1>Loading...</h1>
  }

  if (error) {
    return <h1>Error: {error.message}</h1>
  }

  console.log(data)

  return (
    <div>
      <h1>Repository: {data.name}</h1>
      <p>Description: {data.description}</p>
      <p>Stars: {data.stargazers_count}</p>
    </div>
  )
}

export default Childthree
