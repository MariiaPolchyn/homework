function cloneWithMap(object){
    if(object === null || object === undefined) {
        throw new Error('!!!')
    }
    if (typeof object === 'number' && Number.isNaN(object)) {
        throw new Error('!!!')
    }
    const functions = new Map();
    for (const key of Object.keys(object)) {
        if (typeof object[key] === 'function') {
            functions.set(key, object[key]);
        }
    }
    let cloneObject = JSON.parse(JSON.stringify(object));
    for (const [key, func] of functions) {
        cloneObject[key] = func;
    }
    console.log(cloneObject);
    return cloneObject;
}
const clone = cloneWithMap({id: 1, name: 'igor', age: 33, greeting(){console.log('hello world!');}, calc(){console.log(10 % 2)}});
