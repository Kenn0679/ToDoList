import { type RouteConfig, index, route } from '@react-router/dev/routes';

const filePrefix = (fileName: string) => `routes/${fileName}.tsx`;

export default [index(filePrefix('home')), route('/about', filePrefix('about'))] satisfies RouteConfig;
