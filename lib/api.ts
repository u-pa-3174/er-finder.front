import axios from 'axios';
import Cookies from 'js-cookie';

// ==============================
// baseURL設定（環境に応じて切り替え）
// ==============================
const baseURL = process.env.NODE_ENV === 'production' 
  ? 'https://er-finder-api.onrender.com/api/v1'
  : 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL,
});

// ==============================
// logout関数を登録する口
// ==============================
let logoutHandler: (() => void) | null = null;
export const setLogoutHandler = (fn: () => void) => {
  logoutHandler = fn;
};

// ==============================
// リクエストインターセプター
// ==============================
api.interceptors.request.use((config) => {
  config.headers.set('access-token', Cookies.get('access-token') || '');
  config.headers.set('client', Cookies.get('client') || '');
  config.headers.set('uid', Cookies.get('uid') || '');

  return config;
});

// ==============================
// レスポンスインターセプター
// ==============================
api.interceptors.response.use(
  (response) => {
    const accessToken = response.headers['access-token'];
    const client = response.headers['client'];
    const uid = response.headers['uid'];

    if (accessToken && client && uid) {
      Cookies.set('access-token', accessToken);
      Cookies.set('client', client);
      Cookies.set('uid', uid);
    }

    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('access-token');
      Cookies.remove('client');
      Cookies.remove('uid');
      if (logoutHandler) {
        logoutHandler();
      } else {
        window.location.href = '/sign_in';
      }
    }
    return Promise.reject(error);
  }
);

// ==============================
// 型定義
// ==============================
export interface Hospital {
  id: number;
  name: string;
  address: string;
  region: string;           
  phone_number: string;
  message: string;
  is_favorited: boolean;
  emergency_transport: boolean;
  image_url: string | null;
  hospital_id: number;      
}

export interface Notification {
  id: number;
  message: string;
  created_at: string;
}

export interface SignUpParams {
  name: string;
  email: string;
  password: string;
  hospital_id?: number;
}

export interface SignInParams {
  email: string;
  password: string;
}

export interface PasswordResetParams {
  email: string;
  redirect_url: string;
}

export interface FetchHospitalsParams {
  page: number;
  name?: string;
  region?: string;
}

export interface HospitalsResponse {
  hospitals: Hospital[];
  total_pages: number;
  current_page: number;
}

export interface LoginUser {
  id: number;
  email: string;
  hospital_id: number | null;
}

// ==============================
// 認証API
// ==============================
export const signUpApi = async (data: SignUpParams) => {
  return await api.post('/auth', data);
};

export const signInApi = async (data: SignInParams) => {
  return await api.post('/auth/sign_in', data);
};

export const signOutApi = async () => {
  return await api.delete('/auth/sign_out');
};

//パスワードリセットメール
export const forgotPasswordApi = async (
  data: PasswordResetParams
) => {
  return await api.post("/auth/password", data);
};

//要改善の可能性
export const resetPasswordApi = async (data: {
  password: string;
  password_confirmation: string;
  token: string;
  uid: string;
  client: string;
}) => {
  return await api.put(
    '/auth/password',
    {
      password: data.password,
      password_confirmation: data.password_confirmation,
    },
    {
      headers: {
        'access-token': data.token,
        'uid': data.uid,
        'client': data.client,
      },
    }
  );
};

// ==============================
// ログインユーザーAPI
// ==============================
export const fetchLoginUserApi = async (
  uid: string,
  client: string,
  accessToken: string
): Promise<LoginUser> => {
  const res = await api.get<LoginUser>('/login_user', {
    headers: { uid, client, 'access-token': accessToken },
  });
  return res.data;
};

// =============================
// 病院API
// ==============================
export const fetchHospitalsApi = async (
  params: FetchHospitalsParams
): Promise<HospitalsResponse> => {
  const res = await api.get('/hospitals', {
    params: {
      page: params.page,
      name: params.name,
      region: params.region,
    },
  });
  return res.data;
};

export const fetchHospitalApi = async (id: number): Promise<Hospital> => {
  const res = await api.get(`/hospitals/${id}`);
  return res.data;
};

export const updateHospitalApi = async (
  id: number,
  formData: FormData
): Promise<void> => {
  await api.patch(`/hospitals/${id}`, formData);
};

// ==============================
// 通知API
// ==============================
export const fetchNotificationsApi = async (): Promise<Notification[]> => {
  const res = await api.get('/notifications');
  return res.data;
};

// ==============================
// お気に入りAPI
// ==========================
// ====
export const toggleFavoriteApi = async (
  hospitalId: number,
  isFavorited: boolean
): Promise<void> => {
  if (isFavorited) {
    await api.delete(`/hospitals/${hospitalId}/favorites`);
  } else {
    await api.post(`/hospitals/${hospitalId}/favorites`);
  }
};

export const fetchFavoritesApi = async (): Promise<Hospital[]> => {
  const res = await api.get('/favorites');
  return res.data.hospitals;
};

// ==============================
// export
// ==============================
export default api;