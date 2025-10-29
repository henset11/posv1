import { Link } from "@inertiajs/react";
import React from "react";

const Breadcrumb = ({ page, children }) => {
    return (
        <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
                <li className="breadcrumb-item">
                    <Link href="/admin/dashboard">Dashboard</Link>
                </li>
                {children}
                <li className="breadcrumb-item active" aria-current="page">
                    {page}
                </li>
            </ol>
        </nav>
    );
};

export default Breadcrumb;
