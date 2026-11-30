//forest
(function(){
  var clickCount = 0;
  var backgroundImg = [
   'file:///c%3A/Users/fiona/OneDrive/Documentos/GitHub/ART101/exercises/images/forestbg.jpg',
   'file:///c%3A/Users/fiona/OneDrive/Documentos/GitHub/ART101/exercises/images/forestbg2.jpg',
   'file:///c%3A/Users/fiona/OneDrive/Documentos/GitHub/ART101/exercises/images/forestbg3.jpg'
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
   'file:///c%3A/Users/fiona/OneDrive/Documentos/GitHub/ART101/exercises/images/beachbg3.jpg',
   'file:///c%3A/Users/fiona/OneDrive/Documentos/GitHub/ART101/exercises/images/beachbg4.2.jpg',
   'file:///c%3A/Users/fiona/OneDrive/Documentos/GitHub/ART101/exercises/images/beachbg5.jpg'
  ];

  $("#div2").on('click', function(){
    var i = clickCount % backgroundImg.length;
    $('body').css('background-image', 'url(' + backgroundImg[i] + ')');
    clickCount++;
  })
  .click();
})();

//cafe
(function(){
  var clickCount = 0;
  var backgroundImg = [
   'file:///c%3A/Users/fiona/OneDrive/Documentos/GitHub/ART101/exercises/images/beachbg3.jpg',
   'file:///c%3A/Users/fiona/OneDrive/Documentos/GitHub/ART101/exercises/images/beachbg4.jpg',
   'file:///c%3A/Users/fiona/OneDrive/Documentos/GitHub/ART101/exercises/images/beachbg5.jpg'
  ];

  $("#div2").on('click', function(){
    var i = clickCount % backgroundImg.length;
    $('body').css('background-image', 'url(' + backgroundImg[i] + ')');
    clickCount++;
  })
  .click();
})();
