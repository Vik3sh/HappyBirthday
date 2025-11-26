$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});
$('document').ready(function(){
		var vw;

		function positionBalloonsFinal() {
			var isMobile = $(window).width() < 768;
			$('#b1,#b2,#b3,#b4,#b5,#b6,#b7,#b11,#b22,#b33,#b44,#b55,#b66,#b77').stop();

			if (isMobile) {
				// Spread evenly across width using percentages, below the banner
				var topPosMobile = 220;
				var positions = [5, 19, 33, 47, 61, 75, 89]; // H B D N I B U

				$('#b11').animate({ top: topPosMobile, left: positions[0] + '%' }, 500);
				$('#b22').animate({ top: topPosMobile, left: positions[1] + '%' }, 500);
				$('#b33').animate({ top: topPosMobile, left: positions[2] + '%' }, 500);
				$('#b44').animate({ top: topPosMobile, left: positions[3] + '%' }, 500);
				$('#b55').animate({ top: topPosMobile, left: positions[4] + '%' }, 500);
				$('#b66').animate({ top: topPosMobile, left: positions[5] + '%' }, 500);
				$('#b77').animate({ top: topPosMobile, left: positions[6] + '%' }, 500);
			} else {
				// Desktop / tablet: keep original centered layout
				vw = $(window).width() / 2;
				var topPosDesktop = 240;
				var gapDesktop = 100;

				$('#b11').animate({ top: topPosDesktop, left: vw - 3 * gapDesktop }, 500);
				$('#b22').animate({ top: topPosDesktop, left: vw - 2 * gapDesktop }, 500);
				$('#b33').animate({ top: topPosDesktop, left: vw - 1 * gapDesktop }, 500);
				$('#b44').animate({ top: topPosDesktop, left: vw - 0 * gapDesktop }, 500);
				$('#b55').animate({ top: topPosDesktop, left: vw + 1 * gapDesktop }, 500);
				$('#b66').animate({ top: topPosDesktop, left: vw + 2 * gapDesktop }, 500);
				$('#b77').animate({ top: topPosDesktop, left: vw + 3 * gapDesktop }, 500);
			}
		}

		$(window).resize(function(){
			positionBalloonsFinal();
		});

	$('#turn_on').click(function(){
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		$('body').addClass('peach');
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#play').fadeIn('slow');
		});
	});
	$('#play').click(function(){
		var audio = $('.song')[0];
        audio.play();
        $('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').css('backgroud-color','#FFF');
		$('body').addClass('peach-after');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#bannar_coming').fadeIn('slow');
		});
	});

	$('#bannar_coming').click(function(){
		$('.bannar').addClass('bannar-come');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#balloons_flying').fadeIn('slow');
		});
	});

	function loopOne() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b1').animate({left:randleft,bottom:randtop},10000,function(){
			loopOne();
		});
	}
	function loopTwo() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b2').animate({left:randleft,bottom:randtop},10000,function(){
			loopTwo();
		});
	}
	function loopThree() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b3').animate({left:randleft,bottom:randtop},10000,function(){
			loopThree();
		});
	}
	function loopFour() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b4').animate({left:randleft,bottom:randtop},10000,function(){
			loopFour();
		});
	}
	function loopFive() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b5').animate({left:randleft,bottom:randtop},10000,function(){
			loopFive();
		});
	}

	function loopSix() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b6').animate({left:randleft,bottom:randtop},10000,function(){
			loopSix();
		});
	}
	function loopSeven() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b7').animate({left:randleft,bottom:randtop},10000,function(){
			loopSeven();
		});
	}

	$('#balloons_flying').click(function(){
		$('.balloon-border').animate({top:-500},8000);
		$('#b1,#b4,#b5,#b7').addClass('balloons-rotate-behaviour-one');
		$('#b2,#b3,#b6').addClass('balloons-rotate-behaviour-two');
		// $('#b3').addClass('balloons-rotate-behaviour-two');
		// $('#b4').addClass('balloons-rotate-behaviour-one');
		// $('#b5').addClass('balloons-rotate-behaviour-one');
		// $('#b6').addClass('balloons-rotate-behaviour-two');
		// $('#b7').addClass('balloons-rotate-behaviour-one');
		loopOne();
		loopTwo();
		loopThree();
		loopFour();
		loopFive();
		loopSix();
		loopSeven();
		
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#cake_fadein').fadeIn('slow');
		});
	});	

	$('#cake_fadein').click(function(){
		$('.cake').fadeIn('slow');
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#light_candle').fadeIn('slow');
		});
	});

	$('#light_candle').click(function(){
		$('.fuego').fadeIn('slow');
		$(this).fadeOut('slow').promise().done(function(){
			$('#wish_message').fadeIn('slow');
		});
	});

		
	$('#wish_message').click(function(){
		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
		$('#b1').attr('id','b11');
		$('#b2').attr('id','b22')
		$('#b3').attr('id','b33')
		$('#b4').attr('id','b44')
		$('#b5').attr('id','b55')
		$('#b6').attr('id','b66')
		$('#b7').attr('id','b77')

		positionBalloonsFinal();
		$('.balloons').css('opacity','0.9');
		$('.balloons h2').fadeIn(3000);
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#story').fadeIn('slow');
		});
	});
	
	$('#story').click(function(){
		// remove peach background so photos look vivid
		$('body').removeClass('peach peach-after').css('background-color', '#000');

		$(this).fadeOut('slow');
		$('.cake').fadeOut('fast').promise().done(function(){
			$('.message').fadeIn('slow');
		});
		
		var $paragraphs = $('.message p');
		var totalParagraphs = $paragraphs.length;
		var photoMap = {
			1: 'nirvi1.jpg',
			5: 'nirvi2.jpg',
			9: 'nirvi3.jpg',
			13: 'nirvi4.jpg',
			17: 'nirvi5.jpg',
			21: 'nirvi6.jpg',
			25: 'nirvi7.jpg',
			29: 'nirvi8.jpg',
			33: 'nirvi9.jpg',
			37: 'nirvi10.jpg',
			41: 'nirvi11.jpg'
		};

		function showPhotoFor(index) {
			var src = photoMap[index];
			if (!src) return;
			var $bg = $('#bg-slideshow');
			$bg.stop(true, true);
			$bg.css('opacity', 0);
			$bg.css('background-image', 'url(' + src + ')');
			$bg.animate({ opacity: 0.8 }, 800);
		}

		// start with all paragraphs hidden, then show the first one
		$paragraphs.hide();

		function msgLoop(currentIndex) {
			if (currentIndex >= totalParagraphs) {
				$paragraphs.eq(totalParagraphs - 1).fadeOut('slow').promise().done(function () {
					$('.cake').fadeIn('fast');
				});
				return;
			}

			$paragraphs.eq(currentIndex - 1).fadeOut('slow').delay(800).promise().done(function () {
				var nextIndex = currentIndex + 1;
				$paragraphs.eq(nextIndex - 1).fadeIn('slow').delay(1000).promise().done(function () {
					showPhotoFor(nextIndex);
					msgLoop(nextIndex);
				});
			});
		}

		// show the first message and photo, then start the loop
		if (totalParagraphs > 0) {
			$paragraphs.eq(0).fadeIn('slow').delay(1000).promise().done(function () {
				showPhotoFor(1);
				if (totalParagraphs > 1) {
					msgLoop(1);
				}
			});
		}
	});
});




//alert('hello');