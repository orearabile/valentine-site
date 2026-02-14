function createHeart() {
  let heart = $("<div class='heart'>❤️</div>");

  heart.css({
    left: Math.random() * 100 + "vw",
    fontSize: (20 + Math.random() * 30) + "px",
    animationDuration: (4 + Math.random() * 3) + "s"
  });

  $("body").append(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 500);
