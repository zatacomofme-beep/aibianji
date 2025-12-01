// --- User Management ---

export function getUser() {
    const userStr = localStorage.getItem('ai_video_user');
    return userStr ? JSON.parse(userStr) : null;
}

export function setUser(user) {
    if (user) {
        localStorage.setItem('ai_video_user', JSON.stringify(user));
    } else {
        localStorage.removeItem('ai_video_user');
    }
}

export function requireAuth() {
    const user = getUser();
    if (!user) {
        window.location.href = 'login.html';
        return null;
    }
    return user;
}

// --- Navigation & UI ---

export function renderNavBar(activePage) {
    const user = getUser();
    const navContainer = document.getElementById('navbar-container');
    if (!navContainer) return;

    const userSection = user ? `
    <div class="flex items-center gap-4">
      <div class="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-200">
        <i data-lucide="zap" class="w-3.5 h-3.5 text-yellow-500 fill-yellow-500"></i>
        <span class="text-gray-700 text-sm">${user.credits} 点</span>
        <a href="payment.html" class="text-indigo-600 hover:underline ml-1 text-sm">充值</a>
      </div>
      
      <div class="relative user-menu-container">
        <button id="user-menu-btn" class="w-8 h-8 rounded-full bg-gray-200 overflow-hidden cursor-pointer border border-gray-200 hover:ring-2 hover:ring-indigo-200 transition-all">
          <img src="${user.avatar}" alt="User" class="w-full h-full object-cover" />
        </button>
        <!-- Dropdown will be handled by event listener -->
        <div id="user-dropdown" class="hidden absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50">
           <div class="px-4 py-3 border-b border-gray-100">
              <div class="flex items-center gap-3">
                <img src="${user.avatar}" alt="User" class="w-10 h-10 rounded-full" />
                <div class="flex-1 min-w-0">
                  <p class="text-gray-900 truncate font-medium">${user.name}</p>
                  <p class="text-gray-500 truncate text-xs">${user.email}</p>
                </div>
              </div>
            </div>
            <div class="py-1">
              <a href="profile.html" class="block w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 text-gray-700">
                <i data-lucide="user" class="w-4 h-4 text-gray-500"></i>
                <span>个人中心</span>
              </a>
              <div class="my-1 border-t border-gray-100"></div>
              <button id="logout-btn" class="block w-full px-4 py-2.5 text-left hover:bg-red-50 transition-colors flex items-center gap-3 text-red-600">
                <i data-lucide="log-out" class="w-4 h-4"></i>
                <span>登出</span>
              </button>
            </div>
        </div>
      </div>
    </div>
  ` : `
    <div class="flex items-center gap-4">
      <a href="login.html" class="text-gray-300 hover:text-white transition-colors px-4 py-2 text-sm">登录</a>
      <a href="login.html" class="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-xl hover:shadow-lg hover:shadow-indigo-500/50 transition-all text-sm font-medium">免费开始</a>
    </div>
  `;

    const navLinks = user ? `
    <nav class="hidden md:flex gap-6">
      <a href="editor.html" class="transition-colors ${activePage === 'editor' ? 'text-indigo-600 font-medium' : 'text-gray-500 hover:text-gray-900'}">工作台</a>
      <a href="profile.html" class="transition-colors ${activePage === 'profile' ? 'text-indigo-600 font-medium' : 'text-gray-500 hover:text-gray-900'}">我的资产</a>
      <a href="payment.html" class="transition-colors ${activePage === 'payment' ? 'text-indigo-600 font-medium' : 'text-gray-500 hover:text-gray-900'}">充值中心</a>
    </nav>
  ` : '';

    const logoLink = user ? 'editor.html' : 'index.html';
    const logoTextClass = user ? 'text-gray-900' : 'text-white';
    const logoSubText = user ? '<span class="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full ml-1 border border-indigo-100 text-xs font-normal">Pro</span>' : '<p class="text-indigo-300 text-xs font-normal mt-0.5">电商版Heygen · Powered by Sora 2</p>';
    const navBgClass = user ? 'bg-white border-b border-gray-200' : 'bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50';

    navContainer.innerHTML = `
    <header class="${navBgClass} sticky top-0 z-50 transition-all">
      <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div class="flex items-center gap-8">
          <a href="${logoLink}" class="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div class="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white">
              <i data-lucide="zap" class="w-4 h-4"></i>
            </div>
            <div>
              <h1 class="${logoTextClass} font-bold text-lg leading-none flex items-center">AI Video Director ${user ? logoSubText : ''}</h1>
              ${!user ? logoSubText : ''}
            </div>
          </a>
          ${navLinks}
        </div>
        ${userSection}
      </div>
    </header>
  `;

    // Initialize Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Event Listeners for User Menu
    if (user) {
        const menuBtn = document.getElementById('user-menu-btn');
        const dropdown = document.getElementById('user-dropdown');
        const logoutBtn = document.getElementById('logout-btn');

        if (menuBtn && dropdown) {
            menuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                dropdown.classList.toggle('hidden');
            });

            document.addEventListener('click', (e) => {
                if (!dropdown.contains(e.target) && !menuBtn.contains(e.target)) {
                    dropdown.classList.add('hidden');
                }
            });
        }

        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                setUser(null);
                window.location.href = 'index.html';
            });
        }
    }
}
