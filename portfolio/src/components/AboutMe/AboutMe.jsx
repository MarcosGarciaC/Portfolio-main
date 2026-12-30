import React from 'react'
import './AboutMe.css'
import ProfilePhoto from '../../assets/MyPhoto.jpg'
import reactImg from '../../assets/CoursesImg/react.png'
import introductionImg from '../../assets/CoursesImg/introduction.png'

const academicDataArray = [
  {
    title: "Developing Front-End Apps with React",
    date: "Jan 22, 2026",
    by: "IBM",
    previewImg: reactImg,
    link: 'https://coursera.org/verify/N7O3I9B0NDYZ',
  },
  {
    title: 'Introduction to HTML, CSS, & JavaScript',
    date: 'Dec 24, 2025',
    by: 'IBM',
    previewImg: introductionImg,
    link: 'https://coursera.org/verify/H7RGJJ16QB9Q',
  },
];



const AboutMe = () => {
  return (
    <div className='aboutme-box'>
      <div className="left-section">
        <h1 className='my-location'><span className='city'><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="white" class="bi bi-geo-alt-fill" viewBox="0 0 16 16">
          <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
        </svg> Managua</span> <span className='country-span'>Nicaragua</span></h1>
        <div className="photo-box">
          <img src={ProfilePhoto} alt="Marcos Garcia Profile Photo" className="profile-photo" />
        </div>
        <div className="description-left__section">
          <p className='aboutme-description'>Passionate about building clean, modern and user-friendly web interfaces.</p>
        </div>
      </div>
      <div className="right-section">
        <div className="hero">
          <h1 className="hero-text">Prepared for making the difference for an eye</h1>
        </div>
        <div className='academic-record'>
          <p className='skills-title __padding'>Where I found the key</p>
          <h1 className='sub-title __Stitle'>My academic record</h1>
          <div className="academic-cards">

            {academicDataArray.map((item, index) => {
              return (
                <div className="record-card" key={index}>
                  <div className="photo-side">
                    <img src={item.previewImg} alt="" className="record-img" onClick={() => window.open(item.link, '_blank', 'noopener,noreferrer')} />
                  </div>
                  <div className="card-info">
                    <p>{item.title}</p>
                    <p>{item.by}</p>
                    <span>{item.date}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutMe
