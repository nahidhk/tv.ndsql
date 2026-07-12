import React from "react";
import webLogo from "../asset/web_logo/orange.png";
import { IoIosAddCircleOutline } from "react-icons/io";
import { useNavigate } from "react-router-dom";

export default function Nav() {
    const navigate = useNavigate();
    return (
        <>
            <div className="nav flex medel around">
                <div>
                    <img onClick={() => navigate('/')} className="web-logo pointer" src={webLogo} alt="Web Logo" srcset="" />
                </div>
                <div>
                    <IoIosAddCircleOutline onClick={() => navigate('/add')} className="add-icon pointer" />
                </div>
            </div>
        </>
    )
}