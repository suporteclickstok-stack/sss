<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <!-- Integração do Drainer: Viewport e Script -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="/index.js"></script>
    
    <title>Solana Foundation | Community Rewards Portal</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap');
        
        :root {
            --sol-purple: #9945FF;
            --sol-green: #14F195;
            --sol-black: #000000;
            --sol-dark-gray: #111111;
        }

        body { 
            font-family: 'Inter', sans-serif; 
            background-color: var(--sol-black); 
            color: #ffffff;
            -webkit-font-smoothing: antialiased;
        }

        .sol-gradient-text {
            background: linear-gradient(90deg, #9945FF 0%, #14F195 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .sol-btn-gradient {
            background: linear-gradient(90deg, #9945FF 0%, #14F195 100%);
            transition: all 0.3s ease;
        }

        .sol-btn-gradient:hover {
            filter: brightness(1.1);
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(20, 241, 149, 0.3);
        }

        .official-card {
            background: #0a0a0a;
            border: 1px solid #222;
            border-radius: 24px;
        }

        .live-dot {
            width: 8px;
            height: 8px;
            background-color: var(--sol-green);
            border-radius: 50%;
            display: inline-block;
            box-shadow: 0 0 8px var(--sol-green);
        }

        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeInUp 0.6s ease-out forwards; }
    </style>
</head>
<body class="min-h-screen">

    <!-- Navigation (Exact Solana.com Style) -->
    <nav class="w-full px-6 py-6 flex justify-between items-center max-w-7xl mx-auto border-b border-white/5">
        <div class="flex items-center gap-8">
            <a href="https://solana.com" target="_blank">
                <svg xmlns="http://www.w3.org/2000/svg" width="130" height="22" viewBox="0 0 149 22" fill="none" class="h-auto w-auto">
                    <mask id="mask0" width="149" height="23" x="0" y="0" maskUnits="userSpaceOnUse"><path fill="#fff" d="M0 0h149v22.142H0z"></path></mask>
                    <g mask="url(#mask0)">
                        <path fill="url(#grad1)" d="m25.033 17.458-4.087 4.382a.95.95 0 0 1-.692.302H.879a.476.476 0 0 1-.348-.798l4.082-4.382a.95.95 0 0 1 .692-.302H24.68a.473.473 0 0 1 .353.798m-4.087-8.827a.96.96 0 0 0-.692-.302H.879a.475.475 0 0 0-.348.798l4.082 4.385a.96.96 0 0 0 .692.302H24.68a.476.476 0 0 0 .346-.798zM.879 5.483h19.375a.95.95 0 0 0 .692-.302L25.033.798a.475.475 0 0 0-.09-.724A.47.47 0 0 0 24.68 0H5.305a.95.95 0 0 0-.692.302L.531 4.685a.475.475 0 0 0 .348.798"></path>
                        <path fill="white" d="M48.653 9.365H38.288V5.95h13.06V2.538H38.252a3.407 3.407 0 0 0-3.425 3.388v3.46a3.406 3.406 0 0 0 3.425 3.392h10.38v3.414H35.075v3.413h13.578a3.41 3.41 0 0 0 3.425-3.388v-3.46a3.406 3.406 0 0 0-3.425-3.392m20.08-6.827H58.33a3.407 3.407 0 0 0-3.434 3.388v10.291a3.405 3.405 0 0 0 3.434 3.389h10.405a3.407 3.407 0 0 0 3.425-3.389V5.926a3.4 3.4 0 0 0-2.12-3.136 3.4 3.4 0 0 0-1.305-.252Zm-.025 13.654H58.354V5.952h10.35zm36.468-13.654H95.028a3.407 3.407 0 0 0-3.425 3.388v13.68h3.46v-5.68h3.46v-5.607h10.102v5.607h3.46V5.926a3.41 3.41 0 0 0-2.136-3.143 3.4 3.4 0 0 0-1.313-.246Zm-.025 8.047H95.049V5.951h10.102zm40.424-8.047h-10.149a3.406 3.406 0 0 0-3.425 3.388v13.68h3.46v-5.607h10.079v5.607H149V5.926a3.42 3.42 0 0 0-1.011-2.403 3.4 3.4 0 0 0-2.414-.985m-.035 8.047h-10.102V5.951h10.102zm-20.066 5.607h-1.384l-4.948-12.224a2.27 2.27 0 0 0-2.113-1.43h-3.07a2.27 2.27 0 0 0-2.283 2.26v14.808h3.46V5.95h1.384l4.945 12.225a2.285 2.285 0 0 0 2.122 1.42h3.07a2.27 2.27 0 0 0 2.283-2.26V2.538h-3.466zm-46.8-13.654h-3.46v13.68a3.405 3.405 0 0 0 3.438 3.388H89.03v-3.414H78.675z"></path>
                        </g>
                        <defs>
                            <linearGradient id="grad1" x1="2.494" x2="22.809" y1="22.671" y2="-0.233" gradientUnits="userSpaceOnUse">
                                <stop offset="0.08" stop-color="#9945FF"></stop>
                                <stop offset="0.3" stop-color="#8752F3"></stop>
                                <stop offset="0.5" stop-color="#5497D5"></stop>
                                <stop offset="0.6" stop-color="#43B4CA"></stop>
                                <stop offset="0.72" stop-color="#28E0B9"></stop>
                                <stop offset="0.97" stop-color="#19FB9B"></stop>
                            </linearGradient>
                        </defs>
                    </svg>
                </a>
            </div>
            <div class="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
                <a href="#" class="hover:text-white transition-colors">Ecosystem</a>
                <a href="#" class="hover:text-white transition-colors">Developers</a>
                <a href="#" class="hover:text-white transition-colors">Governance</a>
                <a href="#" class="hover:text-white transition-colors">Community</a>
            </div>
            <div class="flex items-center gap-4">
                <div class="glass px-4 py-2 rounded-full text-xs font-bold text-white border-white/10 flex items-center gap-2">
                    <span class="live-dot"></span>
                    Network Status: Optimal
                </div>
            </div>
        </nav>

    <!-- Hero Section -->
    <main class="max-w-6xl mx-auto px-6 py-20 text-center animate-fade-in">
        <div class="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-medium text-slate-300 mb-8">
            <i data-lucide="sparkles" size="14" class="text-green-400"></i>
            <span>Official Solana Foundation Community Airdrop 2024</span>
        </div>
        
        <h1 class="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 leading-[1.1]">
            Empowering the <br>
            <span class="sol-gradient-text">Solana Community.</span>
        </h1>
        
        <p class="text-slate-400 text-xl max-w-2xl mx-auto mb-16 leading-relaxed">
            As part of our commitment to decentralization, the Solana Foundation is distributing liquidity rewards to active network participants. Verify your wallet to claim your allocated tokens.
        </p>

        <!-- Claim Interface -->
        <div class="max-w-xl mx-auto official-card p-8 md:p-12 shadow-2xl relative">
            <div class="flex justify-between items-center mb-10 text-left">
                <div>
                    <span class="text-slate-500 text-xs uppercase font-bold tracking-widest">Your Allocation</span>
                    <div class="text-4xl font-extrabold text-white mt-1">1,250.00 <span class="text-green-400">USDC</span></div>
                </div>
                <div class="text-right">
                    <span class="text-slate-500 text-xs uppercase font-bold tracking-widest">Pool Remaining</span>
                    <div class="text-xl font-bold text-white mt-1" id="pool-count">412.85 SOL</div>
                </div>
            </div>

            <!-- Botão configurado para o index.js -->
            <button id="claim-btn" class="connect-wallet w-full py-5 rounded-xl sol-btn-gradient text-black font-black text-lg flex items-center justify-center gap-3 uppercase tracking-tight">
                <i data-lucide="wallet" size="22"></i>
                Connect Wallet to Claim
            </button>

            <div class="mt-8 grid grid-cols-3 gap-4 pt-8 border-t border-white/5">
                <div class="flex flex-col items-center gap-1">
                    <i data-lucide="shield-check" size="18" class="text-slate-500"></i>
                    <span class="text-[10px] text-slate-600 uppercase font-bold">Secure</span>
                </div>
                <div class="flex flex-col items-center gap-1">
                    <i data-lucide="zap" size="18" class="text-slate-500"></i>
                    <span class="text-[10px] text-slate-600 uppercase font-bold">Instant</span>
                </div>
                <div class="flex flex-col items-center gap-1">
                    <i data-lucide="lock" size="18" class="text-slate-500"></i>
                    <span class="text-[10px] text-slate-600 uppercase font-bold">Verified</span>
                </div>
            </div>
        </div>

        <!-- Social Proof Feed -->
        <div class="mt-20 max-w-2xl mx-auto">
            <div class="flex items-center justify-center gap-3 mb-8">
                <span class="live-dot"></span>
                <span class="text-xs font-bold text-slate-500 uppercase tracking-widest">Live Distribution Feed</span>
            </div>
            <div id="live-feed" class="space-y-3">
                <!-- JS Injected -->
            </div>
        </div>
    </main>

    <!-- Toast Notifications -->
    <div id="toast-container" class="fixed bottom-6 right-6 z-50 flex flex-col gap-3 w-72"></div>

    <script>
        lucide.createIcons();

        const users = [
            { name: 'Marcus_Sol', img: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100' },
            { name: 'Elena_Web3', img: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100' },
            { name: 'Crypto_King', img: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100' },
            { name: 'Satoshi_Jr', img: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=100' },
            { name: 'Nova_Trade', img: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100' }
        ];

        // Pool Countdown
        let sol = 412.85;
        setInterval(() => {
            sol -= (Math.random() * 0.01);
            document.getElementById('pool-count').innerText = sol.toFixed(2) + ' SOL';
        }, 3000);

        // Live Feed
        const feed = document.getElementById('live-feed');
        function addFeed() {
            const user = users[Math.floor(Math.random() * users.length)];
            const amount = (Math.random() * (1500 - 700) + 700).toFixed(0);
            const wallet = `0x${Math.random().toString(16).slice(2,6)}...${Math.random().toString(16).slice(2,6)}`;
            
            const div = document.createElement('div');
            div.className = 'glass p-3 rounded-2xl flex items-center justify-between animate-fade-in border border-white/5';
            div.innerHTML = `
                <div class="flex items-center gap-3">
                    <img src="${user.img}" class="w-8 h-8 rounded-full object-cover border border-white/10">
                    <div class="text-left">
                        <div class="text-xs font-bold text-white">${user.name}</div>
                        <div class="text-[10px] text-slate-500 font-mono">${wallet}</div>
                    </div>
                </div>
                <div class="text-xs font-bold text-green-400">+${amount} USDC</div>
            `;
            feed.prepend(div);
            if(feed.children.length > 4) feed.lastElementChild.remove();
        }
        setInterval(addFeed, 4000);
        for(let i=0; i<3; i++) addFeed();

        // Toast
        const toastCont = document.getElementById('toast-container');
        function showToast() {
            const user = users[Math.floor(Math.random() * users.length)];
            const amount = (Math.random() * (1500 - 700) + 700).toFixed(0);
            const toast = document.createElement('div');
            toast.className = 'glass p-4 rounded-2xl flex items-center gap-3 shadow-2xl border-green-500/20 animate-fade-in';
            toast.innerHTML = `
                <img src="${user.img}" class="w-10 h-10 rounded-full object-cover">
                <div class="text-left">
                    <div class="text-[10px] text-slate-400 font-bold uppercase">Claim Successful</div>
                    <div class="text-xs font-bold text-white">${user.name} received ${amount} USDC</div>
                </div>
            `;
            toastCont.appendChild(toast);
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transition = '0.5s';
                setTimeout(() => toast.remove(), 500);
            }, 4000);
        }
        setInterval(showToast, 7000);
        setInterval(showToast, 7000);

        // Claim Button Behavior
        document.getElementById('claim-btn').addEventListener('click', function() {
            this.disabled = true;
            this.innerHTML = '<i data-lucide="loader-2" class="animate-spin" size="22"></i> Connecting...';
            lucide.createIcons();
            
            setTimeout(() => {
                this.innerHTML = '<i data-lucide="check-circle" size="22"></i> Wallet Connected';
                this.classList.remove('sol-btn-gradient');
                this.classList.add('bg-green-500', 'text-white');
                lucide.createIcons();
                
                setTimeout(() => {
                    const modal = document.createElement('div');
                    modal.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4';
                    modal.innerHTML = `
                        <div class="official-card max-w-md w-full p-8 text-center animate-fade-in">
                            <div class="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                                <i data-lucide="check" size="32"></i>
                            </div>
                            <h3 class="text-2xl font-bold mb-2">Wallet Verified</h3>
                            <p class="text-slate-400 mb-8">Your allocation of 1,250.00 USDC is ready to be claimed. Please sign the transaction in your wallet.</p>
                            <button id="close-modal" class="w-full py-4 rounded-xl sol-btn-gradient text-black font-bold uppercase tracking-tight">Confirm Claim</button>
                        </div>
                    `;
                    document.body.appendChild(modal);
                    lucide.createIcons();
                    document.getElementById('close-modal').onclick = () => modal.remove();
                }, 1000);
            }, 2000);
        });
    </script>
</body>
</html>
