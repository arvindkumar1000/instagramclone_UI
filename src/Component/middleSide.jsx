import React from 'react'
import './middle.css'
import Story from '../story.json'
import Post from './Post/post.jsx'

function MiddleSide() {
    const storys = Story.stroy;

    return (
        <div className='middleHomeSide'>

            {/* story Section */}
            <div className="stroyBlock">

                {
                    storys?.map((item) => {
                        return (
                            <div className="storyParticular">

                                <div className="imageDiv">
                                    <img className='statusImg' src={item.img} alt="" />
                                </div>
                                <div className="profileName">{item.name}</div>

                            </div>
                        );
                    })
                }

            </div>


            {/* Post Section */}

            <div className="postSection">
                <Post />
            </div>


        </div>
    )
}

export default MiddleSide
