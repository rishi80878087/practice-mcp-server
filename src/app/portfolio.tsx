import React from 'react';

export default function Portfolio() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif', background: '#f9f9f9', minHeight: '100vh' }}>
      <section style={{ maxWidth: 600, margin: '0 auto', background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: '2rem' }}>
        <h1 style={{ color: '#333', fontSize: '2.5rem', marginBottom: '1rem' }}>John Doe</h1>
        <h2 style={{ color: '#666', fontSize: '1.5rem', marginBottom: '2rem' }}>Frontend Developer</h2>
        <p style={{ color: '#444', fontSize: '1.1rem', marginBottom: '2rem' }}>
          Passionate about building beautiful and performant web applications. Experienced in React, Next.js, and modern web technologies.
        </p>
        <h3 style={{ color: '#333', fontSize: '1.2rem', marginBottom: '1rem' }}>Projects</h3>
        <ul style={{ color: '#444', fontSize: '1rem', marginBottom: '2rem' }}>
          <li>Personal Blog</li>
          <li>Weather App</li>
          <li>Portfolio Website</li>
        </ul>
        <h3 style={{ color: '#333', fontSize: '1.2rem', marginBottom: '1rem' }}>Contact</h3>
        <p style={{ color: '#444', fontSize: '1rem' }}>Email: johndoe@example.com</p>
      </section>
    </main>
  );
}
