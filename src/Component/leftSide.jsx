import React from 'react'
import './leftSide.css'
import instagramLogo from '../assets/Instagramlogo.png'
import { TiHome } from "react-icons/ti";
import { FaSearch } from "react-icons/fa";
import { MdOutlineExplore } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa6";
import { CgAddR } from "react-icons/cg";
import PersonIcon from '@mui/icons-material/Person';
import MapsUgcSharpIcon from '@mui/icons-material/MapsUgcSharp';
import { FaSquareInstagram } from "react-icons/fa6";
import { FaThreads } from "react-icons/fa6";
import { IoMdMenu } from "react-icons/io";


function LeftSide() {
    return (
        <div className='leftSidePart'>

            <div className="logoPart">
                <img className='logoImg' src={instagramLogo} alt="insta-Logo" />
            </div>

            <div className="navLinkPart">
                <div className="navLink">
                    <TiHome className='navIcon' />
                    <div className="navName">Home</div>
                </div>

                <div className="navLink">
                    <FaSearch className='navIcon' />
                    <div className="navName">Search</div>
                </div>

                <div className="navLink">
                    <MdOutlineExplore className='navIcon' />
                    <div className="navName">Explore</div>
                </div>

                <div className="navLink">
                    < FaSquareInstagram className='navIcon' />
                    <div className="navName">Reels</div>
                </div>

                <div className="navLink">
                    <MapsUgcSharpIcon className='navIcon' />
                    <div className="navName">Messages</div>
                </div>

                <div className="navLink">
                    <FaRegHeart className='navIcon' />
                    <div className="navName">Notification</div>
                </div>

                <div className="navLink">
                    <CgAddR className='navIcon' />
                    <div className="navName">Create</div>
                </div>

                <div className="navLink">
                    <PersonIcon className='navIcon' />
                    <div className="navName">Profile</div>
                </div>


                <div className="bellowPart">

                    <div className="navLink">
                        <FaThreads className='navIcon' />
                        <div className="navName">Thread</div>
                    </div>

                    <div className="navLink">
                        <IoMdMenu className='navIcon' />
                        <div className="navName">More</div>
                    </div>

                </div>


            </div>

        </div>
    )
}

export default LeftSide;
