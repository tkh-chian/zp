// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 添加页面加载动画
    initializeAnimations();
    
    // 添加交互效果
    addInteractiveEffects();
    
    // 添加联系方式点击事件
    setupContactEvents();
    
    // 添加平滑滚动
    setupSmoothScroll();
    
    // 添加页面统计
    trackPageView();
});

// 初始化动画效果
function initializeAnimations() {
    // 为卡片添加渐入动画
    const cards = document.querySelectorAll('.detail-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1
    });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });

    // 薪资卡片动画
    const salaryCard = document.querySelector('.salary-card');
    if (salaryCard) {
        setTimeout(() => {
            salaryCard.style.opacity = '1';
            salaryCard.style.transform = 'translateY(-20px) scale(1)';
        }, 300);
        
        salaryCard.style.opacity = '0';
        salaryCard.style.transform = 'translateY(0) scale(0.9)';
        salaryCard.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    }
}

// 添加交互效果
function addInteractiveEffects() {
    // 卡片悬停效果增强
    const cards = document.querySelectorAll('.detail-card, .contact-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // 按钮点击效果
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // 创建波纹效果
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // 添加CSS动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        
        .pulse-animation {
            animation: pulse 2s infinite;
        }
    `;
    document.head.appendChild(style);
}

// 设置联系方式事件
function setupContactEvents() {
    // 电话号码点击事件
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 显示确认提示
            if (!confirm('确定要拨打电话 096-156-7222 吗？\nคุณต้องการโทรหา 096-156-7222 หรือไม่?')) {
                e.preventDefault();
            } else {
                // 记录点击事件
                trackEvent('contact', 'phone_click', '0961567222');
            }
        });
    });

    // Line ID 复制功能
    const lineElements = document.querySelectorAll('.contact-value');
    lineElements.forEach(element => {
        if (element.textContent.includes('wang7222')) {
            element.style.cursor = 'pointer';
            element.title = '点击复制 Line ID / คลิกเพื่อคัดลอก Line ID';
            
            element.addEventListener('click', function() {
                navigator.clipboard.writeText('wang7222').then(() => {
                    showToast('Line ID 已复制到剪贴板！\nคัดลอก Line ID แล้ว!');
                    trackEvent('contact', 'line_copy', 'wang7222');
                }).catch(() => {
                    // 备用复制方法
                    const textArea = document.createElement('textarea');
                    textArea.value = 'wang7222';
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                    showToast('Line ID 已复制！\nคัดลอก Line ID แล้ว!');
                });
            });
        }
    });
}

// 显示提示消息
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(16, 185, 129, 0.3);
        z-index: 1000;
        font-weight: 500;
        white-space: pre-line;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // 显示动画
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// 设置平滑滚动
function setupSmoothScroll() {
    // 为所有内部链接添加平滑滚动
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 页面统计和事件追踪
function trackPageView() {
    // 记录页面访问
    const visitTime = new Date().toISOString();
    const userAgent = navigator.userAgent;
    const language = navigator.language;
    
    console.log('页面访问统计:', {
        time: visitTime,
        userAgent: userAgent,
        language: language,
        page: 'recruitment'
    });
    
    // 记录页面停留时间
    let startTime = Date.now();
    
    window.addEventListener('beforeunload', function() {
        const duration = Date.now() - startTime;
        console.log('页面停留时间:', Math.round(duration / 1000), '秒');
    });
}

// 事件追踪函数
function trackEvent(category, action, label) {
    console.log('事件追踪:', {
        category: category,
        action: action,
        label: label,
        timestamp: new Date().toISOString()
    });
    
    // 这里可以集成 Google Analytics 或其他统计工具
    // gtag('event', action, {
    //     event_category: category,
    //     event_label: label
    // });
}

// 添加键盘导航支持
document.addEventListener('keydown', function(e) {
    // ESC 键返回顶部
    if (e.key === 'Escape') {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // 空格键暂停/继续动画
    if (e.key === ' ' && e.target === document.body) {
        e.preventDefault();
        const animations = document.querySelectorAll('.pulse-animation');
        animations.forEach(el => {
            el.style.animationPlayState = 
                el.style.animationPlayState === 'paused' ? 'running' : 'paused';
        });
    }
});

// 添加触摸设备支持
if ('ontouchstart' in window) {
    // 为触摸设备优化交互
    const cards = document.querySelectorAll('.detail-card, .contact-card');
    cards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.style.transform = 'translateY(-2px) scale(1.01)';
        });
        
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = 'translateY(0) scale(1)';
            }, 150);
        });
    });
}

// 性能优化：防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 窗口大小改变时的响应
window.addEventListener('resize', debounce(function() {
    // 重新计算布局
    const cards = document.querySelectorAll('.detail-card');
    cards.forEach(card => {
        card.style.transition = 'none';
        setTimeout(() => {
            card.style.transition = 'all 0.3s ease';
        }, 100);
    });
}, 250));

// 页面可见性 API - 当页面重新可见时添加注意力动画
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        const salaryCard = document.querySelector('.salary-card');
        if (salaryCard) {
            salaryCard.classList.add('pulse-animation');
            setTimeout(() => {
                salaryCard.classList.remove('pulse-animation');
            }, 4000);
        }
    }
});

// 错误处理
window.addEventListener('error', function(e) {
    console.error('页面错误:', e.error);
});

// 导出函数供外部使用
window.RecruitmentPage = {
    showToast,
    trackEvent,
    debounce
};