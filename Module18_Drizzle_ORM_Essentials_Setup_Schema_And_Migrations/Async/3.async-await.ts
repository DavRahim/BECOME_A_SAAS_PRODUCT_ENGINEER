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

const makeLunch = async () => {
  try {
    const rice = await cookAsync("rice");
    console.log(rice);

    const chicken = await cookAsync("chicken");
    console.log(chicken);

    const nothing = await cookAsync("");
    console.log(nothing);
  } catch (error) {
    console.log("Problem:", (error as Error).message);
  }
};

makeLunch();
