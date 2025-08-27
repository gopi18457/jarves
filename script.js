function calculaterBMI(){
    let weightInput=window.prompt("Enter your weight in kg");
    alert(weightInput);
    let heightInput=window.prompt("Enter your height in meters");
    let weight = parseFloat(weightInput);
    let heightcm = parseFloat(heightInput);
    let height=heightcm / 100;
    let bmi = weight / (height * height);
    document.getElementById("result").innerHTML = `Your BMI is: ${bmi.toFixed(2)}`;
}