let btn = document.querySelector("button");
let url = "https://catfact.ninja/fact";

btn.addEventListener("click", async () => {
    console.log("button was clicked");
    let fact = await getFacts();
    console.log(fact);
    let p = document.querySelector("#result");
    p.innerText = fact;
});


async function getFacts() {
    try{
        let res = await axios.get(url);
        // console.log(res);
        // console.log(res.data);
        // console.log(res.data.fact);
        return (res.data.fact);
    } catch (e) {
        console.log("error - ", e);
        return "NO fact founnd";
    }

}
console.log("------------------------------------------------------")

let url2 = "https://dog.ceo/api/breeds/image/random";
let btn2 = document.querySelector("#bu");

btn2.addEventListener("click", async () => {
    console.log("button2 was clicked");
    let link = await getImg();
    // console.log(link);
    let img = document.querySelector("#result2");
    img.setAttribute("src", link);
});


async function getImg() {
    try{
        let res = await axios.get(url2);
        console.log(res);
        console.log(res.data);
        // console.log(res.data.message);
        return (res.data.message);
    } catch (e) {
        console.log("error - ", e);
        return "/";
    }

}
console.log("------------------------------------------------------")

const url3="https://icanhazdadjoke.com/";

async function getJoke() {
    try {
        const config = { headers: { Accept: "application/json" } };
        let res = await axios.get(url3, config);
        console.log(res.data);
    } catch(err) {
        console.log(err);
    }
}