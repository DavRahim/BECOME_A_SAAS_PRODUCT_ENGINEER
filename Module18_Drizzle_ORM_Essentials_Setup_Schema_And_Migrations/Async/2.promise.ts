const cookAsync = (food: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (food === "") {
        reject(new Error("No food given"));
        return;
      }
      resolve(`Cooked ${food}`);
    }, 1000);
  });
};

cookAsync("rice")
  .then((rice) => {
    console.log(rice);
    return cookAsync("chicken");
  })
  .then((chicken) => console.log(chicken))
  .catch((error) => console.log("Problem:", error.message));
