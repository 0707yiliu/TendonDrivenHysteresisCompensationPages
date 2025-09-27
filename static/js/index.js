// window.HELP_IMPROVE_VIDEOJS = false;


// $(document).ready(function() {
//     // Check for click events on the navbar burger icon

//     var options = {
// 			slidesToScroll: 1,
// 			slidesToShow: 1,
// 			loop: true,
// 			infinite: true,
// 			autoplay: true,
// 			autoplaySpeed: 5000,
//     }

// 		// Initialize all div with carousel class
//     var carousels = bulmaCarousel.attach('.carousel', options);
	
//     bulmaSlider.attach();

// })

window.HELP_IMPROVE_VIDEOJS = false;

$(document).ready(function() {

    var options = {
        slidesToScroll: 1,   // 每次滚动一个视频
        slidesToShow: 1,     // 每页显示一个视频
        loop: true,          // 循环播放
        autoplay: false,     // 自动播放关闭（可以改 true）
        pauseOnHover: true,
        navigation: true
    }

    // 初始化所有 class 为 carousel 的元素
    bulmaCarousel.attach('.carousel', options);

    bulmaSlider.attach();
});

