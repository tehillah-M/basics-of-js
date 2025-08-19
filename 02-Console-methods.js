console.log("this is console message on JS");
console.error("This is an error");
console.warn("Warning message");
console.info("Information message");
console.debug("Debugging details....");
// object->JSOn format

const student=[
    { sname: "tehi",grade:"A" }
    { sname: "sandy",grade:"B" }
];
console.table(students);

console.group("Group logs");
console.log("message-1");
console.log("message-2");
console.groupEnd();

console.groupCollapsed("Collapsed group");
console.log("Message Inside Collapse group");
console.groupEnd();

let isAdult=false;
console.assert(isAdult,"This person is not adult");