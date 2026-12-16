1-x "y z" 3 with console.log(process.argv.length).
output:5  

2-console.log(Number("abc"), Number(""), Number("12px"))
output:NaN , 0 , NaN
 
3-await readFile("nope.json", "utf8") inside try. What is error.code? Which line of store.js depends on it?
error.code = "ENOENT"
It means the file does not exist
The store.js line that checks error.code === "ENOENT"
handles the missing file



4-A script ends with console.error("bad"); process.exit(0). Does a CI step fail?
No, the CI step does not fail
console.error() only prints an error message
process.exit(0) indicates successful execution
CI checks the exit code, not just the error message 


5-import fs from "fs" and import fs from "node:fs" — any difference at runtime?
No, there is no runtime difference
Both import the same built-in Node.js module
The node: prefix explicitly identifies it as a Node.js built-in module


6-process.exit(1) is called right after an un-awaited writeFile(...). What can happen to the file?
The file may be partially written or not written at all
writeFile() is asynchronous, and process.exit(1)
terminates the process immediately without waiting
for the write operation to finish
Using await ensures the write completes first