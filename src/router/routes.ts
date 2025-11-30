import type { RouteRecordRaw } from 'vue-router';
import CoinPage from 'src/pages/CoinPage.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    //children: [{ path: '', component: () => import('pages/IndexPage.vue') }],
    children: [
      { path: "", component: CoinPage },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
