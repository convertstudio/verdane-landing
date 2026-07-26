<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Verdane — The Garden That Waters Itself</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
  :root{
    --pine:#16261c;
    --pine-soft:#1f3327;
    --ivory:#f8f5ee;
    --stone:#eee8d9;
    --brass:#b9925a;
    --brass-light:#d8b989;
    --moss:#5c7a52;
    --ink:#20231e;
    --ink-soft:#5b6157;
    --line:rgba(22,38,28,0.12);
    --radius:2px;
    --shadow:0 20px 50px -25px rgba(22,38,28,0.35);
  }
  *{box-sizing:border-box; margin:0; padding:0;}
  html{scroll-behavior:smooth;}
  body{
    font-family:'Inter', sans-serif;
    color:var(--ink);
    background:var(--ivory);
    -webkit-font-smoothing:antialiased;
    overflow-x:hidden;
  }
  img,svg{display:block; max-width:100%;}
  a{color:inherit; text-decoration:none;}
  ul{list-style:none;}
  button{font-family:inherit; cursor:pointer; border:none; background:none;}
  .wrap{max-width:1180px; margin:0 auto; padding:0 24px;}
  h1,h2,h3,h4{font-family:'Fraunces', serif; font-weight:600; letter-spacing:-0.01em; color:var(--pine);}
  .eyebrow{
    font-family:'JetBrains Mono', monospace;
    font-size:11px;
    letter-spacing:0.14em;
    text-transform:uppercase;
    color:var(--moss);
    display:flex; align-items:center; gap:10px;
    margin-bottom:16px;
  }
  .eyebrow::before{content:''; width:18px; height:1px; background:var(--brass);}
  .section{padding:96px 0;}
  .section-tight{padding:64px 0;}
  @media(max-width:720px){
    .section{padding:64px 0;}
    .section-tight{padding:44px 0;}
  }

  /* ---------- schedule motif (signature element) ---------- */
  .schedule-strip{
    display:flex; align-items:center; gap:0;
    width:100%;
    border-top:1px solid var(--line);
    border-bottom:1px solid var(--line);
  }
  .schedule-strip .day{
    flex:1;
    text-align:center;
    padding:10px 4px;
    font-family:'JetBrains Mono', monospace;
    font-size:10px;
    letter-spacing:0.08em;
    color:var(--ink-soft);
    border-right:1px solid var(--line);
    position:relative;
  }
  .schedule-strip .day:last-child{border-right:none;}
  .schedule-strip .day.active{color:var(--pine); font-weight:600;}
  .schedule-strip .day .drop{
    width:5px; height:5px; border-radius:50% 50% 50% 0;
    background:var(--brass);
    margin:5px auto 0;
    transform:rotate(45deg);
    opacity:0;
  }
  .schedule-strip .day.active .drop{opacity:1;}

  /* ---------- top utility bar ---------- */
  .utility-bar{
    background:var(--pine);
    color:var(--stone);
    font-family:'JetBrains Mono', monospace;
    font-size:11px;
    letter-spacing:0.04em;
  }
  .utility-bar .wrap{
    display:flex; justify-content:center; gap:36px;
    padding:9px 24px;
    flex-wrap:wrap;
  }
  .utility-bar span{opacity:0.85;}
  @media(max-width:600px){
    .utility-bar .wrap{gap:18px; font-size:10px;}
  }

  /* ---------- nav ---------- */
  nav{
    position:sticky; top:0; z-index:50;
    background:rgba(248,245,238,0.92);
    backdrop-filter:blur(10px);
    border-bottom:1px solid var(--line);
  }
  nav .wrap{
    display:flex; align-items:center; justify-content:space-between;
    padding:18px 24px;
  }
  .logo{
    font-family:'Fraunces', serif;
    font-size:22px; font-weight:600;
    letter-spacing:0.01em;
    color:var(--pine);
  }
  .logo span{color:var(--brass);}
  .nav-links{display:flex; gap:36px; font-size:14px; font-weight:500;}
  .nav-links a{color:var(--ink-soft); transition:color .2s;}
  .nav-links a:hover{color:var(--pine);}
  .nav-cta{
    display:flex; align-items:center; gap:18px;
  }
  .btn{
    display:inline-flex; align-items:center; justify-content:center; gap:8px;
    padding:14px 28px;
    font-size:13px; font-weight:600;
    letter-spacing:0.03em;
    text-transform:uppercase;
    border-radius:var(--radius);
    transition:all .25s ease;
    white-space:nowrap;
  }
  .btn-primary{
    background:var(--pine);
    color:var(--ivory);
    border:1px solid var(--pine);
  }
  .btn-primary:hover{background:var(--pine-soft); transform:translateY(-1px); box-shadow:var(--shadow);}
  .btn-outline{
    background:transparent;
    color:var(--pine);
    border:1px solid var(--pine);
  }
  .btn-outline:hover{background:var(--pine); color:var(--ivory);}
  .btn-small{padding:10px 18px; font-size:11px;}
  .nav-cta .btn{padding:11px 20px; font-size:12px;}
  @media(max-width:860px){ .nav-links{display:none;} }

  /* ---------- hero ---------- */
  .hero{
    padding:72px 0 60px;
    position:relative;
  }
  .hero .wrap{
    display:grid;
    grid-template-columns:1.05fr 0.95fr;
    gap:64px;
    align-items:center;
  }
  .hero h1{
    font-size:clamp(34px,4.6vw,58px);
    line-height:1.05;
    margin-bottom:22px;
  }
  .hero h1 em{
    font-style:italic;
    color:var(--brass);
  }
  .hero p.lead{
    font-size:17px;
    line-height:1.65;
    color:var(--ink-soft);
    max-width:460px;
    margin-bottom:32px;
  }
  .hero-ctas{display:flex; gap:14px; flex-wrap:wrap; margin-bottom:28px;}
  .hero-rating{
    display:flex; align-items:center; gap:12px;
    font-size:13px; color:var(--ink-soft);
  }
  .stars{color:var(--brass); font-size:14px; letter-spacing:2px;}
  .hero-trust{
    display:flex; gap:26px; margin-top:36px;
    flex-wrap:wrap;
  }
  .hero-trust div{
    font-family:'JetBrains Mono', monospace;
    font-size:10.5px; letter-spacing:0.04em;
    color:var(--ink-soft);
    display:flex; align-items:center; gap:8px;
  }

  .hero-visual{
    position:relative;
    background:var(--pine);
    border-radius:var(--radius);
    padding:36px;
    box-shadow:var(--shadow);
  }
  .device-card{
    background:linear-gradient(155deg, var(--pine-soft), var(--pine) 70%);
    border-radius:var(--radius);
    padding:40px 28px 28px;
    position:relative;
    overflow:hidden;
  }
  .device-card::before{
    content:'';
    position:absolute; top:-40%; right:-30%;
    width:280px; height:280px; border-radius:50%;
    background:radial-gradient(circle, rgba(185,146,90,0.25), transparent 70%);
  }
  .device-illustration{ margin:0 auto 28px; width:150px; }
  .device-label{
    font-family:'JetBrains Mono', monospace;
    font-size:10px; letter-spacing:0.1em; text-transform:uppercase;
    color:var(--brass-light); text-align:center; margin-bottom:6px;
  }
  .device-title{
    font-family:'Fraunces', serif; color:var(--ivory);
    text-align:center; font-size:19px; margin-bottom:22px;
  }
  .app-schedule{
    background:rgba(248,245,238,0.06);
    border:1px solid rgba(248,245,238,0.14);
    border-radius:var(--radius);
    padding:18px;
  }
  .app-schedule .schedule-strip{border-color:rgba(248,245,238,0.16);}
  .app-schedule .schedule-strip .day{color:rgba(248,245,238,0.55); border-color:rgba(248,245,238,0.12);}
  .app-schedule .schedule-strip .day.active{color:var(--ivory);}
  .app-row{
    display:flex; justify-content:space-between; align-items:center;
    padding:12px 0; border-bottom:1px solid rgba(248,245,238,0.1);
    font-size:12px; color:rgba(248,245,238,0.75);
  }
  .app-row:last-child{border-bottom:none;}
  .app-row b{color:var(--ivory); font-weight:600;}
  .pill{
    display:inline-block; font-family:'JetBrains Mono', monospace;
    font-size:10px; padding:3px 9px; border-radius:20px;
    background:rgba(92,122,82,0.35); color:#c9e3bd;
  }
  .float-badge{
    position:absolute; bottom:-18px; left:-18px;
    background:var(--ivory); border:1px solid var(--line);
    padding:14px 18px; border-radius:var(--radius); box-shadow:var(--shadow);
    display:flex; align-items:center; gap:10px;
  }
  .float-badge .num{font-family:'Fraunces', serif; font-size:22px; color:var(--pine);}
  .float-badge .label{font-size:10px; color:var(--ink-soft); font-family:'JetBrains Mono', monospace; line-height:1.3;}

  @media(max-width:900px){
    .hero .wrap{grid-template-columns:1fr; gap:44px;}
    .hero{padding-top:40px;}
  }

  /* ---------- problem ---------- */
  .problem{background:var(--stone);}
  .problem-head{max-width:600px; margin-bottom:52px;}
  .problem-head h2{font-size:clamp(28px,3.4vw,42px); line-height:1.15;}
  .problem-grid{
    display:grid; grid-template-columns:repeat(3,1fr); gap:1px;
    background:var(--line);
    border:1px solid var(--line);
  }
  .problem-card{background:var(--stone); padding:34px 28px;}
  .problem-card .mark{font-family:'Fraunces',serif; font-style:italic; color:var(--brass); font-size:26px; margin-bottom:14px; display:block;}
  .problem-card h4{font-size:17px; margin-bottom:10px;}
  .problem-card p{font-size:14px; color:var(--ink-soft); line-height:1.6;}
  @media(max-width:800px){ .problem-grid{grid-template-columns:1fr;} }

  /* ---------- how it works ---------- */
  .how{}
  .how-head{text-align:center; max-width:560px; margin:0 auto 60px;}
  .how-head h2{font-size:clamp(28px,3.4vw,42px);}
  .how-steps{
    display:grid; grid-template-columns:repeat(3,1fr); gap:44px;
    position:relative;
  }
  .how-steps::before{
    content:''; position:absolute; top:22px; left:10%; right:10%;
    height:1px; background:var(--line); z-index:0;
  }
  .step{position:relative; z-index:1; text-align:center;}
  .step .idx{
    width:44px; height:44px; border-radius:50%;
    background:var(--ivory); border:1px solid var(--pine);
    display:flex; align-items:center; justify-content:center;
    font-family:'Fraunces', serif; font-size:16px; color:var(--pine);
    margin:0 auto 20px;
  }
  .step h4{font-size:18px; margin-bottom:10px;}
  .step p{font-size:14px; color:var(--ink-soft); line-height:1.65; max-width:260px; margin:0 auto;}
  @media(max-width:800px){
    .how-steps{grid-template-columns:1fr; gap:36px;}
    .how-steps::before{display:none;}
  }

  /* ---------- benefits ---------- */
  .benefits{background:var(--pine); color:var(--ivory);}
  .benefits h2{color:var(--ivory); font-size:clamp(28px,3.4vw,42px); max-width:520px;}
  .benefits .eyebrow{color:var(--brass-light);}
  .benefits .eyebrow::before{background:var(--brass-light);}
  .benefits-top{margin-bottom:52px; display:flex; justify-content:space-between; align-items:flex-end; gap:24px; flex-wrap:wrap;}
  .benefits-top p{color:rgba(248,245,238,0.65); max-width:340px; font-size:15px; line-height:1.6;}
  .benefits-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:1px; background:rgba(248,245,238,0.14); border:1px solid rgba(248,245,238,0.14);}
  .benefit-card{background:var(--pine); padding:32px 26px;}
  .benefit-card .icon{margin-bottom:18px;}
  .benefit-card h4{color:var(--ivory); font-size:16.5px; margin-bottom:8px;}
  .benefit-card p{color:rgba(248,245,238,0.6); font-size:13.5px; line-height:1.6;}
  @media(max-width:900px){ .benefits-grid{grid-template-columns:1fr 1fr;} }
  @media(max-width:600px){ .benefits-grid{grid-template-columns:1fr;} }

  /* ---------- before after ---------- */
  .ba{}
  .ba-head{text-align:center; max-width:560px; margin:0 auto 50px;}
  .ba-head h2{font-size:clamp(28px,3.4vw,42px);}
  .ba-grid{display:grid; grid-template-columns:1fr 1fr; gap:1px; background:var(--line); border:1px solid var(--line);}
  .ba-col{padding:40px 34px; background:var(--ivory);}
  .ba-col.after{background:var(--stone);}
  .ba-tag{font-family:'JetBrains Mono', monospace; font-size:11px; letter-spacing:0.1em; text-transform:uppercase; margin-bottom:22px;}
  .ba-col.before .ba-tag{color:#a35b45;}
  .ba-col.after .ba-tag{color:var(--moss);}
  .ba-col ul li{
    display:flex; gap:12px; font-size:14.5px; line-height:1.6; padding:10px 0;
    border-bottom:1px solid var(--line); color:var(--ink-soft);
  }
  .ba-col ul li:last-child{border-bottom:none;}
  .ba-col.before ul li::before{content:'—'; color:#a35b45;}
  .ba-col.after ul li::before{content:'✓'; color:var(--moss); font-weight:700;}
  @media(max-width:700px){ .ba-grid{grid-template-columns:1fr;} }

  /* ---------- stats ---------- */
  .stats{border-top:1px solid var(--line); border-bottom:1px solid var(--line);}
  .stats .wrap{
    display:grid; grid-template-columns:repeat(4,1fr);
    padding:48px 24px;
  }
  .stat{text-align:center; padding:0 12px;}
  .stat .n{font-family:'Fraunces', serif; font-size:clamp(28px,3vw,40px); color:var(--pine);}
  .stat .l{font-family:'JetBrains Mono', monospace; font-size:10.5px; letter-spacing:0.05em; color:var(--ink-soft); margin-top:6px; text-transform:uppercase;}
  @media(max-width:700px){ .stats .wrap{grid-template-columns:1fr 1fr; gap:28px 0;} }

  /* ---------- reviews ---------- */
  .reviews-head{display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:48px; flex-wrap:wrap; gap:20px;}
  .reviews-head h2{font-size:clamp(28px,3.4vw,42px);}
  .review-summary{display:flex; align-items:center; gap:14px;}
  .review-summary .big{font-family:'Fraunces', serif; font-size:38px; color:var(--pine);}
  .reviews-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:22px;}
  .review-card{
    background:var(--ivory); border:1px solid var(--line); border-radius:var(--radius);
    padding:26px; display:flex; flex-direction:column; gap:14px;
  }
  .review-card .stars{font-size:13px;}
  .review-card p{font-size:14.5px; line-height:1.65; color:var(--ink);}
  .review-meta{display:flex; justify-content:space-between; align-items:center; font-size:12px; color:var(--ink-soft); margin-top:auto;}
  .verified{
    font-family:'JetBrains Mono', monospace; font-size:10px; color:var(--moss);
    display:flex; align-items:center; gap:5px;
  }
  @media(max-width:900px){ .reviews-grid{grid-template-columns:1fr 1fr;} }
  @media(max-width:600px){ .reviews-grid{grid-template-columns:1fr;} }

  /* ---------- upsell / offer ---------- */
  .offer{background:var(--stone);}
  .offer-head{text-align:center; max-width:560px; margin:0 auto 50px;}
  .offer-head h2{font-size:clamp(28px,3.4vw,42px);}
  .offer-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:24px;}
  .offer-card{
    background:var(--ivory); border:1px solid var(--line); border-radius:var(--radius);
    padding:34px 28px; display:flex; flex-direction:column;
    position:relative;
  }
  .offer-card.featured{
    border-color:var(--pine); box-shadow:var(--shadow); transform:translateY(-10px);
  }
  .offer-badge{
    position:absolute; top:-13px; left:28px;
    background:var(--brass); color:var(--pine); font-family:'JetBrains Mono', monospace;
    font-size:10px; letter-spacing:0.08em; text-transform:uppercase; padding:5px 12px; border-radius:20px;
  }
  .offer-card h4{font-size:19px; margin-bottom:6px;}
  .offer-card .sub{font-size:13px; color:var(--ink-soft); margin-bottom:20px;}
  .offer-price{display:flex; align-items:baseline; gap:10px; margin-bottom:22px;}
  .offer-price .now{font-family:'Fraunces', serif; font-size:32px; color:var(--pine);}
  .offer-price .was{font-size:14px; color:var(--ink-soft); text-decoration:line-through;}
  .offer-card ul{margin-bottom:26px; flex:1;}
  .offer-card ul li{font-size:13.5px; color:var(--ink-soft); padding:7px 0; display:flex; gap:8px;}
  .offer-card ul li::before{content:'✓'; color:var(--moss); font-weight:700;}
  @media(max-width:900px){ .offer-grid{grid-template-columns:1fr;} .offer-card.featured{transform:none;} }

  /* ---------- guarantee ---------- */
  .guarantee{}
  .guarantee .wrap{
    display:grid; grid-template-columns:0.4fr 0.6fr; gap:60px; align-items:center;
  }
  .seal{
    width:150px; height:150px; border-radius:50%;
    border:1px solid var(--pine);
    display:flex; align-items:center; justify-content:center;
    text-align:center; margin:0 auto;
    position:relative;
  }
  .seal::before{
    content:''; position:absolute; inset:10px; border:1px dashed var(--brass); border-radius:50%;
  }
  .seal .seal-txt{font-family:'Fraunces', serif; font-size:14px; line-height:1.3; color:var(--pine); padding:0 18px;}
  .guarantee h2{font-size:clamp(26px,3.2vw,36px); margin-bottom:16px;}
  .guarantee p{font-size:15px; color:var(--ink-soft); line-height:1.7; margin-bottom:14px; max-width:520px;}
  @media(max-width:800px){ .guarantee .wrap{grid-template-columns:1fr; text-align:center;} .guarantee p{margin:0 auto 14px;} }

  /* ---------- faq ---------- */
  .faq{background:var(--stone);}
  .faq-head{max-width:560px; margin:0 auto 46px; text-align:center;}
  .faq-head h2{font-size:clamp(28px,3.4vw,42px);}
  .faq-list{max-width:760px; margin:0 auto;}
  .faq-item{border-bottom:1px solid var(--line);}
  .faq-q{
    width:100%; display:flex; justify-content:space-between; align-items:center;
    padding:22px 4px; font-family:'Fraunces', serif; font-size:17px; color:var(--pine);
    text-align:left; gap:20px;
  }
  .faq-q .plus{font-family:'Inter'; font-size:20px; color:var(--brass); transition:transform .25s;}
  .faq-item.open .plus{transform:rotate(45deg);}
  .faq-a{max-height:0; overflow:hidden; transition:max-height .3s ease;}
  .faq-a p{padding:0 4px 22px; font-size:14.5px; color:var(--ink-soft); line-height:1.7; max-width:640px;}

  /* ---------- shipping ---------- */
  .shipping .wrap{
    display:grid; grid-template-columns:repeat(4,1fr); gap:28px;
  }
  .ship-item{text-align:center; padding:0 12px;}
  .ship-item .ic{margin:0 auto 16px;}
  .ship-item h4{font-size:15px; margin-bottom:8px;}
  .ship-item p{font-size:13px; color:var(--ink-soft); line-height:1.6;}
  @media(max-width:800px){ .shipping .wrap{grid-template-columns:1fr 1fr; gap:34px 16px;} }

  /* ---------- final cta ---------- */
  .final-cta{background:var(--pine); color:var(--ivory); text-align:center;}
  .final-cta h2{color:var(--ivory); font-size:clamp(30px,4vw,48px); max-width:640px; margin:0 auto 18px;}
  .final-cta p{color:rgba(248,245,238,0.65); max-width:480px; margin:0 auto 34px; font-size:15px;}
  .stock-bar{max-width:360px; margin:0 auto 30px;}
  .stock-track{height:4px; background:rgba(248,245,238,0.15); border-radius:4px; overflow:hidden; margin-bottom:10px;}
  .stock-fill{height:100%; width:71%; background:var(--brass);}
  .stock-label{font-family:'JetBrains Mono', monospace; font-size:11px; color:rgba(248,245,238,0.6);}
  .final-cta .btn-primary{background:var(--brass); border-color:var(--brass); color:var(--pine);}
  .final-cta .btn-primary:hover{background:var(--brass-light); border-color:var(--brass-light);}

  /* ---------- footer ---------- */
  footer{background:var(--pine); color:rgba(248,245,238,0.55); padding:44px 0 100px;}
  footer .wrap{display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;}
  footer .logo{color:var(--ivory);}
  .foot-links{display:flex; gap:26px; font-size:13px;}
  .foot-links a:hover{color:var(--ivory);}
  .foot-bottom{font-family:'JetBrains Mono', monospace; font-size:11px; margin-top:26px; opacity:0.5;}

  /* ---------- sticky add to cart ---------- */
  .sticky-atc{
    position:fixed; left:0; right:0; bottom:0; z-index:80;
    background:var(--ivory); border-top:1px solid var(--line);
    box-shadow:0 -12px 30px -20px rgba(22,38,28,0.3);
    transform:translateY(120%); transition:transform .35s ease;
  }
  .sticky-atc.show{transform:translateY(0);}
  .sticky-atc .wrap{
    display:flex; align-items:center; justify-content:space-between; gap:16px;
    padding:12px 24px;
  }
  .sticky-left{display:flex; align-items:center; gap:12px;}
  .sticky-thumb{
    width:40px; height:40px; border-radius:var(--radius);
    background:var(--pine); display:flex; align-items:center; justify-content:center;
  }
  .sticky-name{font-size:13px; font-weight:600; color:var(--pine); line-height:1.3;}
  .sticky-price{font-size:12px; color:var(--ink-soft);}
  @media(max-width:600px){
    .sticky-name{display:none;}
  }

  /* small icon svg default */
  .ic-sm{width:18px; height:18px; stroke:var(--brass); fill:none; stroke-width:1.4;}

  ::selection{background:var(--brass-light); color:var(--pine);}
  :focus-visible{outline:2px solid var(--brass); outline-offset:2px;}
</style>
</head>
<body>

<div class="utility-bar">
  <div class="wrap">
    <span>Free worldwide shipping</span>
    <span>2-Year Guarantee</span>
    <span>4.9/5 from 2,300+ gardeners</span>
  </div>
</div>

<nav>
  <div class="wrap">
    <div class="logo">VERD<span>A</span>NE</div>
    <div class="nav-links">
      <a href="#how">How it works</a>
      <a href="#reviews">Reviews</a>
      <a href="#offer">Shop</a>
      <a href="#faq">FAQ</a>
    </div>
    <div class="nav-cta">
      <a href="#offer" class="btn btn-primary">Shop Now</a>
    </div>
  </div>
</nav>

<!-- HERO -->
<section class="hero">
  <div class="wrap">
    <div>
      <div class="eyebrow">Smart Irrigation, Reimagined</div>
      <h1>The garden that waters<br><em>itself.</em></h1>
      <p class="lead">Verdane learns your garden's rhythm and waters it to the minute — from your phone, from anywhere on earth. No hoses to drag. No days missed.</p>
      <div class="hero-ctas">
        <a href="#offer" class="btn btn-primary">Shop Verdane — £69</a>
        <a href="#how" class="btn btn-outline">See how it works</a>
      </div>
      <div class="hero-rating">
        <span class="stars">★★★★★</span>
        <span>4.9 out of 5 — 2,347 verified reviews</span>
      </div>
      <div class="hero-trust">
        <div>2-YEAR WARRANTY</div>
        <div>30-DAY RETURNS</div>
        <div>IP67 WEATHERPROOF</div>
      </div>
    </div>

    <div class="hero-visual">
      <div class="device-card">
        <svg class="device-illustration" viewBox="0 0 150 170" xmlns="http://www.w3.org/2000/svg">
          <rect x="35" y="10" width="80" height="120" rx="14" fill="none" stroke="#d8b989" stroke-width="1.4"/>
          <rect x="50" y="30" width="50" height="34" rx="3" fill="none" stroke="#f8f5ee" stroke-width="1" opacity="0.5"/>
          <circle cx="75" cy="88" r="16" fill="none" stroke="#5c7a52" stroke-width="1.4"/>
          <circle cx="75" cy="88" r="4" fill="#b9925a"/>
          <line x1="75" y1="130" x2="75" y2="150" stroke="#d8b989" stroke-width="1.4"/>
          <path d="M60 150 Q75 165 90 150" fill="none" stroke="#d8b989" stroke-width="1.4"/>
        </svg>
        <div class="device-label">Verdane Valve · Zone 01</div>
        <div class="device-title">Front Garden Bed</div>
        <div class="app-schedule">
          <div class="schedule-strip">
            <div class="day active">M<span class="drop"></span></div>
            <div class="day">T<span class="drop"></span></div>
            <div class="day active">W<span class="drop"></span></div>
            <div class="day">T<span class="drop"></span></div>
            <div class="day active">F<span class="drop"></span></div>
            <div class="day">S<span class="drop"></span></div>
            <div class="day">S<span class="drop"></span></div>
          </div>
          <div class="app-row"><span>Next watering</span><b>06:30 · 8 min</b></div>
          <div class="app-row"><span>Soil status</span><span class="pill">Optimal</span></div>
          <div class="app-row"><span>Water used this week</span><b>31% less</b></div>
        </div>
      </div>
      <div class="float-badge">
        <div class="num">38%</div>
        <div class="label">AVERAGE<br>WATER SAVED</div>
      </div>
    </div>
  </div>
</section>

<!-- PROBLEM -->
<section class="section problem">
  <div class="wrap">
    <div class="problem-head">
      <div class="eyebrow">The Problem</div>
      <h2>Every garden dies the same slow way.</h2>
    </div>
    <div class="problem-grid">
      <div class="problem-card">
        <span class="mark">"</span>
        <h4>One missed weekend</h4>
        <p>You go away for three days and come back to wilted beds and a lawn gone yellow at the edges.</p>
      </div>
      <div class="problem-card">
        <span class="mark">"</span>
        <h4>Guesswork watering</h4>
        <p>Too much, too little — hand-watering is never consistent, and plants pay the price for it.</p>
      </div>
      <div class="problem-card">
        <span class="mark">"</span>
        <h4>A chore you resent</h4>
        <p>Dragging hoses and turning taps every evening isn't relaxing — it's one more thing on the list.</p>
      </div>
    </div>
  </div>
</section>

<!-- HOW IT WORKS -->
<section class="section how" id="how">
  <div class="wrap">
    <div class="how-head">
      <div class="eyebrow" style="justify-content:center;">The Solution</div>
      <h2>Meet Verdane.</h2>
    </div>
    <div class="how-steps">
      <div class="step">
        <div class="idx">1</div>
        <h4>Connect</h4>
        <p>Fit it to any standard outdoor tap in under two minutes. No tools, no plumber.</p>
      </div>
      <div class="step">
        <div class="idx">2</div>
        <h4>Schedule</h4>
        <p>Set watering days and durations in the app — or let Verdane's smart schedule do it for you.</p>
      </div>
      <div class="step">
        <div class="idx">3</div>
        <h4>Grow</h4>
        <p>Walk away. Verdane waters precisely, on time, whether you're upstairs or on another continent.</p>
      </div>
    </div>
  </div>
</section>

<!-- BENEFITS -->
<section class="section benefits">
  <div class="wrap">
    <div class="benefits-top">
      <div>
        <div class="eyebrow">Why Gardeners Switch</div>
        <h2>Built around outcomes, not switches.</h2>
      </div>
      <p>Every feature exists for one reason: a garden that thrives without asking anything of you.</p>
    </div>
    <div class="benefits-grid">
      <div class="benefit-card">
        <svg class="icon ic-sm" width="22" height="22" viewBox="0 0 24 24"><path d="M12 2v6M12 16v6M4 12h6M14 12h6" stroke="#d8b989"/><circle cx="12" cy="12" r="4" stroke="#d8b989"/></svg>
        <h4>Never come home to a dead garden</h4>
        <p>Watering continues on schedule whether you're away for a weekend or a month.</p>
      </div>
      <div class="benefit-card">
        <svg class="icon ic-sm" width="22" height="22" viewBox="0 0 24 24"><path d="M12 3c4 4 6 7 6 10a6 6 0 1 1-12 0c0-3 2-6 6-10z" stroke="#d8b989"/></svg>
        <h4>Cut your water bill</h4>
        <p>Precision drip and timed cycles use up to 38% less water than hand-watering.</p>
      </div>
      <div class="benefit-card">
        <svg class="icon ic-sm" width="22" height="22" viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="2" stroke="#d8b989"/><path d="M8 7V5a4 4 0 0 1 8 0v2" stroke="#d8b989"/></svg>
        <h4>Control it from anywhere</h4>
        <p>One tap in the app starts, stops, or adjusts watering — from any room, any country.</p>
      </div>
      <div class="benefit-card">
        <svg class="icon ic-sm" width="22" height="22" viewBox="0 0 24 24"><path d="M12 20V10M8 14l4-4 4 4" stroke="#d8b989"/><path d="M5 20h14" stroke="#d8b989"/></svg>
        <h4>No more evening chores</h4>
        <p>Retire the hose-dragging routine. Verdane runs quietly in the background, every day.</p>
      </div>
      <div class="benefit-card">
        <svg class="icon ic-sm" width="22" height="22" viewBox="0 0 24 24"><path d="M3 12l3-3 4 4 8-8 3 3" stroke="#d8b989"/></svg>
        <h4>Consistency plants can rely on</h4>
        <p>The same precise amount, at the same time, every time — the single biggest driver of healthy growth.</p>
      </div>
      <div class="benefit-card">
        <svg class="icon ic-sm" width="22" height="22" viewBox="0 0 24 24"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" stroke="#d8b989"/></svg>
        <h4>Voice control built in</h4>
        <p>Works natively with Alexa and Google Home — no extra hub required.</p>
      </div>
    </div>
  </div>
</section>

<!-- BEFORE / AFTER -->
<section class="section ba">
  <div class="wrap">
    <div class="ba-head">
      <div class="eyebrow" style="justify-content:center;">The Shift</div>
      <h2>Before Verdane. After Verdane.</h2>
    </div>
    <div class="ba-grid">
      <div class="ba-col before">
        <div class="ba-tag">Without Verdane</div>
        <ul>
          <li>Watering depends on remembering</li>
          <li>Trips away mean asking a favour</li>
          <li>Over- and under-watered patches</li>
          <li>Hoses out on the lawn all summer</li>
          <li>No idea how much water you're using</li>
        </ul>
      </div>
      <div class="ba-col after">
        <div class="ba-tag">With Verdane</div>
        <ul>
          <li>Watering happens automatically</li>
          <li>Travel with zero garden anxiety</li>
          <li>Even, precise coverage every time</li>
          <li>One tidy valve at the tap, always</li>
          <li>A weekly water-use report in the app</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- STATS -->
<section class="stats">
  <div class="wrap">
    <div class="stat"><div class="n">12,400+</div><div class="l">Gardens Watered</div></div>
    <div class="stat"><div class="n">38%</div><div class="l">Avg. Water Saved</div></div>
    <div class="stat"><div class="n">4.9/5</div><div class="l">2,347 Reviews</div></div>
    <div class="stat"><div class="n">2 Yr</div><div class="l">Guarantee</div></div>
  </div>
</section>

<!-- REVIEWS -->
<section class="section" id="reviews">
  <div class="wrap">
    <div class="reviews-head">
      <div>
        <div class="eyebrow">Social Proof</div>
        <h2>What gardeners are saying.</h2>
      </div>
      <div class="review-summary">
        <div class="big">4.9</div>
        <div>
          <div class="stars">★★★★★</div>
          <div style="font-size:12px; color:var(--ink-soft);">2,347 verified reviews</div>
        </div>
      </div>
    </div>
    <div class="reviews-grid">
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p>"Left for two weeks in July and came home to the healthiest my beds have looked all year. Installed it myself in five minutes."</p>
        <div class="review-meta"><span>Eleanor H. — Bristol, UK</span><span class="verified">✓ Verified</span></div>
      </div>
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p>"The app is genuinely simple. I set a schedule once and haven't touched a tap since. My water bill actually dropped."</p>
        <div class="review-meta"><span>Marcus T. — Leeds, UK</span><span class="verified">✓ Verified</span></div>
      </div>
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p>"Bought it for my mum's garden since she struggles with the outdoor tap now. She controls the whole thing from her phone."</p>
        <div class="review-meta"><span>Priya S. — Manchester, UK</span><span class="verified">✓ Verified</span></div>
      </div>
    </div>
  </div>
</section>

<!-- UPSELL / OFFER -->
<section class="section offer" id="offer">
  <div class="wrap">
    <div class="offer-head">
      <div class="eyebrow" style="justify-content:center;">Choose Your Setup</div>
      <h2>Built to grow with your garden.</h2>
    </div>
    <div class="offer-grid">
      <div class="offer-card">
        <h4>Single Valve</h4>
        <div class="sub">One zone · perfect for a single bed or lawn area</div>
        <div class="offer-price"><span class="now">£69</span><span class="was">£99</span></div>
        <ul>
          <li>1 × Verdane Smart Valve</li>
          <li>App + voice control</li>
          <li>2-year warranty</li>
        </ul>
        <a href="#" class="btn btn-outline">Add to Cart</a>
      </div>
      <div class="offer-card featured">
        <div class="offer-badge">Most Popular</div>
        <h4>Dual-Zone Bundle</h4>
        <div class="sub">Two zones · front and back garden covered</div>
        <div class="offer-price"><span class="now">£119</span><span class="was">£198</span></div>
        <ul>
          <li>2 × Verdane Smart Valve</li>
          <li>App + voice control</li>
          <li>Drip line starter kit included</li>
          <li>2-year warranty</li>
        </ul>
        <a href="#" class="btn btn-primary">Add to Cart</a>
      </div>
      <div class="offer-card">
        <h4>Complete Garden Kit</h4>
        <div class="sub">Three zones + full drip irrigation kit</div>
        <div class="offer-price"><span class="now">£169</span><span class="was">£297</span></div>
        <ul>
          <li>3 × Verdane Smart Valve</li>
          <li>Full drip & micro-spray kit</li>
          <li>Priority support</li>
          <li>2-year warranty</li>
        </ul>
        <a href="#" class="btn btn-outline">Add to Cart</a>
      </div>
    </div>
  </div>
</section>

<!-- GUARANTEE -->
<section class="section guarantee">
  <div class="wrap">
    <div class="seal">
      <div class="seal-txt">2-YEAR<br>WORRY-FREE<br>GUARANTEE</div>
    </div>
    <div>
      <div class="eyebrow">Our Promise</div>
      <h2>If it doesn't earn its place at your tap, send it back.</h2>
      <p>Verdane is fail-safe by design — if WiFi drops, your valve keeps its last saved schedule so your garden never goes without water.</p>
      <p>Try it for 30 days. If you're not convinced it's the easiest thing you've added to your garden, we'll refund you in full. Every unit also carries a 2-year warranty against manufacturing faults.</p>
    </div>
  </div>
</section>

<!-- FAQ -->
<section class="section faq" id="faq">
  <div class="wrap">
    <div class="faq-head">
      <div class="eyebrow" style="justify-content:center;">Questions</div>
      <h2>Everything you'd ask before buying.</h2>
    </div>
    <div class="faq-list">
      <div class="faq-item">
        <button class="faq-q"><span>How long does installation take?</span><span class="plus">+</span></button>
        <div class="faq-a"><p>Most customers are fully set up in under five minutes. Verdane screws directly onto any standard outdoor tap (1/2" or 3/4" thread) — no tools, no plumber, no cutting into pipework.</p></div>
      </div>
      <div class="faq-item">
        <button class="faq-q"><span>What happens if my WiFi drops while I'm away?</span><span class="plus">+</span></button>
        <div class="faq-a"><p>Verdane stores your last confirmed schedule directly on the device, so watering continues on time even if your home WiFi goes down. You'll get a notification the moment it reconnects.</p></div>
      </div>
      <div class="faq-item">
        <button class="faq-q"><span>Will it survive rain, frost, and full sun?</span><span class="plus">+</span></button>
        <div class="faq-a"><p>Yes. Verdane carries an IP67 waterproof rating and is built to stay outdoors year-round. In regions with hard freezes, we recommend disconnecting and draining it for winter — full instructions are in the app.</p></div>
      </div>
      <div class="faq-item">
        <button class="faq-q"><span>Does it work with drip lines, sprinklers, and hoses?</span><span class="plus">+</span></button>
        <div class="faq-a"><p>All three. Verdane fits standard garden hose threads and adapts to 1/2" and 3/4" fittings, so it works with drip irrigation, micro-spray, soaker hoses, and standard sprinklers.</p></div>
      </div>
      <div class="faq-item">
        <button class="faq-q"><span>Do I need batteries or a power outlet?</span><span class="plus">+</span></button>
        <div class="faq-a"><p>Verdane runs on a rechargeable internal battery that lasts around 6 months per charge under normal use, so there's no cable running across your garden. A solar top-up panel is available separately.</p></div>
      </div>
      <div class="faq-item">
        <button class="faq-q"><span>What's your returns policy?</span><span class="plus">+</span></button>
        <div class="faq-a"><p>30 days, no questions asked. If Verdane isn't right for your setup, contact us for a full refund. Every order also includes a 2-year warranty against manufacturing defects.</p></div>
      </div>
    </div>
  </div>
</section>

<!-- SHIPPING -->
<section class="section-tight shipping">
  <div class="wrap">
    <div class="ship-item">
      <svg class="ic-sm" style="margin:0 auto 16px;" width="26" height="26" viewBox="0 0 24 24"><rect x="2" y="7" width="14" height="10" rx="1" stroke="#b9925a"/><path d="M16 10h4l2 3v4h-6" stroke="#b9925a"/><circle cx="7" cy="19" r="1.6" stroke="#b9925a"/><circle cx="18" cy="19" r="1.6" stroke="#b9925a"/></svg>
      <h4>Dispatched in 24h</h4>
      <p>Orders placed before 2pm ship the same working day.</p>
    </div>
    <div class="ship-item">
      <svg class="ic-sm" style="margin:0 auto 16px;" width="26" height="26" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="#b9925a"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" stroke="#b9925a"/></svg>
      <h4>Free worldwide shipping</h4>
      <p>No thresholds, no surprises — free on every order.</p>
    </div>
    <div class="ship-item">
      <svg class="ic-sm" style="margin:0 auto 16px;" width="26" height="26" viewBox="0 0 24 24"><path d="M12 3l8 4v5c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V7z" stroke="#b9925a"/></svg>
      <h4>Fully tracked</h4>
      <p>A tracking link lands in your inbox the moment it ships.</p>
    </div>
    <div class="ship-item">
      <svg class="ic-sm" style="margin:0 auto 16px;" width="26" height="26" viewBox="0 0 24 24"><path d="M4 12l5 5L20 6" stroke="#b9925a"/></svg>
      <h4>4–8 day delivery</h4>
      <p>Typical delivery window to the UK, EU, and US.</p>
    </div>
  </div>
</section>

<!-- FINAL CTA -->
<section class="section final-cta">
  <div class="wrap">
    <div class="eyebrow" style="justify-content:center; color:rgba(248,245,238,0.6);">Ready When You Are</div>
    <h2>Give your garden one less thing to worry about.</h2>
    <p>Join 12,400+ gardeners who stopped thinking about watering — and started enjoying the results.</p>
    <div class="stock-bar">
      <div class="stock-track"><div class="stock-fill"></div></div>
      <div class="stock-label">This batch: 213 of 300 claimed</div>
    </div>
    <a href="#offer" class="btn btn-primary">Shop Verdane — From £69</a>
  </div>
</section>

<footer>
  <div class="wrap">
    <div class="logo">VERD<span style="color:var(--brass);">A</span>NE</div>
    <div class="foot-links">
      <a href="#faq">FAQ</a>
      <a href="#reviews">Reviews</a>
      <a href="#">Contact</a>
      <a href="#">Privacy</a>
    </div>
  </div>
  <div class="wrap"><div class="foot-bottom">© 2026 Verdane. All rights reserved. Water, on your terms.</div></div>
</footer>

<!-- STICKY ADD TO CART -->
<div class="sticky-atc" id="stickyAtc">
  <div class="wrap">
    <div class="sticky-left">
      <div class="sticky-thumb">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d8b989" stroke-width="1.4"><circle cx="12" cy="12" r="4"/><path d="M12 2v6M12 16v6"/></svg>
      </div>
      <div>
        <div class="sticky-name">Verdane Smart Valve</div>
        <div class="sticky-price">£69 <span style="text-decoration:line-through; opacity:0.6;">£99</span></div>
      </div>
    </div>
    <a href="#offer" class="btn btn-primary btn-small">Add to Cart</a>
  </div>
</div>

<script>
  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(item=>{
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', ()=>{
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i=>{
        i.classList.remove('open');
        i.querySelector('.faq-a').style.maxHeight = null;
      });
      if(!isOpen){
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  // Sticky add to cart appears after hero
  const stickyBar = document.getElementById('stickyAtc');
  const heroCta = document.querySelector('.hero-ctas');
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        stickyBar.classList.remove('show');
      } else {
        stickyBar.classList.add('show');
      }
    });
  }, { threshold: 0 });
  if(heroCta) observer.observe(heroCta);
</script>

</body>
</html>
