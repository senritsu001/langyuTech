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
    });
    $("#ty_header_news").load("ty_header_news.html", function () {
        var matchKey = window.location.pathname;
        menu_active(matchKey);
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
