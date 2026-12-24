

export const timeToMillis = (time) => {
    const r = /\d+/g;

    let aux = time.match(r);
    const timeMS = ((Number(aux[0]) * 60 * 1000) + (Number(aux[1]) * 1000)) 
 
    return timeMS;
}

export const millisToTime = (timeMS) => {
    let min = Math.floor((timeMS/60000)%60);
    let seg = (timeMS/1000)%60;
    let hrs = Math.floor((timeMS/3600000));

    if (hrs > 1) {
        min.toString().padStart(2, '0');
        seg.toString().padStart(2, '0');
        hrs.toString().padStart(2, '0');

        const time = `${hrs}:${min}:${seg} hrs`;
        return time;
    }
    else {
        min.toString().padStart(2, '0');
        seg.toString().padStart(2, '0');

        const time = `${min}:${seg} min`;
        return time;
    }
}

export const getDate = function(dateTime) {
    const date = dateTime.split('T')[0];
    const [ano, mes, dia] = date.split('-');

    return `${dia}/${mes}/${ano}`;
}