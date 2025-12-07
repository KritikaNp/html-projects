function getNepaliDate(){
    let now= new Date();
    let adyear=now.getFullYear();
    let admonth=now.getMonth() +1;
    let adday=now.getDate();

    let bsyear= adyear+56;
    let bsmonth= admonth+8;
    let bsday= adday+15;

    if(bsday>30)
    {
        bsday -= 30;
        bsmonth++;
    }
    if(bsmonth>12)
    {
        bsmonth -= 12;
        bsyear++;
    }
    return `${bsyear}/${bsmonth}/${bsday}`;
}
function updateClock(){
    let now= new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let ampm = hours >=12 ? 'PM' : 'AM';
    hours = hours %12 || 12;

    hours= hours.toString().padStart(2,'0');
    minutes= minutes.toString().padStart(2,'0');
    seconds=seconds.toString().padStart(2,'0');

    let timeStr= `${hours}:${minutes}:${seconds}:${ampm}`;

    let options = {weekday:'long',year:'numeric',month:'long',day:'numeric'};
    let dateStr= now.toLocaleDateString(undefined,options);

    document.getElementById("clock").innerText=timeStr;
    document.getElementById("date").innerText=dateStr;
    document.getElementById("nep-date").innerText=getNepaliDate();
}

setInterval(updateClock, 1000);

updateClock();