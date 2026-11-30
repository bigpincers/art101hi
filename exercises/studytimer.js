//forest
(function(){
  var clickCount = 0;
  var backgroundImg = [
   'images/forestbg.jpg',
   'images/forestbg2.jpg',
   'images/forestbg3.jpg'
  ];

  $("#div1").on('click', function(){
    var i = clickCount % backgroundImg.length;
    $('body').css('background-image', 'url(' + backgroundImg[i] + ')');
    clickCount++;
  })
  .click();
})();
//beach
(function(){
  var clickCount = 0;
  var backgroundImg = [
   'images/beachbg3.jpg',
   'images/beachbg4.2.jpg',
   'images/beachbg5.jpg'
  ];

  $("#div2").on('click', function(){
    var i = clickCount % backgroundImg.length;
    $('body').css('background-image', 'url(' + backgroundImg[i] + ')');
    clickCount++;
  })
  .click();
})();

//cafe

