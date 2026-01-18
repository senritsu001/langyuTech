// 全局函数：打开移动端菜单（使用原生 JS，不依赖 jQuery）
function openMobileMenu() {
    var modal = document.getElementById('menuModal');
    
    if (!modal) {
        setTimeout(function() {
            modal = document.getElementById('menuModal');
            if (modal) {
                openMobileMenu();
            }
        }, 200);
        return false;
    }
    
    // 移除 fade class，添加 in class
    modal.classList.remove('fade');
    modal.classList.add('in');
    
    // 使用原生 JS 设置样式
    modal.style.display = 'block';
    modal.style.zIndex = '1050';
    modal.style.paddingRight = '0px';
    modal.style.visibility = 'visible';
    modal.style.opacity = '1';
    modal.style.position = 'fixed';
    modal.style.top = '0';
    modal.style.left = '0';
    modal.style.right = '0';
    modal.style.bottom = '0';
    
    // body 添加 modal-open class
    document.body.classList.add('modal-open');
    document.body.style.paddingRight = '0px';
    
    // 移除旧的 backdrop
    var oldBackdrop = document.querySelector('.modal-backdrop');
    if (oldBackdrop) {
        oldBackdrop.remove();
    }
    
    // 添加新的 backdrop - 全屏覆盖，支持safe-area
    var backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop fade in';
    backdrop.style.cssText = 'z-index: 1040; position: fixed; top: 0; right: 0; bottom: 0; left: 0; width: 100vw; height: 100dvh; min-width: 100vw; min-height: 100vh; background-color: rgba(0, 0, 0, 0.5); margin: 0; padding: 0;';
    backdrop.onclick = closeMobileMenu; // 点击背景也关闭
    document.body.appendChild(backdrop);
    
    // 确保 modal-dialog 和 modal-content 也显示
    var dialog = modal.querySelector('.modal-dialog');
    if (dialog) {
        dialog.style.display = 'block';
        dialog.style.visibility = 'visible';
        dialog.style.opacity = '1';
    }
    
    var content = modal.querySelector('.modal-content');
    if (content) {
        content.style.display = 'flex';
        content.style.visibility = 'visible';
        content.style.opacity = '1';
        // 清除可能残留的关闭动画样式
        content.style.transform = '';
        content.style.transition = '';
        content.style.willChange = '';
    }
    
    // 如果 jQuery 可用，也尝试使用 Bootstrap modal（双重保险）
    if (typeof jQuery !== 'undefined' && typeof jQuery.fn.modal !== 'undefined') {
        try {
            jQuery(modal).modal('show');
        } catch(e) {
            // 忽略错误
        }
    }
    
    return false;
}

// 全局函数：关闭移动端菜单（Bootstrap 5 风格的淡出动画）
function closeMobileMenu() {
    var modal = document.getElementById('menuModal');
    
    if (!modal) {
        return false;
    }
    
    // 添加 fade class，移除 in class（触发淡出动画）
    modal.classList.add('fade');
    modal.classList.remove('in');
    
    // 设置淡出过渡
    modal.style.transition = 'opacity 0.15s linear';
    modal.style.opacity = '0';
    
    // 同时淡出 backdrop
    var backdrop = document.querySelector('.modal-backdrop');
    if (backdrop) {
        backdrop.style.transition = 'opacity 0.15s linear';
        backdrop.style.opacity = '0';
    }
    
    // 等待动画完成后隐藏（动画时长150ms，Bootstrap 5标准）
    setTimeout(function() {
        modal.style.display = 'none';
        modal.style.visibility = 'hidden';
        modal.style.opacity = '';
        modal.style.transition = '';
        
        // body 移除 modal-open class
        document.body.classList.remove('modal-open');
        document.body.style.paddingRight = '';
        
        // 移除 backdrop
        if (backdrop) {
            backdrop.remove();
        }
    }, 150);
    
    // 如果 jQuery 可用，也尝试使用 Bootstrap modal
    if (typeof jQuery !== 'undefined' && typeof jQuery.fn.modal !== 'undefined') {
        try {
            jQuery(modal).modal('hide');
        } catch(e) {
            // 忽略错误
        }
    }
    
    return false;
}

// $('#inquireForm').load(function(){
//     console.log("11111111111111111");
//     setTimeout(function() {
//         console.log("settimeout start");
//         var test=document.getElementsByClassName('ad-block')[0];
//         if (test) {
//             test.item(0).remove();
//         }
//         console.log("settimeout end");
//     }, 5000);
// });

$(function () {
    $("#ty_header").load("ty_header.html", function () {
        var matchKey = window.location.pathname;
        menu_active(matchKey);
        // Header加载完成后立即确保logo垂直居中
        ensureLogoDisplay();
        ensureLogoDisplayNative();
    });
    $("#ty_header_news").load("ty_header_news.html", function () {
        var matchKey = window.location.pathname;
        menu_active(matchKey);
        // Header加载完成后立即确保logo垂直居中
        ensureLogoDisplay();
        ensureLogoDisplayNative();
    });
    $("#ty_footer").load("ty_footer.html", function () {
        var myDate = new Date();
        var myYear = myDate.getFullYear();
        $("#cr_year").text(myYear);
        
        // 确保 pagetop 按钮使用 Unicode 箭头而不是 Glyphicon
        var pageTop = $('#page-top');
        if (pageTop.length > 0) {
            var icon = pageTop.find('.icon-customize');
            // 如果图标是旧的 Glyphicon <i> 标签，替换为 <span>▲</span>
            if (icon.length > 0 && icon.is('i') && icon.hasClass('glyphicon')) {
                var newIcon = $('<span class="icon-customize">▲</span>');
                icon.replaceWith(newIcon);
            }
            // 如果图标不存在，创建一个
            else if (icon.length === 0) {
                pageTop.find('a').html('<span class="icon-customize">▲</span>');
            }
            // 如果图标是 span 但没有内容，添加箭头
            else if (icon.is('span') && icon.text().trim() === '') {
                icon.text('▲');
            }
        }
        
        // Footer加载完成后初始化pagetop按钮
        initPageTop();
    });
    $('#business_description_more_icon').addClass("glyphicon glyphicon-chevron-down");
    $('#business_description_more_target').css('display', 'none');
});

$(document).on('click', '.navbar-collapse.in', function (e) {
    if ($(e.target).is('a')) {
        $(this).collapse('hide');
        $('#navbar-hamburger').toggleClass('hidden');
        $('#navbar-close').toggleClass('hidden');
    }
});

$(document).on('click', '#ChangeToggle', function (e) {
    $('#navbar-hamburger').toggleClass('hidden');
    $('#navbar-close').toggleClass('hidden');
});

// 初始化 pagetop 按钮的函数
function initPageTop() {
    var pageTop = $('#page-top');
    if (pageTop.length > 0) {
        scroll_disaple();
        // 确保滚动事件只绑定一次
        $(window).off('scroll.pageTop').on('scroll.pageTop', function () {
            scroll_disaple();
        });
        // 确保点击事件只绑定一次
        pageTop.off('click.pageTop').on('click.pageTop', function () {
            $('html, body').animate({scrollTop: '0px'}, 600, 'swing');
        });
    }
}

// 使用 $(document).ready() 和 $(window).on('load') 确保在所有情况下都能正确初始化
$(document).ready(function () {
    // 尝试初始化 pagetop 按钮（如果footer已经加载）
    initPageTop();
});

// 也保留 window.load 以确保在动态加载的内容完成后也能初始化
$(window).on('load', function () {
    initPageTop();
});

$(window).load(function () {
    var percent = 0,
        interval = 30,//it takes about 6s, interval=20 takes about 4s
        $bar = $('.transition-timer-carousel-progress-bar'),
        $crsl = $('#myCarousel'),
        $progress_bar_color_init = 0;

    $('.carousel-indicators li, .carousel-control').click(function () {
        $bar.css({width: 0.5 + '%'});
    });

    $('#myCarousel').carousel({//initialize
        interval: false,
        pause: true
    }).on('slide.bs.carousel', function () {
        percent = 0;
    });

    //This event fires immediately when the bootstrap slide instance method is invoked.
    function progressBarCarousel() {
        $bar.css({width: percent + '%'});
        percent = percent + 0.2;
        if (percent >= 100) {
            percent = 0;
            $crsl.carousel('next');
            $progress_bar_color_init = $progress_bar_color_init + 1;
            switch ($progress_bar_color_init) {
                case 1:
                    $bar.css({background: "#004196"});
                    break;
                case 2:
                    $bar.css({background: "#004196"});
                    break;
                case 3:
                    $bar.css({background: "#004196"});
                    $progress_bar_color_init = 0;
                    break;
            }
        }
    }

    // var barInterval = setInterval(progressBarCarousel, interval);//set interval to progressBarCarousel function
    // if (!(/Mobi/.test(navigator.userAgent))) {//tests if it isn't mobile
    //     $crsl.hover(function () {
    //             clearInterval(barInterval);
    //         },
    //         function () {
    //             barInterval = setInterval(progressBarCarousel, interval);
    //         }
    //     );
    // }

});

// 确保logo在页面加载时显示
function ensureLogoDisplay() {
    // 强制显示logo
    var $logo = $('.head-logo, .navbar-brand');
    var $logoImg = $('.head-logo img, .navbar-brand img');
    
    if ($logo.length > 0) {
        $logo.css({
            'display': 'flex',
            'visibility': 'visible',
            'opacity': '1'
        });
    }
    
    if ($logoImg.length > 0) {
        $logoImg.css({
            'display': 'block',
            'visibility': 'visible',
            'opacity': '1'
        });
        
        // 如果图片加载失败，显示文字fallback
        $logoImg.on('error', function() {
            var $this = $(this);
            if (!$this.closest('.head-logo').find('.logo-text').length) {
                $this.closest('.head-logo').append('<span class="logo-text" style="color: #004196; font-size: 22px; font-weight: bold;">LYT</span>');
            }
        });
    }
}

// 页面加载完成后确保logo显示
$(document).ready(function() {
    ensureLogoDisplay();
    
    // 延迟再次检查，确保CSS已加载
    setTimeout(function() {
        ensureLogoDisplay();
    }, 100);
    
    // 图片加载完成后再次检查
    $(window).on('load', function() {
        ensureLogoDisplay();
    });
});

// 原生JavaScript版本（不依赖jQuery）
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        ensureLogoDisplayNative();
    });
} else {
    ensureLogoDisplayNative();
}

window.addEventListener('load', function() {
    ensureLogoDisplayNative();
});

function ensureLogoDisplayNative() {
    var logos = document.querySelectorAll('.head-logo, .navbar-brand');
    var logoImgs = document.querySelectorAll('.head-logo img, .navbar-brand img');
    
    logos.forEach(function(logo) {
        logo.style.display = 'flex';
        logo.style.visibility = 'visible';
        logo.style.opacity = '1';
    });
    
    logoImgs.forEach(function(img) {
        img.style.display = 'block';
        img.style.visibility = 'visible';
        img.style.opacity = '1';
        
        // 图片加载失败时的处理
        img.onerror = function() {
            var logoContainer = this.closest('.head-logo, .navbar-brand');
            if (logoContainer && !logoContainer.querySelector('.logo-text')) {
                var textSpan = document.createElement('span');
                textSpan.className = 'logo-text';
                textSpan.style.cssText = 'color: #004196; font-size: 22px; font-weight: bold;';
                textSpan.textContent = 'LYT';
                logoContainer.appendChild(textSpan);
            }
        };
    });
}

function scroll_disaple() {
    var pageTop = $('#page-top');
    if (pageTop.length === 0) {
        return; // 如果按钮不存在，直接返回
    }
    var scrollTop = $(window).scrollTop() || $(document).scrollTop() || 0;
    if (scrollTop > 300) {
        pageTop.removeClass("page_top_hide").addClass("page_top_show");
        pageTop.fadeIn(300);
    } else {
        pageTop.removeClass("page_top_show").addClass("page_top_hide");
        pageTop.fadeOut(300);
    }
}

function menu_active(matchKey) {
    if (matchKey.indexOf("index") > 0 || matchKey.indexOf("html") < 0) {
        $("#myCarousel").show();
        $("#header_image").hide();
    } else {
        $("#myCarousel").hide();
        $("#header_image").show();
    }
    if (matchKey.indexOf("company") > 0) {
        $("#company").addClass("menu_active");
    }
    if (matchKey.indexOf("business") > 0) {
        $("#business").addClass("menu_active");
    }
    if (matchKey.indexOf("recruit") > 0) {
        $("#recruit").addClass("menu_active");
    }
    if (matchKey.indexOf("access") > 0 || matchKey.indexOf("inquire") > 0) {
        $("#access").addClass("menu_active");
    }
    if (matchKey.indexOf("article") > 0) {
        $("#header_image").toggle();
    } else {
        $("#header_top_second_nav_article").toggle();
    }
    if (matchKey.indexOf("inquire") > 0) {
        $("#header_image").toggle();
    } else {
        $("#header_top_second_nav_inquire").toggle();
    }

}

function block_toggle(target, active_icon) {
    $("#" + target).fadeToggle(800);
    $("#" + active_icon).toggleClass("glyphicon glyphicon-chevron-down").toggleClass("glyphicon glyphicon-chevron-up");
}

// 修复移动端菜单：每次打开时重置菜单项动画
$(document).on('show.bs.modal', '#menuModal', function () {
    // 重置菜单项的动画状态
    var menuItems = $('#menuModal .modal-body .navbar-nav li, #menuModal .modal-body .navbar-right-custom li');
    menuItems.css({
        'opacity': '0',
        'animation': 'none'
    });
    
    // 强制重新渲染，然后重新触发动画
    setTimeout(function() {
        menuItems.css('animation', '');
    }, 10);
});

// 确保Modal关闭时清理状态
$(document).on('hidden.bs.modal', '#menuModal', function () {
    // 重置菜单项状态，为下次打开做准备
    var menuItems = $('#menuModal .modal-body .navbar-nav li, #menuModal .modal-body .navbar-right-custom li');
    menuItems.css({
        'opacity': '0',
        'animation': 'none'
    });
});
