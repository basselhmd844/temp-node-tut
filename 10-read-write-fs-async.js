const { log } = require('console');
const { readFile, writeFile } = require('fs');

//since the read/write file is aSync and not sync then we used nested functions, other wise there will 
// be a delay in some processes... if the code is written the sync way...

readFile('./content/first.txt', 'utf8', (err, first)=>{
  if (err) throw err;

  readFile('./content/second.txt', 'utf8', (err, second)=>{
    if(err) throw err;

    writeFile('./content/firstSecond.txt', 'utf8', (err, result)=>{
      if (err) throw err;

      console.log(first);
      console.log(second);

      console.log('the file is written successfully');
      console.log(first + ' ' + second);
    });
  });
  //this log function is executed maybe before or after the console.log('Starting a new task') 
  //because it is an async code..
  console.log('*** TASKS ARE DONE ***');

});

console.log('Starting a new task');