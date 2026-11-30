var buttons = document.querySelectorAll(".tabs button");
var boards = document.querySelectorAll(".board");

for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].classList.remove("active");
    }
    for (var k = 0; k < boards.length; k++) {
      boards[k].classList.remove("active");
    }

    this.classList.add("active");
    document.getElementById(this.dataset.board).classList.add("active");
  });
}
var searchInput = document.getElementById("search");

if (searchInput) {
  searchInput.addEventListener("input", function () {
    var query = searchInput.value.toLowerCase();
    var activeBoard = document.querySelector(".board.active");
    var rows = activeBoard.querySelectorAll("tbody tr");

    for (var i = 0; i < rows.length; i++) {
      var name = rows[i].querySelectorAll("td")[1].textContent.toLowerCase();
      if (name.indexOf(query) !== -1) {
        rows[i].style.display = "";
      } else {
        rows[i].style.display = "none";
      }
    }
  });
}