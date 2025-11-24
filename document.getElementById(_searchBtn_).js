document.getElementById("searchBtn").addEventListener("click", function() {
  const query = document.getElementById("searchBox").value;
  if (query.trim() !== "") {
    // Google検索URLにクエリを付与してiframeに表示
    const url = "https://www.google.com/search?q=" + encodeURIComponent(query);
    document.getElementById("webview").src = url;
  }
});
