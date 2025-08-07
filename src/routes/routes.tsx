// Dependencies
import { FunctionComponent, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Components
import { RouteValidator } from './route-validator';

// Pages
const Home = lazy(() => import('../pages/home'));
const CategoryPage = lazy(() => import('../pages/category'));
const ProductPage = lazy(() => import('../pages/product'));
const ServicePage = lazy(() => import('../pages/service'));

export const ApplicationRoutes: FunctionComponent = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<RouteValidator component={Home} />} />

                <Route
                    path="/:categorySlug"
                    element={<RouteValidator component={CategoryPage} />}
                />

                <Route
                    path="/:categorySlug/:productSlug"
                    element={<RouteValidator component={ProductPage} />}
                />

                <Route
                    path="/perfuracao-em-concreto"
                    element={<RouteValidator component={ServicePage} />}
                />

                <Route path="*" element={<Navigate to={{ pathname: '/' }} />} />
            </Routes>
        </BrowserRouter>
    );
};
