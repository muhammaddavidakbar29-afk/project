<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pesan</title>
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-tap-highlight-color: transparent;
    }

    body {
      min-height: 100vh;
      min-height: 100dvh;
      background: radial-gradient(circle at 80% 14%, #1e2756 0%, #0d1533 48%, #060917 100%);
      color: #ffffff;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      overflow-x: hidden;
      user-select: none;
    }

    .moon {
      position: fixed;
      top: 48px;
      right: 12%;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: #fff6d6;
      box-shadow:
        0 0 34px 8px rgba(255, 240, 180, 0.35),
        0 0 75px 18px rgba(255, 220, 140, 0.14);
      pointer-events: none;
      z-index: 1;
    }

    canvas#sky {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 2;
      pointer-events: none;
    }

    .sound-btn {
      position: fixed;
      top: 16px;
      right: 16px;
      z-index: 30;
      padding: 9px 14px;
      border-radius: 999px;
      border: 1px solid rgba(255, 228, 154, 0.35);
      background: rgba(14, 22, 52, 0.72);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      color: #ffe8a3;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.2s ease, background 0.2s ease;
    }

    .sound-btn:hover {
      background: rgba(25, 38, 86, 0.88);
    }

    .sound-btn:active {
      transform: scale(0.95);
    }

    .stage {
      position: relative;
      z-index: 10;
      min-height: 100vh;
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 76px 18px 112px;
      gap: 24px;
    }

    .hint {
      font-size: clamp(0.98rem, 3.8vw, 1.15rem);
      color: #ffe8a3;
      text-align: center;
      letter-spacing: 0.2px;
      text-shadow: 0 2px 12px rgba(255, 210, 100, 0.35);
      animation: pulseHint 2.2s ease-in-out infinite;
      transition: opacity 0.4s ease;
    }

    .hint.hidden {
      display: none;
    }

    @keyframes pulseHint {
      0%, 100% { opacity: 0.75; transform: translateY(0); }
      50% { opacity: 1; transform: translateY(-4px); }
    }

    .gift-scene {
      position: relative;
      width: 170px;
      height: 170px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      cursor: pointer;
      perspective: 900px;
      transition: opacity 0.45s ease, transform 0.55s ease;
    }

    .gift-scene.opened {
      opacity: 0;
      transform: scale(0.7);
      pointer-events: none;
    }

    .gift-scene.hidden {
      display: none;
    }

    .gift-box {
      position: relative;
      width: 150px;
      height: 140px;
      animation: floatGift 2.8s ease-in-out infinite;
      transition: transform 0.25s ease;
    }

    .gift-scene:hover .gift-box {
      transform: scale(1.06) rotate(-1.5deg);
    }

    .gift-scene.opened .gift-box {
      animation: none;
    }

    @keyframes floatGift {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    .box-glow {
      position: absolute;
      left: 50%;
      top: 40px;
      width: 120px;
      height: 120px;
      border-radius: 50%;
      transform: translate(-50%, -50%) scale(0.4);
      background: radial-gradient(circle, rgba(255, 240, 175, 0.95) 0%, rgba(255, 190, 60, 0.45) 45%, transparent 72%);
      opacity: 0;
      pointer-events: none;
      transition: transform 0.65s ease, opacity 0.65s ease;
    }

    .gift-scene.opened .box-glow {
      opacity: 1;
      transform: translate(-50%, -50%) scale(2.4);
    }

    .box-body {
      position: absolute;
      bottom: 0;
      left: 10px;
      width: 130px;
      height: 98px;
      border-radius: 0 0 12px 12px;
      background: linear-gradient(135deg, #f03e5f 0%, #c1123f 100%);
      box-shadow:
        0 18px 40px rgba(0, 0, 0, 0.5),
        inset 0 -10px 18px rgba(0, 0, 0, 0.22);
      overflow: hidden;
    }

    .box-body::before {
      content: "";
      position: absolute;
      top: 0;
      left: 50%;
      width: 24px;
      height: 100%;
      transform: translateX(-50%);
      background: linear-gradient(90deg, #e09f24, #ffe89e, #d48c1c);
    }

    .box-body::after {
      content: "";
      position: absolute;
      left: 0;
      top: 38px;
      width: 100%;
      height: 20px;
      background: linear-gradient(180deg, #ffe89e, #f4bd46, #d48c1c);
    }

    .box-lid {
      position: absolute;
      top: 22px;
      left: 0;
      width: 150px;
      height: 30px;
      border-radius: 8px;
      background: linear-gradient(135deg, #ff5c77 0%, #d4184a 100%);
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.35);
      transform-origin: left bottom;
      transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease;
      z-index: 3;
    }

    .box-lid::before {
      content: "";
      position: absolute;
      top: 0;
      left: 50%;
      width: 24px;
      height: 100%;
      transform: translateX(-50%);
      background: linear-gradient(90deg, #e09f24, #ffe89e, #d48c1c);
    }

    .gift-scene.opened .box-lid {
      transform: translateY(-120px) rotate(-32deg) scale(0.85);
      opacity: 0;
    }

    .bow {
      position: absolute;
      top: -22px;
      left: 50%;
      transform: translateX(-50%);
      width: 72px;
      height: 28px;
    }

    .bow-left,
    .bow-right {
      position: absolute;
      bottom: 0;
      width: 34px;
      height: 26px;
      border: 6px solid #ffd875;
      border-radius: 50% 50% 10% 50%;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
    }

    .bow-left {
      left: 0;
      transform: rotate(12deg);
    }

    .bow-right {
      right: 0;
      border-radius: 50% 50% 50% 10%;
      transform: rotate(-12deg);
    }

    .bow-knot {
      position: absolute;
      bottom: -2px;
      left: 50%;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, #fff0b8, #e59e1e);
      z-index: 2;
    }

    .card {
      width: 100%;
      max-width: 500px;
      padding: 32px 24px 26px;
      border-radius: 22px;
      background: rgba(14, 22, 52, 0.78);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 228, 154, 0.35);
      box-shadow:
        0 24px 60px rgba(0, 0, 0, 0.52),
        0 0 36px rgba(246, 196, 83, 0.14);
      text-align: center;
      display: none;
      opacity: 0;
      transform: translateY(24px) scale(0.94);
      transition: opacity 0.65s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .card.mounted {
      display: block;
    }

    .card.show {
      opacity: 1;
      transform: translateY(0) scale(1);
    }

    .card h1 {
      font-size: clamp(1.45rem, 5vw, 2rem);
      line-height: 1.3;
      margin-bottom: 14px;
      background: linear-gradient(90deg, #ffe8a3, #ffb703, #ffd6e0);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .divider {
      width: 72px;
      height: 3px;
      margin: 0 auto 18px;
      border-radius: 999px;
      background: linear-gradient(90deg, transparent, #ffd166, transparent);
    }

    .message {
      font-size: clamp(0.98rem, 3.6vw, 1.08rem);
      line-height: 1.75;
      color: #f3f6ff;
      margin-bottom: 24px;
      user-select: text;
    }

    .reopen-btn {
      padding: 10px 22px;
      border-radius: 999px;
      border: 1px solid rgba(255, 228, 154, 0
