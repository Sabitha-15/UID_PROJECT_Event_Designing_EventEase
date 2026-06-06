function allowDrop(ev) {
  ev.preventDefault();
}

document.querySelectorAll('.decor').forEach(item => {
  item.addEventListener('dragstart', function(ev) {
    ev.dataTransfer.setData("src", ev.target.src);
  });
});

function drop(ev) {
  ev.preventDefault();
  const src = ev.dataTransfer.getData("src");
  const img = document.createElement("img");
  img.src = src;
  img.classList.add("decor");
  img.style.position = "absolute";
  img.style.left = ev.offsetX + "px";
  img.style.top = ev.offsetY + "px";
  img.draggable = true;

  // make the new item also draggable again
  img.addEventListener('dragstart', function(ev) {
    ev.dataTransfer.setData("src", ev.target.src);
  });

  ev.target.appendChild(img);
}
