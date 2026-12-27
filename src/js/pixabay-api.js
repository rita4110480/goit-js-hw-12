import axios from 'axios';

const API_KEY = '59210367-b3a9d285d519186a2369abcb9';
const BASE_URL = 'https://pixabay.com/api/';

const perPage = 15;

export const getImagesByQuery = async (query, page) => {
  const response = await axios.get(BASE_URL, {
    params: {
      key: API_KEY,
      q: query,
      per_page: perPage,
          page: page,
          image_type: 'photo',
          orientation: 'horizontal',
      safesearch: true,
    },
  });
  console.log(response.data);
  console.log(response.data.hits);
  return response.data;
};

