"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { FORMS_CONFIG } from '../../lib/formConfig';

export default function FormPage({ params }: { params: { category: string } }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const config = FORMS_CONFIG[params.category];

  if (!config) {
    return (
      <div className="page-wrapper" style={{ padding: '5rem', textAlign: 'center' }}>
        <h2>Form Not Found</h2>
        <Link href="/" style={{ color: 'var(--sbc-green)' }}>Return Home</Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate DB save
    setTimeout(() => {
      alert("Form data has been collected successfully! (Database hookup pending)");
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="page-wrapper">
      <main className="main-content" style={{ maxWidth: '900px', margin: '0 auto', paddingTop: '4rem' }}>
        <Link href="/" style={{ color: 'var(--sbc-green)', textDecoration: 'none', marginBottom: '2rem', display: 'inline-block', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
          &larr; Back to Dashboard
        </Link>
        
        <header style={{ marginBottom: '3rem', borderBottom: '2px solid var(--sbc-green)', paddingBottom: '2rem' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem', color: 'var(--sbc-green)', fontFamily: "'Cinzel', serif" }}>{config.title}</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', fontWeight: 600 }}>{config.subtitle}</p>
        </header>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {config.fields.map((field, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <label style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 800 }}>
                {field.label} {field.required && <span style={{ color: '#dc2626' }}>*</span>}
              </label>
              
              {field.type === 'textarea' && (
                <textarea 
                  required={field.required}
                  rows={4}
                  style={{
                    padding: '1rem',
                    background: 'var(--sbc-white)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    borderRadius: '8px',
                    fontFamily: 'inherit',
                    resize: 'vertical',
                    outlineColor: 'var(--sbc-green)',
                    fontSize: '1rem'
                  }}
                />
              )}
              
              {field.type === 'select' && field.options && (
                <select
                  required={field.required}
                  style={{
                    padding: '1rem',
                    background: 'var(--sbc-white)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    borderRadius: '8px',
                    fontFamily: 'inherit',
                    outlineColor: 'var(--sbc-green)',
                    fontSize: '1rem',
                    cursor: 'pointer'
                  }}
                >
                  <option value="">Select an option...</option>
                  {field.options.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              )}

              {field.type === 'file' && (
                <input 
                  type="file"
                  accept={field.accept}
                  required={field.required}
                  style={{
                    padding: '1rem',
                    background: 'var(--bg-surface)',
                    border: '1px dashed var(--sbc-green)',
                    color: 'var(--text-primary)',
                    borderRadius: '8px',
                    fontFamily: 'inherit',
                    cursor: 'pointer'
                  }}
                />
              )}

              {(field.type === 'text' || field.type === 'tel' || field.type === 'number') && (
                <input 
                  type={field.type}
                  required={field.required}
                  style={{
                    padding: '1rem',
                    background: 'var(--sbc-white)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    borderRadius: '8px',
                    fontFamily: 'inherit',
                    outlineColor: 'var(--sbc-green)',
                    fontSize: '1rem'
                  }}
                />
              )}
            </div>
          ))}

          <button 
            type="submit" 
            disabled={isSubmitting}
            style={{
              marginTop: '2rem',
              padding: '1.5rem',
              background: 'var(--sbc-green)',
              color: 'var(--sbc-white)',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1.1rem',
              fontWeight: '800',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s',
              boxShadow: '0 4px 6px rgba(23, 90, 46, 0.2)'
            }}
          >
            {isSubmitting ? 'Uploading Records...' : 'Submit Records'}
          </button>
        </form>
      </main>
    </div>
  );
}
