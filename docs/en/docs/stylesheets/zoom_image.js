/*
 * 图片点击放大。
 * navigation.instant 下 head 脚本只在首次加载执行一次，因此优先挂在
 * Material 暴露的 document$ 上：初始加载与每次 instant 翻页都会触发
 * 绑定；旧环境（无 document$）回落 window.onload。
 */
function attachImageZoom() {
  for (let item of document.getElementsByTagName("img")) {
    if (item.classList.contains("pass") === false) {
      item.setAttribute("onclick", "clickAction(this)");
    }
  }
}

if (window.document$ && typeof window.document$.subscribe === "function") {
  window.document$.subscribe(attachImageZoom);
} else {
  window.onload = attachImageZoom;
}

function clickAction(img) {
  let medusa = document.createElement("div");
  medusa.setAttribute("id", "imgBaseDiv");
  medusa.setAttribute("onclick", "closeImg()");
  let image = document.createElement("img");
  image.setAttribute("src", img.src);
  medusa.appendChild(image);
  document.body.appendChild(medusa);
}

function closeImg() {
  document.getElementById("imgBaseDiv").remove();
}
