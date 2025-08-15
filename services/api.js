import axios from 'axios';

const API_URL = 'https://YOUR-MOCKAPI-URL/api/v1';

export async function getBrands() {
  try {
    const res = await axios.get(`${API_URL}/brands`);
    return res.data;
  } catch (e) {
    console.warn('getBrands error', e?.message);
    return [];
  }
}

export async function getBrandById(id) {
  try {
    const res = await axios.get(`${API_URL}/brands/${id}`);
    return res.data;
  } catch (e) {
    console.warn('getBrandById error', e?.message);
    return null;
  }
}
