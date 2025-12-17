function convertWeight(givenWeight, givenUnits) {
  switch (givenUnits) {
    case "kg":
      return givenWeight;
    case "lb":
      return givenWeight * 0.45359;
    case "st":
      return givenWeight * 6.3503;
  }
}

function convertHeight(givenHeight, givenUnits) {
  switch (givenUnits) {
    case `m`:
      return givenHeight;
    case `cm`:
      return givenHeight / 100;
    case `in"`:
      return givenWeight * 0.0254;
    case `ftin`:
      let compA = Number(givenHeight.split(`'`)[0]);
      let compB = Number(givenHeight.split(`'`)[1].replaceAll(`"`, ``));
      return compA * 0.3048 + compB * 0.0254;
  }
}

const calcBMI = () => {
  const givenHeight = document.querySelector("#height").value;
  const givenWeight = document.querySelector("#weight").value;
  const weightUnits = document.querySelector("#weight-units").value;
  const heightUnits = document.querySelector("#height-units").value;

  const BMI = (
    convertWeight(givenWeight, weightUnits) /
    convertHeight(givenHeight, heightUnits) ** 2
  ).toFixed(2);
  const announcement = document.querySelector("#score--announcement");
  announcement.innerHTML = "Your BMI is:";
  const scoreSpace = document.querySelector("#score");
  scoreSpace.textContent = BMI;
};

const calcBttn = document.querySelector("#calc");
calcBttn.addEventListener("click", calcBMI);
