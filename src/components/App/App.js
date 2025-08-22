import React from 'react'
import Header from '../Header/Header'
import Faq from '../FAQ/Faq'
import CommentBlock from '../CommentBlock/CommentBlock'
import AllComents from '../AllComents/AllComents'

export default function App() {
    return (
        <div className='app'>

            <Header />

            <CommentBlock />
            <Faq />
            <AllComents />


        </div>
    )
}
