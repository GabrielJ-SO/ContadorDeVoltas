

export const timeToMillis = (time) => {
    const r = /\d+/g;

    let aux = time.match(r);
    const timeMS = ((Number(aux[0]) * 60 * 1000) + (Number(aux[1]) * 1000)) 
 
    return timeMS;
}