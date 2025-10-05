function splitStringByFixedLength(str, length) {
    let clearstr = str.replaceAll(/[^a-zA-Z0-9]/g, "");
    return clearstr.match(new RegExp(`.{1,${length}}`, 'g'));
}

function convertintoarray(str) {
    let arr = [];
    for (let i = 0; i < str.length; i++) {
        arr.push(str[i]);
    }
    return arr;
}

function findindexthrowarray(result, keyarr) {
    let finalstr = [];

    for (let i = 0; i < keyarr.length; i++) {
        let index = parseInt(keyarr[i] - 1);
        
        if (index >= 0 && index < result.length) {
            finalstr.push(result[i][index]);
        }
    }
    return finalstr;

}

const Length = (key) => {
   return Math.max(...key.split('').map(Number));
}

const myString = "I thought to see the fairies in the fields, but I saw only the evil elephants with their black backs. Woe! how that sight awed me! The elves danced all around and about while I heard voices calling clearly. Ah! how I tried to see—throw off the ugly cloud—but no blind eye of a mortal was permitted to spy them. So then came minstrels, having gold trumpets, harps and drums. These played very loudly beside me, breaking that spell. So the dream vanished, whereat I thanked Heaven. I shed many tears before the thin moon rose up, frail and faint as a sickle of straw. Now though the Enchanter gnash his teeth vainly, yet shall he return as the Spring returns. Oh, wretched man! Hell gapes, Erebus now lies open. The mouths of Death wait on thy end.";

const key = "7876565434321123434565678788787656543432112343456567878878765654433211234"

const result = splitStringByFixedLength(myString, Length(key));
const keyarr = convertintoarray(key);

console.log(findindexthrowarray(result, keyarr).join(''));