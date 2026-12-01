'use client';

import React from 'react';
import BlogFilter from './BlogFilter';

export default function BlogFilterContainer({ pageData = null }) {
  return (
    <section className="our-blog pb90" style={{ paddingTop: '100px' }}>
      <div className="container">
        {(pageData?.hero_title || pageData?.hero_subtitle) && (
          <div className="row mb30">
            <div className="col-lg-12">
              {pageData?.hero_badge && (
                <span
                  className="badge px-3 py-2 fw600 mb-2"
                  style={{ backgroundColor: '#fff0ed', color: '#eb6753', borderRadius: '30px', fontSize: '12px' }}
                >
                  {pageData.hero_badge}
                </span>
              )}
              {pageData?.hero_title && (
                <h1 className="title fz30 fw700 mb-2" style={{ color: '#181a20' }}>
                  {pageData.hero_title}
                </h1>
              )}
              {pageData?.hero_subtitle && (
                <p className="text text-muted fz15 mb-0">{pageData.hero_subtitle}</p>
              )}
            </div>
          </div>
        )}
        <div className="row" data-aos="fade-up" data-aos-delay="200">
          <div className="col-xl-12 navpill-style1">
            <BlogFilter />
          </div>
        </div>
      </div>
    </section>
  );
}
