console.log(
  [1, -3, 5].filter((value, index) => {
    if (value >= 0) {
      return true;
    } else {
      return false;
    }
  })
);
