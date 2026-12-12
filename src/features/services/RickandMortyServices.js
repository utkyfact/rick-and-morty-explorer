import { createApi, fetchBaseQuery, retry } from '@reduxjs/toolkit/query/react'

const baseQuery = fetchBaseQuery({ baseUrl: 'https://rickandmortyapi.com/api/' })

// API hız sınırına takılınca (429) cevapta CORS başlığı olmadığı için tarayıcı bunu
// FETCH_ERROR olarak görüyor. Onları bekleyip tekrar dene, 404 gibi kesin cevapları deneme.
const baseQueryWithRetry = retry(async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions)
  const status = result.error?.status
  if (typeof status === 'number' && status !== 429) retry.fail(result.error, result.meta)
  return result
}, {
  maxRetries: 4,
  backoff: (attempt) => new Promise((resolve) => setTimeout(resolve, Math.min(1000 * 2 ** (attempt - 1), 5000))),
})

export const rickAndMortyApi = createApi({
  reducerPath: 'rickAndMortyApi',
  baseQuery: baseQueryWithRetry,
  keepUnusedDataFor: 3600,
  endpoints: (builder)=> ({
    getAllCharacter: builder.query({
        query: (filter) => {
            const param = new URLSearchParams()
            Object.entries(filter).forEach(([key,value])=>{
                if(value){
                    param.append(key,value)
                }
            })
            return {
                url: `character?${param.toString()}`,
                method: "GET"
            }  
        }
    }),
    getCharacter: builder.query({
        query: (id) => `character/${id}`
    }),
    getAllLocations: builder.query({
        query: (filter) => {
            const param = new URLSearchParams()
            Object.entries(filter).forEach(([key,value])=>{
                if(value){
                    param.append(key,value)
                }
            })
            return {
                url: `location?${param.toString()}`,
                method: "GET"
            }  
        }
        // query: (page) => ({
        //     url: `location/?page=${page}`,
        //     method: "GET"
        // })
    }),
    getLocation: builder.query({
        query: (id) => ({
            url: `location/${id}`,
            method: "GET"
        })
    }),
    getAllEpisodes: builder.query({
        query: (filter) => {
            const param = new URLSearchParams()
            Object.entries(filter).forEach(([key,value])=>{
                if(value){
                    param.append(key,value)
                }
            })
            return {
                url: `episode?${param.toString()}`,
                method: "GET"
            }  
        },
        // query: (page) => ({
        //     url: `episode/?page=${page}`,
        //     method: "GET"
        // })
    }),
    getEpisode: builder.query({
        query: (id) => ({
            url: `episode/${id}`,
            method: "GET"
        })
    }),
    // ids: "1,2,3" gibi virgüllü metin. API tek id için obje, birden fazla id için dizi döndürüyor; hep diziye çeviriyoruz
    getCharactersByIds: builder.query({
        query: (ids) => `character/${ids}`,
        transformResponse: (response) => [response].flat()
    }),
    getEpisodesByIds: builder.query({
        query: (ids) => `episode/${ids}`,
        transformResponse: (response) => [response].flat()
    }),
  }),
})

export const { 
    useGetAllCharacterQuery,
    useGetCharacterQuery,
    useGetAllLocationsQuery,
    useGetLocationQuery,
    useGetAllEpisodesQuery,
    useGetEpisodeQuery,
    useGetCharactersByIdsQuery,
    useGetEpisodesByIdsQuery
 } = rickAndMortyApi