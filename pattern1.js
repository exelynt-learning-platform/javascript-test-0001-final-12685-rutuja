for (let i = 1; i <= 5; i++) {
    let row = "";
    for (let j = i; j <5n; j++) {
        row += " ";
    }
    row += "*";
    if (i > 1) {
        for (let j = 1; j <= (2 * i - 3); j++) {
            row += " ";
        }
        row += "*";
    }
    console.log(row);
}
for (let i =5 - 1; i >= 1; i--) {

    let row = "";

    for (let j = 5; j > i; j--) {
        row += " ";
    }
    row += "*";
    if (i > 1) {
        for (let j = 1; j <= (2 * i - 3); j++) {
            row += " ";
        }
        row += "*";
    }
    console.log(row);
      }
