import React from "react";

const PageTitle = ({ title, icon }) => {
    return (
        <div className="row mb-3">
            <div className="col-md-12">
                <h3 className="font-weight-bold">
                    <i className={ `bi ${icon}` }></i> { title }
                </h3>
            </div>
        </div>
    );
};

export default PageTitle;
