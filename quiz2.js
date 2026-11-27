function connect () {
    var mealtitle = document.getElementById("mealbox").value;

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealtitle}` ;
    console.log (url);

    fetch (url)
    .then (res => res.json() ) 
    .then (data => console.log(data.meals[0].strMeal));
}