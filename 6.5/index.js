const obj = {
  some: "some",
  dom: "text",
  arr: [1, 2, 3, 4, 5],
  tom: "there",
};


const values = Object.values(obj);
const objValues = [];
const arrValues = [];

for (let i = 0; i < values.length; i += 1) {
  if (Array.isArray(values[i]) == true) {
    for (let j = 0; j < values[i].length; j += 1) {
      arrValues.push(values[i][j]);
    }
  } else {
    objValues.push(...arrValues);
    objValues.push(values[i]);
  }
}

console.log(objValues);
