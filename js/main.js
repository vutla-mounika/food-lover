/*$(window).scroll(function () {
  if ($(this).scrollTop() > 50) {
    $(".navbar").addClass("shadow");
  } else {
    $(".navbar").removeClass("shadow");
  }
});*/
$(window).scroll(function () {
  if ($(this).scrollTop() > 50) {
    $(".main-nav").addClass("shadow");
  } else {
    $(".main-nav").removeClass("shadow");
  }
});
