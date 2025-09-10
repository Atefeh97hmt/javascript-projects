let likes = 0;
let dislikes = 0;

function like() {
  likes++;
  document.getElementById('likeCount').textContent = likes;
}

function dislike() {
  dislikes++;
  document.getElementById('dislikeCount').textContent = dislikes;
}
