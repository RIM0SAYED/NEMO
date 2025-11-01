let decrease = document.getElementById("decreased");
let count = document.getElementById("counter");
let increase = document.getElementById("increased");
let reset = document.getElementById("reset");

decrease.onclick = function()
{
    count.innerText = Number(count.innerText) - 1;
}

increase.onclick = function()
{
    count.innerText = Number(count.innerText) + 1;
}

reset.onclick = function()
{
    count.innerText = 0;
}