let jsonRes =
'{"fact":"The average lifespan of an outdoor-only cat is about 3 to 5 years while an indoor-only cat can live 16 years or much longer.","length":124}';

let validRes = JSON.parse(jsonRes);
console.log(validRes.fact);

let student = {
    name: "shradha",
    marks: 95
};

console.log(JSON.stringify(student));