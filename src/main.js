import iziToast from "izitoast";

import './css/styles.css';
import 'izitoast/dist/css/iziToast.min.css';

import { getImagesByQuery } from './js/pixabay-api';

import {
    createGallery,
    clearGallery,
    showLoader,
    hideLoader,
    showLoadMoreBtn,
    hideLoadMoreBtn,
} from './js/render-functions.js';

const form = document.querySelector('.form');
const loadMoreBtn = document.querySelector('.load-btn');

let query = '';
let page = 1;
const perPage = 15;



form.addEventListener('submit', onSearch
);


async function onSearch(event) {
       event.preventDefault();
    
    query = event.currentTarget.elements.query.value.trim();
    
    if (!query) {
        iziToast.warning({
            message: 'Please enter search query!',
        })
        return;
    }
    
    page = 1;
    clearGallery();
    hideLoadMoreBtn();
    
    try {
        showLoader();
        const data = await getImagesByQuery(query, page);
        if (data.hits.length === 0) {
            iziToast.info({
                message: "Sorry, there are no images matching youe searth query. Please try again!"
            });
            return;
        }
        
        createGallery(data.hits);
        
        if (page * perPage < data.totalHits) {
            showLoadMoreBtn();
        } else {
            iziToast.info({
                message: "We're sorry, but you've reached the end of search results.",
            });
        }
    }
    catch (error) {
        console.error(error);
        iziToast.error({
            message: 'Somthing went wrong. Please try again!',
        });
    } finally {
        hideLoader();
        loadMoreBtn.disabled = false;
    }
}

loadMoreBtn.addEventListener('click', onLoadMore);

async function onLoadMore() {
    const nextPage = page + 1;

    try {
        showLoader();
        hideLoadMoreBtn();

        const data = await getImagesByQuery(query, nextPage);
        if (data.hits.length === 0) {
            hideLoadMoreBtn();
            return;
        }

        createGallery(data.hits);
        page = nextPage;

        if (page * perPage >= data.totalHits) {
            hideLoadMoreBtn();

            iziToast.info({
                message: "We're sorry, but you've reached the end of search results.",
            });
        } else {
            showLoadMoreBtn();
        }

        const lastCard = document.querySelector('.gallery').lastElementChild;
        if (lastCard) {
            const cardHeight = lastCard.getBoundingClientRect().height;

            window.scrollBy({
                top: cardHeight * 2,
                behavior: 'smooth',
            });
        }
    
    } catch (error) {
        console.error(error);
        iziToast.error({
            message: 'Somthing went wrong. Please try again!',

        })
    }
    finally {
        hideLoader();
         loadMoreBtn.disabled = false;
    }
}






