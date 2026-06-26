$(document).ready(function(){

	let imgNum = 0;
    let imgBox = $("main .img_box");

	$(".btn li img").on("click", function(){
		$(".search_box").show();
	});

	$(".search_box .cls").on("click", function(){
		$(".search_box").hide();
	});

	$("nav > ul > li").on("mouseover", function(){
		$(".submenu").stop().slideDown();
		$(".nav_box").stop().slideDown();
	});

	$("nav > ul > li").on("mouseout", function(){
		$(".submenu").stop().slideUp();
		$(".nav_box").stop().slideUp();
	});

    imgBox.hide().eq(0).show();

    setInterval(function(){
        imgBox.eq(imgNum).fadeOut(1500);

        imgNum = (imgNum + 1) % imgBox.length; 

        imgBox.eq(imgNum).delay(500).fadeIn(1500); 

    }, 7000);

    $(".gnb nav > ul > li").removeClass("on");

	$(".gnb > nav > ul > li").on("click", function(){

	    $(".gnb > nav > ul > li").removeClass("on"); 
	    
	    $(this).closest("li").addClass("on");
	});
});