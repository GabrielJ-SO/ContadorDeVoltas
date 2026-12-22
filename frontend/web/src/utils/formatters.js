

export const timeToMillis = (time) => {
    const r = /\d+/g;

    let aux = time.match(r);
    const timeMS = ((Number(aux[0]) * 60 * 1000) + (Number(aux[1]) * 1000)) 
 
    return timeMS;
}

export const millisToTime = (timeMS) => {
    let min = Math.floor((timeMS/1000)/60);
    let seg = (timeMS/1000)%60;

    min.toString().padStart(2, '0');
    seg.toString().padStart(2, '0');

    const time = `${min}:${seg}`;

    return time;
}