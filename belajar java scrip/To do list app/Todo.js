function add(){
    let task = document.getElementById("txt1").value;
    let date = document.getElementById("txt2").value;
    let obj=new Date(date);
    let option = {year: `numeric`, month: `long`, day : `numeric`}
    let formattedDate = obj.toLocaleDateString(`en-us`, option);
    let div = document.createElement("div");
}