const {readFileSync, writeFileSync} = require('fs');

const first = readFileSync('./content/first.txt');
const second = readFileSync('./content/second.txt');

console.log('Task Start...');

console.log('the text fromt the two files are: ', first + second);

writeFileSync('./content/firstSecond.txt', `Here is the result of first and second ${first} and ${second}`);
writeFileSync('./content/firstSecond.txt', ' \naddition text here', {flag: 'a'});

console.log('Task End');
console.log('Starting a new Task');