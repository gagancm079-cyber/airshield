import { useState, useEffect } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body, #root { background: #050508; min-height: 100vh; }

  .as-root {
    min-height: 100vh;
    background: #050508;
    color: #e8eaf0;
    font-family: 'DM Sans', sans-serif;
    overflow-x: hidden;
  }

  /* NAV */
  .as-nav {
    position: fixed; top: 0; left: 0; width: 100%; z-index: 100;
    background: rgba(5,5,8,0.85);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(59,130,246,0.12);
    padding: 0 40px;
    height: 68px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .as-logo {
    font-family: 'Rajdhani', sans-serif;
    font-size: 26px; font-weight: 700;
    letter-spacing: 0.18em; text-transform: uppercase;
    color: #e8eaf0; background: none; border: none; cursor: pointer;
  }
  .as-logo span { color: #3b82f6; }
  .as-nav-links { display: flex; align-items: center; gap: 6px; }
  .as-nav-btn {
    background: none; border: none; cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px; font-weight: 500;
    color: #94a3b8;
    padding: 8px 16px; border-radius: 10px;
    letter-spacing: 0.05em;
    transition: color 0.2s, background 0.2s;
  }
  .as-nav-btn:hover { color: #e8eaf0; background: rgba(255,255,255,0.05); }
  .as-nav-btn.active { color: #60a5fa; }
  .as-cart-btn {
    background: rgba(59,130,246,0.1);
    border: 1px solid rgba(59,130,246,0.3);
    color: #60a5fa;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px; font-weight: 500;
    padding: 8px 20px; border-radius: 12px; cursor: pointer;
    letter-spacing: 0.05em;
    transition: background 0.2s, border-color 0.2s;
  }
  .as-cart-btn:hover { background: rgba(59,130,246,0.2); border-color: rgba(59,130,246,0.5); }
  .active-cart { background: rgba(59,130,246,0.25) !important; border-color: rgba(59,130,246,0.6) !important; color: #93c5fd !important; }

  /* CART PAGE */
  .as-cart-page {
    min-height: 100vh; padding: 80px;
    background: #050508;
  }
  .as-cart-page-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: clamp(42px, 5vw, 72px);
    font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.08em; color: #f0f4ff;
    margin-bottom: 48px;
  }
  .as-cart-page-title span { color: #3b82f6; }
  .as-cart-grid {
    display: grid; grid-template-columns: 1fr 480px; gap: 40px;
    align-items: start;
  }
  .as-cart-left { display: flex; flex-direction: column; gap: 24px; }
  .as-cart-item {
    background: rgba(255,255,255,0.025);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 24px; padding: 28px 32px;
    display: grid; grid-template-columns: 140px 1fr; gap: 28px;
    align-items: center;
  }
  .as-cart-item-img {
    width: 100%;
    filter: drop-shadow(0 0 24px rgba(37,99,235,0.35));
  }
  .as-cart-item-name {
    font-family: 'Rajdhani', sans-serif;
    font-size: 28px; font-weight: 700; text-transform: uppercase;
    color: #f0f4ff; margin-bottom: 4px;
  }
  .as-cart-item-name span { color: #3b82f6; }
  .as-cart-item-price { font-size: 15px; color: #6b7a8d; margin-bottom: 18px; }

  /* TERMS */
  .as-terms-card {
    background: rgba(239,68,68,0.04);
    border: 1px solid rgba(239,68,68,0.18);
    border-radius: 20px; padding: 24px 28px;
  }
  .as-terms-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: 16px; font-weight: 600; text-transform: uppercase;
    letter-spacing: 0.12em; color: #f87171; margin-bottom: 14px;
    display: flex; align-items: center; gap: 8px;
  }
  .as-terms-list { list-style: none; display: flex; flex-direction: column; gap: 10px; }
  .as-terms-item {
    display: flex; align-items: flex-start; gap: 10px;
    font-size: 14px; color: #9ca3af; line-height: 1.5;
  }
  .as-terms-item::before {
    content: '!'; flex-shrink: 0;
    width: 18px; height: 18px; border-radius: 50%;
    background: rgba(239,68,68,0.15); color: #f87171;
    font-size: 11px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    margin-top: 1px;
  }

  /* CHECKOUT FORM */
  .as-checkout-card {
    background: rgba(255,255,255,0.025);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 24px; padding: 32px;
    position: sticky; top: 88px;
  }
  .as-checkout-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: 22px; font-weight: 600; text-transform: uppercase;
    letter-spacing: 0.08em; color: #f0f4ff; margin-bottom: 8px;
  }
  .as-checkout-subtitle {
    font-size: 13px; color: #6b7a8d; margin-bottom: 24px; font-weight: 300;
  }
  .as-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .as-field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
  .as-field-label {
    font-size: 12px; font-weight: 500; color: #7a8799;
    letter-spacing: 0.08em; text-transform: uppercase;
  }
  .as-field-input {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 10px; padding: 12px 14px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px; color: #e8eaf0;
    outline: none; transition: border-color 0.2s, background 0.2s;
    width: 100%;
  }
  .as-field-input::placeholder { color: #3d4655; }
  .as-field-input:focus { border-color: rgba(59,130,246,0.5); background: rgba(59,130,246,0.04); }
  .as-field-input.error { border-color: rgba(239,68,68,0.5); background: rgba(239,68,68,0.04); }
  .as-field-input option { background: #0d0f14; color: #e8eaf0; }
  .as-field-input:disabled { opacity: 0.45; cursor: not-allowed; }

  /* PAYMENT */
  .as-pay-options { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 6px; }
  .as-pay-opt {
    display: flex; align-items: center; gap: 10px;
    padding: 14px 16px; border-radius: 12px; cursor: pointer;
    background: rgba(255,255,255,0.025);
    border: 1px solid rgba(255,255,255,0.08);
    color: #94a3b8; font-family: 'DM Sans', sans-serif;
    font-size: 14px; font-weight: 500;
    transition: border-color 0.2s, background 0.2s, color 0.2s;
    text-align: left;
  }
  .as-pay-opt:hover { border-color: rgba(59,130,246,0.3); color: #e8eaf0; }
  .as-pay-opt.selected { border-color: rgba(59,130,246,0.6); background: rgba(59,130,246,0.08); color: #60a5fa; }
  .as-pay-icon { font-size: 20px; flex-shrink: 0; }
  .as-pay-details {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 16px; padding: 20px;
    margin-top: 4px; margin-bottom: 4px;
  }
  .as-upi-box { display: flex; gap: 20px; align-items: flex-start; }
  .as-upi-qr {
    width: 100px; height: 100px; flex-shrink: 0;
    background: #fff; border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    flex-direction: column;
  }
  .as-qr-placeholder { text-align: center; }
  .as-upi-id {
    font-family: 'Rajdhani', sans-serif;
    font-size: 18px; font-weight: 600;
    color: #60a5fa; letter-spacing: 0.04em;
  }
  .as-field-err { font-size: 12px; color: #f87171; }
  .as-total-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 16px 0; border-top: 1px solid rgba(255,255,255,0.06);
    border-bottom: 1px solid rgba(255,255,255,0.06);
    margin: 16px 0 20px;
  }
  .as-total-label { font-size: 15px; color: #7a8799; }
  .as-total-val {
    font-family: 'Rajdhani', sans-serif;
    font-size: 28px; font-weight: 700; color: #60a5fa;
  }
  .as-place-btn {
    width: 100%; padding: 17px; border-radius: 14px;
    background: #2563eb; color: #fff; border: none; cursor: pointer;
    font-family: 'Rajdhani', sans-serif;
    font-size: 18px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
    transition: background 0.2s, transform 0.2s;
    box-shadow: 0 0 40px rgba(37,99,235,0.2);
    margin-bottom: 10px;
  }
  .as-place-btn:hover { background: #1d4ed8; transform: translateY(-1px); }
  .as-continue-btn {
    width: 100%; padding: 13px; border-radius: 12px;
    background: transparent; color: #7a8799;
    border: 1px solid rgba(255,255,255,0.08); cursor: pointer;
    font-family: 'Rajdhani', sans-serif;
    font-size: 14px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase;
    transition: color 0.2s, border-color 0.2s;
  }
  .as-continue-btn:hover { color: #e8eaf0; border-color: rgba(255,255,255,0.2); }

  /* SUCCESS */
  .as-success {
    text-align: center; padding: 60px 20px;
    display: flex; flex-direction: column; align-items: center; gap: 20px;
  }
  .as-success-icon {
    width: 80px; height: 80px; border-radius: 50%;
    background: rgba(34,197,94,0.1); border: 2px solid rgba(34,197,94,0.3);
    display: flex; align-items: center; justify-content: center;
    font-size: 36px;
  }
  .as-success-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: 42px; font-weight: 700; text-transform: uppercase;
    color: #4ade80; letter-spacing: 0.06em;
  }
  .as-success-desc { font-size: 16px; color: #7a8799; max-width: 420px; line-height: 1.7; font-weight: 300; }
  .as-success-details {
    background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.07);
    border-radius: 20px; padding: 24px 32px; text-align: left; width: 100%; max-width: 480px;
  }
  .as-success-row { display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; border-bottom: 1px solid rgba(255,255,255,0.04); }
  .as-success-row:last-child { border-bottom: none; }
  .as-success-key { color: #6b7a8d; }
  .as-success-val { color: #e8eaf0; font-weight: 500; text-align: right; max-width: 240px; word-break: break-word; }

  @media (max-width: 1000px) {
    .as-cart-page { padding: 60px 32px; }
    .as-cart-grid { grid-template-columns: 1fr; }
    .as-checkout-card { position: static; }
    .as-cart-item { grid-template-columns: 110px 1fr; }
  }
  @media (max-width: 580px) {
    .as-form-row { grid-template-columns: 1fr; }
    .as-cart-item { grid-template-columns: 80px 1fr; gap: 16px; padding: 20px; }
  }

  /* PAGE WRAPPER */
  .as-page { padding-top: 68px; }

  /* HERO */
  .as-hero {
    min-height: 100vh;
    display: grid; grid-template-columns: 1fr 1fr;
    align-items: center; gap: 60px;
    padding: 80px 80px 60px;
    position: relative; overflow: hidden;
  }
  .as-hero::before {
    content: '';
    position: absolute; top: -200px; right: -150px;
    width: 700px; height: 700px;
    background: radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%);
    pointer-events: none;
  }
  .as-hero::after {
    content: '';
    position: absolute; bottom: -100px; left: -100px;
    width: 400px; height: 400px;
    background: radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%);
    pointer-events: none;
  }
  .as-eyebrow {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 500;
    letter-spacing: 0.35em; text-transform: uppercase;
    color: #3b82f6; margin-bottom: 20px;
    display: flex; align-items: center; gap: 10px;
  }
  .as-eyebrow::before {
    content: ''; display: block;
    width: 28px; height: 1px; background: #3b82f6;
  }
  .as-hero-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: clamp(72px, 9vw, 130px);
    font-weight: 700; line-height: 0.9;
    letter-spacing: -0.01em; text-transform: uppercase;
    color: #f0f4ff; margin-bottom: 28px;
  }
  .as-hero-title span { color: #3b82f6; }
  .as-hero-desc {
    font-size: 18px; line-height: 1.7; color: #8b95a8;
    max-width: 480px; margin-bottom: 48px; font-weight: 300;
  }
  .as-feature-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
    margin-bottom: 48px;
  }
  .as-feature-card {
    background: rgba(255,255,255,0.025);
    border: 1px solid rgba(59,130,246,0.12);
    border-radius: 16px; padding: 20px 22px;
    transition: border-color 0.3s, background 0.3s;
  }
  .as-feature-card:hover {
    border-color: rgba(59,130,246,0.4);
    background: rgba(59,130,246,0.04);
  }
  .as-feature-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: #3b82f6; margin-bottom: 10px;
  }
  .as-feature-text {
    font-size: 14px; color: #c0c8d8; line-height: 1.5; font-weight: 400;
  }
  .as-cta-row { display: flex; gap: 16px; flex-wrap: wrap; }
  .as-btn-primary {
    background: #2563eb; color: #fff;
    border: none; cursor: pointer;
    font-family: 'Rajdhani', sans-serif;
    font-size: 17px; font-weight: 600;
    letter-spacing: 0.12em; text-transform: uppercase;
    padding: 18px 44px; border-radius: 14px;
    transition: background 0.2s, transform 0.2s;
    box-shadow: 0 0 40px rgba(37,99,235,0.25);
  }
  .as-btn-primary:hover { background: #1d4ed8; transform: translateY(-2px); }
  .as-btn-outline {
    background: transparent; color: #94a3b8;
    border: 1px solid rgba(255,255,255,0.15); cursor: pointer;
    font-family: 'Rajdhani', sans-serif;
    font-size: 17px; font-weight: 600;
    letter-spacing: 0.12em; text-transform: uppercase;
    padding: 18px 44px; border-radius: 14px;
    transition: border-color 0.2s, color 0.2s, background 0.2s;
  }
  .as-btn-outline:hover { border-color: #3b82f6; color: #60a5fa; background: rgba(59,130,246,0.05); }
  .as-hero-img-wrap {
    display: flex; justify-content: center; align-items: center;
    position: relative;
  }
  .as-hero-img-wrap::before {
    content: '';
    position: absolute; inset: -40px;
    background: radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 65%);
    border-radius: 50%;
  }
  .as-hero-img {
    width: 100%; max-width: 520px;
    position: relative; z-index: 1;
    filter: drop-shadow(0 0 80px rgba(37,99,235,0.5));
    animation: float 6s ease-in-out infinite;
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-18px); }
  }

  /* FEATURES PAGE */
  .as-section {
    min-height: 100vh; padding: 80px;
    background: #050508;
  }
  .as-section-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: clamp(42px, 5vw, 72px);
    font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.06em; color: #f0f4ff;
    text-align: center; margin-bottom: 16px;
  }
  .as-section-sub {
    text-align: center; color: #6b7a8d; font-size: 17px;
    margin-bottom: 64px; font-weight: 300;
  }
  .as-banner-img {
    width: 100%; max-width: 900px; margin: 0 auto 64px;
    display: block; border-radius: 28px;
    border: 1px solid rgba(255,255,255,0.06);
    box-shadow: 0 40px 80px rgba(0,0,0,0.5);
  }
  .as-feature-grid-4 {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;
    max-width: 1200px; margin: 0 auto;
  }
  .as-feat-card {
    background: rgba(255,255,255,0.025);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 24px; padding: 36px 28px;
    transition: border-color 0.3s, transform 0.3s, background 0.3s;
  }
  .as-feat-card:hover {
    border-color: rgba(59,130,246,0.4);
    transform: translateY(-8px);
    background: rgba(59,130,246,0.04);
  }
  .as-feat-num {
    font-family: 'Rajdhani', sans-serif;
    font-size: 48px; font-weight: 700; color: rgba(59,130,246,0.2);
    margin-bottom: 16px; line-height: 1;
  }
  .as-feat-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: 22px; font-weight: 600; text-transform: uppercase;
    letter-spacing: 0.06em; color: #60a5fa;
    margin-bottom: 14px;
  }
  .as-feat-desc { font-size: 15px; color: #7a8799; line-height: 1.7; font-weight: 300; }

  /* ABOUT PAGE */
  .as-about {
    min-height: 100vh; padding: 80px;
    display: grid; grid-template-columns: 1fr 1fr;
    align-items: center; gap: 80px;
  }
  .as-about-img {
    width: 100%; border-radius: 28px;
    border: 1px solid rgba(255,255,255,0.06);
    box-shadow: 0 40px 80px rgba(0,0,0,0.5), 0 0 100px rgba(37,99,235,0.1);
  }
  .as-about-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: clamp(42px, 5vw, 72px);
    font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.04em; color: #f0f4ff;
    line-height: 0.95; margin-bottom: 28px;
  }
  .as-about-title span { color: #3b82f6; display: block; }
  .as-about-desc { font-size: 17px; color: #7a8799; line-height: 1.8; font-weight: 300; margin-bottom: 40px; }
  .as-list { list-style: none; display: flex; flex-direction: column; gap: 16px; }
  .as-list-item { display: flex; align-items: center; gap: 14px; font-size: 16px; color: #c0c8d8; }
  .as-list-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: #3b82f6; flex-shrink: 0;
    box-shadow: 0 0 8px rgba(59,130,246,0.5);
  }

  /* BUY PAGE */
  .as-buy {
    min-height: 100vh; padding: 80px 60px;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    background: linear-gradient(135deg, rgba(30,58,138,0.08) 0%, #050508 50%);
  }
  .as-buy-img {
    width: 260px; margin-bottom: 40px;
    filter: drop-shadow(0 0 60px rgba(37,99,235,0.5));
    animation: float 6s ease-in-out infinite;
  }
  .as-buy-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: clamp(48px, 6vw, 80px);
    font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.04em; color: #f0f4ff;
    text-align: center; margin-bottom: 16px;
  }
  .as-buy-title span { color: #3b82f6; }
  .as-buy-desc { font-size: 17px; color: #7a8799; text-align: center; max-width: 520px; margin-bottom: 40px; font-weight: 300; }
  .as-buy-actions { display: flex; gap: 16px; margin-bottom: 56px; flex-wrap: wrap; justify-content: center; }
  .as-buy-card {
    background: rgba(255,255,255,0.025);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 28px; padding: 48px;
    max-width: 680px; width: 100%;
    text-align: center;
  }
  .as-buy-card-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: 36px; font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.08em; color: #f0f4ff; margin-bottom: 16px;
  }
  .as-buy-card-desc { font-size: 16px; color: #7a8799; margin-bottom: 32px; font-weight: 300; }
  .as-free-badge {
    display: inline-block; margin-bottom: 36px;
    padding: 12px 28px; border-radius: 12px;
    border: 1px solid rgba(34,197,94,0.3);
    background: rgba(34,197,94,0.08);
    color: #4ade80; font-size: 15px;
    font-family: 'Rajdhani', sans-serif;
    font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;
    animation: pulse 2.5s ease-in-out infinite;
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; box-shadow: 0 0 0 rgba(74,222,128,0.2); }
    50% { opacity: 0.85; box-shadow: 0 0 20px rgba(74,222,128,0.15); }
  }
  .as-contact {
    margin-top: 32px; font-size: 15px; color: #6b7a8d; line-height: 2;
  }
  .as-contact a { color: #60a5fa; text-decoration: none; }
  .as-contact a:hover { color: #93c5fd; }

  /* CART MODAL */
  .as-overlay {
    position: fixed; inset: 0; z-index: 200;
    background: rgba(0,0,0,0.82);
    backdrop-filter: blur(12px);
    display: flex; align-items: center; justify-content: center; padding: 24px;
  }
  .as-modal {
    background: #0d0f14;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 32px; padding: 48px;
    max-width: 820px; width: 100%;
    position: relative; max-height: 90vh; overflow-y: auto;
  }
  .as-modal-close {
    position: absolute; top: 20px; right: 24px;
    background: none; border: none; cursor: pointer;
    font-size: 28px; color: #6b7a8d;
    transition: color 0.2s; line-height: 1;
  }
  .as-modal-close:hover { color: #e8eaf0; }
  .as-modal-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: 48px; font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.1em; color: #f0f4ff;
    text-align: center; margin-bottom: 40px;
  }
  .as-modal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
  .as-modal-img {
    width: 100%;
    filter: drop-shadow(0 0 50px rgba(37,99,235,0.45));
  }
  .as-modal-product-name {
    font-family: 'Rajdhani', sans-serif;
    font-size: 40px; font-weight: 700; text-transform: uppercase;
    color: #f0f4ff; margin-bottom: 12px;
  }
  .as-modal-product-name span { color: #3b82f6; }
  .as-modal-desc { font-size: 15px; color: #7a8799; margin-bottom: 28px; font-weight: 300; line-height: 1.7; }
  .as-price-box {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 20px; padding: 24px 28px; margin-bottom: 20px;
  }
  .as-price-row { display: flex; justify-content: space-between; align-items: center; }
  .as-price-row + .as-price-row { margin-top: 16px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.06); }
  .as-price-label { font-size: 16px; color: #7a8799; }
  .as-price-val { font-size: 17px; color: #e8eaf0; font-weight: 500; }
  .as-price-total { font-family: 'Rajdhani', sans-serif; font-size: 28px; font-weight: 700; color: #60a5fa; }
  .as-qty-ctrl { display: flex; align-items: center; gap: 0; }
  .as-qty-btn {
    background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
    color: #e8eaf0; cursor: pointer; font-size: 20px; font-weight: 400;
    width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
    transition: background 0.2s, color 0.2s; line-height: 1;
  }
  .as-qty-btn:first-child { border-radius: 10px 0 0 10px; }
  .as-qty-btn:last-child  { border-radius: 0 10px 10px 0; }
  .as-qty-btn:hover { background: rgba(59,130,246,0.2); color: #60a5fa; border-color: rgba(59,130,246,0.4); }
  .as-qty-btn:disabled { opacity: 0.3; cursor: not-allowed; }
  .as-qty-num {
    min-width: 44px; text-align: center;
    font-size: 17px; font-weight: 500; color: #e8eaf0;
    background: rgba(255,255,255,0.04);
    border-top: 1px solid rgba(255,255,255,0.1);
    border-bottom: 1px solid rgba(255,255,255,0.1);
    height: 36px; display: flex; align-items: center; justify-content: center;
  }
  .as-remove-btn {
    width: 100%; padding: 13px; margin-bottom: 14px;
    background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.25);
    color: #f87171; border-radius: 12px; cursor: pointer;
    font-family: 'Rajdhani', sans-serif;
    font-size: 15px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
    transition: background 0.2s, border-color 0.2s;
  }
  .as-remove-btn:hover { background: rgba(239,68,68,0.16); border-color: rgba(239,68,68,0.5); }
  .as-empty-cart {
    text-align: center; padding: 40px 0;
    font-size: 17px; color: #6b7a8d; font-weight: 300;
  }
  .as-empty-cart span { display: block; font-size: 48px; margin-bottom: 16px; }
  .as-ig-btn {
    display: flex; align-items: center; justify-content: center;
    width: 100%; padding: 18px;
    background: #2563eb; color: #fff; border-radius: 16px;
    text-decoration: none; font-family: 'Rajdhani', sans-serif;
    font-size: 18px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
    transition: background 0.2s;
    box-shadow: 0 0 40px rgba(37,99,235,0.25);
  }
  .as-ig-btn:hover { background: #1d4ed8; }

  /* TOAST */
  .as-toast {
    position: fixed; top: 84px; right: 28px; z-index: 300;
    background: #16a34a; color: #fff;
    padding: 14px 28px; border-radius: 14px;
    font-family: 'Rajdhani', sans-serif;
    font-size: 16px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;
    box-shadow: 0 8px 32px rgba(22,163,74,0.4);
    animation: slideIn 0.3s ease;
  }
  @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }

  /* RESPONSIVE */
  @media (max-width: 900px) {
    .as-hero { grid-template-columns: 1fr; padding: 60px 32px; text-align: center; }
    .as-hero::before, .as-hero::after { display: none; }
    .as-eyebrow { justify-content: center; }
    .as-hero-desc { max-width: 100%; }
    .as-cta-row { justify-content: center; }
    .as-hero-img { max-width: 340px; }
    .as-feature-grid-4 { grid-template-columns: 1fr 1fr; }
    .as-section { padding: 60px 32px; }
    .as-about { grid-template-columns: 1fr; padding: 60px 32px; }
    .as-buy { padding: 60px 32px; }
    .as-modal-grid { grid-template-columns: 1fr; }
    .as-nav { padding: 0 20px; }
    .as-nav-btn { font-size: 13px; padding: 6px 10px; }
    .as-cart-btn { font-size: 13px; padding: 6px 14px; }
  }
  @media (max-width: 580px) {
    .as-feature-grid { grid-template-columns: 1fr; }
    .as-feature-grid-4 { grid-template-columns: 1fr; }
    .as-modal { padding: 32px 24px; }
  }
`;

export default function AirShield() {
  const [page, setPage] = useState("home");
  const [cartCount, setCartCount] = useState(0);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (window.emailjs) {
        window.emailjs.init("wxVNcWyEwyu5yNmau");
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const addToCart = () => {
    setCartCount((n) => n + 1);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 1800);
  };

  const removeOne = () => setCartCount((n) => Math.max(0, n - 1));
  const removeAll = () => setCartCount(0);

  const navTo = (p) => { setPage(p); window.scrollTo({ top: 0 }); };

  return (
    <div className="as-root">
      <style>{css}</style>

      {/* NAV */}
      <nav className="as-nav">
        <button className="as-logo" onClick={() => navTo("home")}>
          Air <span>Shield</span>
        </button>
        <div className="as-nav-links">
          {["home","features","about","buy"].map((p) => (
            <button
              key={p}
              className={`as-nav-btn ${page === p ? "active" : ""}`}
              onClick={() => navTo(p)}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
          <button
            className={`as-cart-btn ${page === "cart" ? "active-cart" : ""}`}
            onClick={() => navTo("cart")}
          >
            Cart ({cartCount})
          </button>
        </div>
      </nav>

      <div className="as-page">
        {page === "home"     && <HomePage navTo={navTo} addToCart={addToCart} />}
        {page === "features" && <FeaturesPage />}
        {page === "about"    && <AboutPage />}
        {page === "buy"      && <BuyPage addToCart={addToCart} />}
        {page === "cart"     && <CartPage cartCount={cartCount} addToCart={addToCart} removeOne={removeOne} removeAll={removeAll} navTo={navTo} />}
      </div>

      {/* TOAST */}
      {showToast && <div className="as-toast">Added to Cart ✓</div>}
    </div>
  );
}

function HomePage({ navTo, addToCart }) {
  const features = [
    "High-Efficiency Particle Elimination System",
    "Dynamic Airflow Regulation Technology",
    "Sustainable Filtration Architecture",
    "Next-Gen Protective Wearable",
  ];
  return (
    <section className="as-hero">
      <div>
        <p className="as-eyebrow">Electric Air Purifying Mask</p>
        <h1 className="as-hero-title">Air <span>Shield</span></h1>
        <p className="as-hero-desc">
          Advanced futuristic wearable air purification built for pollution defense,
          smoke protection, and next-generation breathing.
        </p>
        <div className="as-feature-grid">
          {features.map((f, i) => (
            <div className="as-feature-card" key={i}>
              <div className="as-feature-dot" />
              <p className="as-feature-text">{f}</p>
            </div>
          ))}
        </div>
        <div className="as-cta-row">
          <button className="as-btn-primary" onClick={() => navTo("buy")}>Buy Now</button>
          <button className="as-btn-outline" onClick={() => navTo("features")}>Explore</button>
        </div>
        <div className="as-free-badge" style={{ marginTop: "28px", display: "inline-block" }}>🎁 Free Gas Sensor with every purchase!</div>
      </div>
      <div className="as-hero-img-wrap">
        <img src="https://files.catbox.moe/3fgbpv.png" alt="Air Shield Mask" className="as-hero-img" />
      </div>
    </section>
  );
}

function FeaturesPage() {
  const items = [
    { title: "Smart Purification", desc: "Intelligent filtration technology engineered for modern urban environments and heavy pollution zones." },
    { title: "Electric Powered",   desc: "Rechargeable airflow circulation with a powerful 5V DC fan and dynamic intake control system." },
    { title: "Futuristic Design",  desc: "Minimal cyber-inspired wearable architecture with lightweight premium comfort-fit construction." },
    { title: "Advanced Defense",   desc: "HEPA-grade filtration that captures dust, pollen, smoke, bacteria, and fine airborne particles." },
  ];
  return (
    <section className="as-section">
      <img src="https://files.catbox.moe/pisahc.png" alt="Features" className="as-banner-img" />
      <h2 className="as-section-title">Core Technology</h2>
      <p className="as-section-sub">Built for the environments that demand more from your air.</p>
      <div className="as-feature-grid-4">
        {items.map((item, i) => (
          <div className="as-feat-card" key={i}>
            <div className="as-feat-num">0{i + 1}</div>
            <h3 className="as-feat-title">{item.title}</h3>
            <p className="as-feat-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AboutPage() {
  const points = [
    "Rechargeable 5V DC airflow technology",
    "Lightweight premium construction",
    "Cyber-inspired wearable design",
    "Comfort-fit breathing structure",
  ];
  return (
    <section className="as-about">
      <div>
        <img src="https://files.catbox.moe/7vn265.png" alt="Air Shield" className="as-about-img" />
      </div>
      <div>
        <h2 className="as-about-title">Future Ready <span>Protection</span></h2>
        <p className="as-about-desc">
          Air Shield merges futuristic aesthetics with advanced wearable air purification
          for creators, commuters, bikers, and urban lifestyles. Built for those who refuse
          to compromise on the air they breathe.
        </p>
        <ul className="as-list">
          {points.map((p, i) => (
            <li className="as-list-item" key={i}>
              <span className="as-list-dot" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function BuyPage({ addToCart }) {
  return (
    <section className="as-buy">
      <img src="https://files.catbox.moe/3fgbpv.png" alt="Air Shield" className="as-buy-img" />
      <h2 className="as-buy-title">Order <span>Air Shield</span></h2>
      <p className="as-buy-desc">
        Get next-generation wearable air purification technology with premium futuristic design.
      </p>
      <div className="as-buy-actions">
        <button className="as-btn-primary" onClick={addToCart}>Add to Cart</button>
        <a href="https://www.instagram.com/airshield079/" target="_blank" rel="noopener noreferrer" className="as-btn-outline" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
          Open Instagram
        </a>
      </div>
    </section>
  );
}

const INDIA_DATA = {
  "Andhra Pradesh": ["Visakhapatnam","Vijayawada","Guntur","Nellore","Kurnool","Tirupati","Rajahmundry","Kakinada","Kadapa","Anantapur","Eluru","Ongole","Srikakulam","Vizianagaram","Tenali","Proddatur","Chittoor","Hindupur","Bhimavaram","Machilipatnam"],
  "Arunachal Pradesh": ["Itanagar","Naharlagun","Pasighat","Tawang","Ziro","Bomdila","Roing","Tezu","Aalo","Changlang"],
  "Assam": ["Guwahati","Silchar","Dibrugarh","Jorhat","Nagaon","Tinsukia","Tezpur","Bongaigaon","Dhubri","Diphu","Sivasagar","Goalpara","Karimganj","Lakhimpur","Barpeta"],
  "Bihar": ["Patna","Gaya","Bhagalpur","Muzaffarpur","Purnia","Darbhanga","Bihar Sharif","Arrah","Begusarai","Katihar","Munger","Chhapra","Danapur","Bettiah","Hajipur","Saharsa","Sasaram","Dehri","Siwan","Motihari"],
  "Chhattisgarh": ["Raipur","Bhilai","Bilaspur","Durg","Korba","Rajnandgaon","Jagdalpur","Ambikapur","Chirmiri","Dhamtari","Mahasamund","Raigarh","Kawardha"],
  "Goa": ["Panaji","Margao","Vasco da Gama","Mapusa","Ponda","Bicholim","Curchorem","Cuncolim","Pernem"],
  "Gujarat": ["Ahmedabad","Surat","Vadodara","Rajkot","Bhavnagar","Jamnagar","Junagadh","Gandhinagar","Anand","Morbi","Navsari","Mehsana","Surendranagar","Bharuch","Porbandar","Gondal","Amreli","Valsad","Nadiad","Palanpur"],
  "Haryana": ["Faridabad","Gurgaon","Panipat","Ambala","Yamunanagar","Rohtak","Hisar","Karnal","Sonipat","Panchkula","Bhiwani","Sirsa","Bahadurgarh","Jind","Thanesar","Kaithal","Rewari","Palwal"],
  "Himachal Pradesh": ["Shimla","Manali","Dharamsala","Solan","Mandi","Baddi","Palampur","Nahan","Sundernagar","Chamba","Una","Hamirpur","Kullu"],
  "Jharkhand": ["Ranchi","Jamshedpur","Dhanbad","Bokaro","Deoghar","Hazaribagh","Giridih","Ramgarh","Medininagar","Chirkunda","Phusro","Adityapur"],
  "Karnataka": ["Bengaluru","Mysuru","Mangaluru","Hubballi","Belagavi","Kalaburagi","Ballari","Vijayapura","Shivamogga","Tumakuru","Davanagere","Bidar","Udupi","Hosapete","Hassan","Dharwad","Chikkamagaluru","Chitradurga","Mandya","Raichur"],
  "Kerala": ["Thiruvananthapuram","Kochi","Kozhikode","Thrissur","Kollam","Palakkad","Alappuzha","Kottayam","Kannur","Malappuram","Kasaragod","Idukki","Pathanamthitta","Wayanad","Ottappalam"],
  "Madhya Pradesh": ["Bhopal","Indore","Jabalpur","Gwalior","Ujjain","Sagar","Ratlam","Satna","Dewas","Murwara","Chhindwara","Rewa","Singrauli","Morena","Khandwa","Bhind","Guna","Shivpuri","Vidisha","Damoh"],
  "Maharashtra": ["Mumbai","Pune","Nagpur","Nashik","Thane","Aurangabad","Solapur","Kalyan","Vasai-Virar","Navi Mumbai","Kolhapur","Amravati","Nanded","Jalgaon","Akola","Latur","Dhule","Sangli","Malegaon","Chandrapur"],
  "Manipur": ["Imphal","Thoubal","Bishnupur","Churachandpur","Kakching","Senapati","Ukhrul","Tamenglong","Jiribam"],
  "Meghalaya": ["Shillong","Tura","Nongstoin","Jowai","Baghmara","Williamnagar","Resubelpara","Mawkyrwat"],
  "Mizoram": ["Aizawl","Lunglei","Champhai","Serchhip","Kolasib","Lawngtlai","Saiha","Mamit"],
  "Nagaland": ["Kohima","Dimapur","Mokokchung","Tuensang","Wokha","Zunheboto","Mon","Phek","Longleng","Peren"],
  "Odisha": ["Bhubaneswar","Cuttack","Rourkela","Brahmapur","Sambalpur","Puri","Balasore","Bhadrak","Baripada","Jharsuguda","Balangir","Bargarh","Paradip","Jeypore","Kendujhar"],
  "Punjab": ["Ludhiana","Amritsar","Jalandhar","Patiala","Bathinda","Mohali","Hoshiarpur","Pathankot","Moga","Fatehgarh Sahib","Gurdaspur","Ropar","Faridkot","Sangrur","Firozpur"],
  "Rajasthan": ["Jaipur","Jodhpur","Kota","Bikaner","Ajmer","Udaipur","Bhilwara","Alwar","Bharatpur","Sikar","Pali","Sri Ganganagar","Tonk","Barmer","Jhunjhunu","Churu","Kishangarh","Nagaur","Beawar","Makrana"],
  "Sikkim": ["Gangtok","Namchi","Mangan","Gyalshing","Jorethang","Ravangla","Singtam","Rangpo"],
  "Tamil Nadu": ["Chennai","Coimbatore","Madurai","Tiruchirappalli","Salem","Tirunelveli","Tiruppur","Vellore","Erode","Thoothukudi","Dindigul","Thanjavur","Ranipet","Sivakasi","Karur","Udhagamandalam","Hosur","Nagercoil","Kanchipuram","Kumbakonam"],
  "Telangana": ["Hyderabad","Warangal","Nizamabad","Karimnagar","Ramagundam","Khammam","Mahbubnagar","Mancherial","Adilabad","Suryapet","Miryalaguda","Jagtial","Nalgonda","Kothagudem","Siddipet"],
  "Tripura": ["Agartala","Dharmanagar","Udaipur","Kailashahar","Belonia","Khowai","Ambassa","Sabroom","Sonamura"],
  "Uttar Pradesh": ["Lucknow","Kanpur","Ghaziabad","Agra","Meerut","Varanasi","Allahabad","Bareilly","Aligarh","Moradabad","Saharanpur","Gorakhpur","Noida","Firozabad","Jhansi","Muzaffarnagar","Mathura","Rampur","Shahjahanpur","Farrukhabad"],
  "Uttarakhand": ["Dehradun","Haridwar","Roorkee","Haldwani","Rudrapur","Kashipur","Rishikesh","Kotdwar","Mussoorie","Nainital","Pithoragarh","Almora"],
  "West Bengal": ["Kolkata","Howrah","Durgapur","Asansol","Siliguri","Bardhaman","Malda","Baharampur","Habra","Kharagpur","Shantipur","Dankuni","Darjeeling","Jalpaiguri","Haldia"],
  "Andaman and Nicobar Islands": ["Port Blair","Diglipur","Mayabunder","Rangat","Car Nicobar"],
  "Chandigarh": ["Chandigarh"],
  "Dadra and Nagar Haveli and Daman and Diu": ["Daman","Diu","Silvassa"],
  "Delhi": ["New Delhi","Central Delhi","North Delhi","South Delhi","East Delhi","West Delhi","North East Delhi","North West Delhi","South East Delhi","South West Delhi","Shahdara","Dwarka","Rohini"],
  "Jammu and Kashmir": ["Srinagar","Jammu","Anantnag","Baramulla","Sopore","Kathua","Udhampur","Punch","Rajouri","Kulgam"],
  "Ladakh": ["Leh","Kargil","Nubra","Zanskar"],
  "Lakshadweep": ["Kavaratti","Agatti","Amini","Andrott","Minicoy"],
  "Puducherry": ["Puducherry","Karaikal","Mahe","Yanam"],
};

function CartPage({ cartCount, addToCart, removeOne, removeAll, navTo }) {
  const empty = { name: "", phone: "", email: "", address: "", city: "", state: "", payment: "", upiId: "", cardName: "", cardNumber: "", cardExpiry: "", cardCvv: "" };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => {
    const val = e.target.value;
    setForm((f) => {
      const updated = { ...f, [k]: val };
      if (k === "state") updated.city = "";
      return updated;
    });
  };

  const cities = form.state ? (INDIA_DATA[form.state] || []) : [];

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Name is required";
    if (!/^\d{10}$/.test(form.phone.trim())) e.phone = "Enter a valid 10-digit number";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Enter a valid email";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.state)          e.state   = "Please select a state";
    if (!form.city)           e.city    = "Please select a city";
    if (!form.payment)        e.payment = "Please select a payment method";
    if (form.payment === "upi" && !form.upiId.trim()) e.upiId = "Enter your UPI ID";
    if (form.payment === "card") {
      if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g,""))) e.cardNumber = "Enter valid 16-digit card number";
      if (!form.cardName.trim()) e.cardName = "Name on card is required";
      if (!/^\d{2}\/\d{2}$/.test(form.cardExpiry)) e.cardExpiry = "Format: MM/YY";
      if (!/^\d{3,4}$/.test(form.cardCvv)) e.cardCvv = "Enter valid CVV";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    console.log("Submitting order via EmailJS...");
    const payLine = form.payment === "card"
      ? `Debit/Credit Card (****${form.cardNumber.replace(/\s/g,"").slice(-4)})`
      : `UPI / Scan & Pay — ${form.upiId}`;
    try {
      await window.emailjs.send(
        "service_0ao57yh",
        "template_a6t8zpr",
        {
          name:     form.name,
          phone:    form.phone,
          email:    form.email,
          address:  form.address,
          city:     form.city,
          state:    form.state,
          quantity: cartCount,
          total:    `₹${(cartCount * 4999).toLocaleString("en-IN")}`,
          payment:  payLine,
        },
        "wxVNcWyEwyu5yNmau"
      );
      setSubmitted(true);
    } catch (err) {
      alert("Failed to place order. Please check your connection and try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fmtCard = (v) => v.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
  const fmtExpiry = (v) => { const d = v.replace(/\D/g,"").slice(0,4); return d.length > 2 ? d.slice(0,2)+"/"+d.slice(2) : d; };

  if (submitted) return (
    <section className="as-cart-page">
      <div className="as-success">
        <div className="as-success-icon">✓</div>
        <p className="as-success-title">Order Placed!</p>
        <p className="as-success-desc">Your order has been received! We'll confirm and contact you shortly.</p>
        <div className="as-success-details">
          {[
            ["Name", form.name], ["Phone", form.phone], ["Email", form.email],
            ["Address", `${form.address}, ${form.city}, ${form.state}, India`],
            ["Product", `Air Shield × ${cartCount}`],
            ["Total", `₹${(cartCount * 4999).toLocaleString("en-IN")}`],
            ["Payment", form.payment === "card" ? `Card ****${form.cardNumber.slice(-4)}` : `UPI — ${form.upiId}`],
          ].map(([k, v]) => (
            <div className="as-success-row" key={k}>
              <span className="as-success-key">{k}</span>
              <span className="as-success-val">{v}</span>
            </div>
          ))}
        </div>
        <button className="as-btn-primary" onClick={() => { setSubmitted(false); removeAll(); navTo("home"); }}>Back to Home</button>
      </div>
    </section>
  );

  return (
    <section className="as-cart-page">
      <h2 className="as-cart-page-title">Your <span>Cart</span></h2>
      {cartCount === 0 ? (
        <div className="as-empty-cart">
          <span>🛒</span>
          Your cart is empty.
          <br />
          <button className="as-btn-primary" style={{ marginTop: 28 }} onClick={() => navTo("buy")}>Shop Now</button>
        </div>
      ) : (
        <div className="as-cart-grid">
          {/* LEFT */}
          <div className="as-cart-left">
            <div className="as-cart-item">
              <img src="https://files.catbox.moe/3fgbpv.png" alt="Air Shield" className="as-cart-item-img" />
              <div>
                <p className="as-cart-item-name">Air <span>Shield</span></p>
                <p className="as-cart-item-price">₹4,999 per unit</p>
                <div className="as-qty-ctrl" style={{ marginBottom: 16 }}>
                  <button className="as-qty-btn" onClick={removeOne} disabled={cartCount === 0}>−</button>
                  <span className="as-qty-num">{cartCount}</span>
                  <button className="as-qty-btn" onClick={addToCart}>+</button>
                </div>
                <button className="as-remove-btn" style={{ maxWidth: 200 }} onClick={removeAll}>🗑 Remove All</button>
              </div>
            </div>
            <div className="as-terms-card">
              <p className="as-terms-title">⚠ Terms & Conditions</p>
              <ul className="as-terms-list">
                <li className="as-terms-item">Product once ordered cannot be returned.</li>
                <li className="as-terms-item">For spare parts, orders must be placed through Instagram only.</li>
              </ul>
            </div>
          </div>

          {/* RIGHT: checkout */}
          <div className="as-checkout-card">
            <p className="as-checkout-title">Checkout Details</p>
            <p className="as-checkout-subtitle">Fill in your details to place the order via WhatsApp.</p>

            <div className="as-form-row">
              <div className="as-field">
                <label className="as-field-label">Full Name *</label>
                <input className={`as-field-input${errors.name?" error":""}`} placeholder="John Doe" value={form.name} onChange={set("name")} />
                {errors.name && <span className="as-field-err">{errors.name}</span>}
              </div>
              <div className="as-field">
                <label className="as-field-label">Phone Number *</label>
                <input className={`as-field-input${errors.phone?" error":""}`} placeholder="9876543210" value={form.phone} onChange={set("phone")} maxLength={10} />
                {errors.phone && <span className="as-field-err">{errors.phone}</span>}
              </div>
            </div>

            <div className="as-field">
              <label className="as-field-label">Gmail / Email *</label>
              <input className={`as-field-input${errors.email?" error":""}`} placeholder="you@gmail.com" value={form.email} onChange={set("email")} />
              {errors.email && <span className="as-field-err">{errors.email}</span>}
            </div>

            <div className="as-field">
              <label className="as-field-label">Address *</label>
              <input className={`as-field-input${errors.address?" error":""}`} placeholder="House / Street / Area" value={form.address} onChange={set("address")} />
              {errors.address && <span className="as-field-err">{errors.address}</span>}
            </div>

            <div className="as-form-row">
              <div className="as-field">
                <label className="as-field-label">State *</label>
                <select className={`as-field-input${errors.state?" error":""}`} value={form.state} onChange={set("state")}>
                  <option value="">Select State</option>
                  {Object.keys(INDIA_DATA).sort().map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.state && <span className="as-field-err">{errors.state}</span>}
              </div>
              <div className="as-field">
                <label className="as-field-label">City *</label>
                <select className={`as-field-input${errors.city?" error":""}`} value={form.city} onChange={set("city")} disabled={!form.state}>
                  <option value="">{form.state ? "Select City" : "Select state first"}</option>
                  {cities.sort().map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.city && <span className="as-field-err">{errors.city}</span>}
              </div>
            </div>

            <div className="as-field">
              <label className="as-field-label">Country</label>
              <input className="as-field-input" value="India" disabled style={{ opacity: 0.5, cursor: "not-allowed" }} />
            </div>

            {/* PAYMENT */}
            <div className="as-field" style={{ marginTop: 8 }}>
              <label className="as-field-label">Payment Method *</label>
              <div className="as-pay-options">
                <button
                  type="button"
                  className={`as-pay-opt${form.payment==="card"?" selected":""}`}
                  onClick={() => setForm(f=>({...f, payment:"card"}))}
                >
                  <span className="as-pay-icon">💳</span>
                  <span>Debit / Credit Card</span>
                </button>
                <button
                  type="button"
                  className={`as-pay-opt${form.payment==="upi"?" selected":""}`}
                  onClick={() => setForm(f=>({...f, payment:"upi"}))}
                >
                  <span className="as-pay-icon">📲</span>
                  <span>Scan &amp; Pay (UPI)</span>
                </button>
              </div>
              {errors.payment && <span className="as-field-err">{errors.payment}</span>}
            </div>

            {form.payment === "card" && (
              <div className="as-pay-details">
                <div className="as-field">
                  <label className="as-field-label">Card Number *</label>
                  <input className={`as-field-input${errors.cardNumber?" error":""}`} placeholder="1234 5678 9012 3456" value={fmtCard(form.cardNumber)} onChange={e=>setForm(f=>({...f,cardNumber:e.target.value.replace(/\s/g,"")}))} maxLength={19} />
                  {errors.cardNumber && <span className="as-field-err">{errors.cardNumber}</span>}
                </div>
                <div className="as-field">
                  <label className="as-field-label">Name on Card *</label>
                  <input className={`as-field-input${errors.cardName?" error":""}`} placeholder="JOHN DOE" value={form.cardName} onChange={set("cardName")} />
                  {errors.cardName && <span className="as-field-err">{errors.cardName}</span>}
                </div>
                <div className="as-form-row">
                  <div className="as-field">
                    <label className="as-field-label">Expiry *</label>
                    <input className={`as-field-input${errors.cardExpiry?" error":""}`} placeholder="MM/YY" value={form.cardExpiry} onChange={e=>setForm(f=>({...f,cardExpiry:fmtExpiry(e.target.value)}))} maxLength={5} />
                    {errors.cardExpiry && <span className="as-field-err">{errors.cardExpiry}</span>}
                  </div>
                  <div className="as-field">
                    <label className="as-field-label">CVV *</label>
                    <input className={`as-field-input${errors.cardCvv?" error":""}`} placeholder="•••" type="password" value={form.cardCvv} onChange={set("cardCvv")} maxLength={4} />
                    {errors.cardCvv && <span className="as-field-err">{errors.cardCvv}</span>}
                  </div>
                </div>
              </div>
            )}

            {form.payment === "upi" && (
              <div className="as-pay-details">
                <div className="as-upi-box">
                  <div className="as-upi-qr">
                    <div className="as-qr-placeholder">
                      <span style={{fontSize:32}}>📱</span>
                      <p style={{fontSize:12,color:"#6b7a8d",marginTop:8}}>Scan to Pay</p>
                    </div>
                  </div>
                  <div style={{flex:1}}>
                    <p style={{fontSize:13,color:"#7a8799",marginBottom:6}}>UPI ID</p>
                    <p className="as-upi-id">airshield079@upi</p>
                    <p style={{fontSize:12,color:"#4b5563",marginTop:8,lineHeight:1.6}}>
                      Scan the QR or pay to the UPI ID above, then enter your UPI ID below to confirm.
                    </p>
                  </div>
                </div>
                <div className="as-field" style={{marginTop:12}}>
                  <label className="as-field-label">Your UPI ID *</label>
                  <input className={`as-field-input${errors.upiId?" error":""}`} placeholder="yourname@upi" value={form.upiId} onChange={set("upiId")} />
                  {errors.upiId && <span className="as-field-err">{errors.upiId}</span>}
                </div>
              </div>
            )}

            <div className="as-total-row">
              <span className="as-total-label">Total ({cartCount} item{cartCount>1?"s":""})</span>
              <span className="as-total-val">₹{(cartCount * 4999).toLocaleString("en-IN")}</span>
            </div>

            <button className="as-place-btn" onClick={handleSubmit} disabled={loading}>
              {loading ? "Placing Order..." : "Place Order →"}
            </button>
            <button className="as-continue-btn" onClick={() => navTo("home")} disabled={loading}>← Continue Shopping</button>
          </div>
        </div>
      )}
    </section>
  );
}