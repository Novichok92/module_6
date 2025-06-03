var slash = "O ";
var space = "X ";
var result = "";
var row = true;
for (var i = 0; i < 3; i++) {
  for (var j = 0; j < 3; j++) {
    if ((j+row) % 2 == 0) {
      result += space;
    } else {
      result += slash;
    }
  }
  console.log(result);
  result = "";
  row = ! row;
}