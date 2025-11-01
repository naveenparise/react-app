import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import  {UserLogin}  from './video-tutorials/user-login';
import  {UserRegister}  from './video-tutorials/user-register';
import  {UserDashboard}  from './video-tutorials/user-dashboard';
import {VideoTutorialHome} from './video-tutorials/video-tutorial-home'
import { DeleteVideo } from './video-tutorials/delete-video';
import { AdminDashboard } from "./video-tutorials/admin-dashboard-.jsx";

import { AddVideo } from './video-tutorials/add-video';
import { AdminLogin } from './video-tutorials/admin-login';
import { EditVideo } from './video-tutorials/edit-video';
import '../src/app.css'

export function  App() {
    return (
        <div className="container-fluid bg-image">
            <BrowserRouter>
                <header className="text-white text-center">
                    <div className="fs-1 fw-bold"> Video Tutorials </div>
                    <div className="fs-1 fw-bold">
                        <Link className="btn btn-light" to="/">
                            <span className="bi bi-house-door"></span>
                        </Link>
                        Video Tutorials
                    </div>
                    <div> [React, Java, AWS] </div>
                </header>

                <section className="mt-4">
                    <Routes>
                        <Route path="/" element={<VideoTutorialHome />} />
                        <Route path="admin-login" element={<AdminLogin />} />
                        <Route path="admin-dashboard" element={<AdminDashboard />} />
                        <Route path="add-video" element={<AddVideo />} />
                        <Route path="edit-video/:id" element={<EditVideo />} />
                        <Route path="delete-video/:id" element={<DeleteVideo />} />
                        <Route path="user-login" element={<UserLogin />} />
                        <Route path="user-register" element={<UserRegister />} />
                        <Route path="user-dashboard" element={<UserDashboard />} />
                    </Routes>
                </section>
            </BrowserRouter>
        </div>
    );
}
