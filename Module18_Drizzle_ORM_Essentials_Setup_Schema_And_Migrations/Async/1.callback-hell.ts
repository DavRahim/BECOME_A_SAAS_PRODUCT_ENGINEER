const cook = (food: string, done: (meal: string) => void) => {
  setTimeout(() => done(`Cooked ${food}`), 1000);
};

cook("rice", (rice) => {
  console.log(rice);
  cook("chicken", (chicken) => {
    console.log(chicken);
    cook("dal", (dal) => {
      console.log(dal);
      console.log("Lunch is ready!");
    });
  });
});
