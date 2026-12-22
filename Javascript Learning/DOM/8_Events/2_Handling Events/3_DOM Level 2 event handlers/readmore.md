## DOM Level 2 event handlers i.e Event listeners
DOM Level 2 Event Handlers provide two main methods for dealing with the registering/deregistering event listeners:

- addEventListener() – register an event handler
- removeEventListener() – remove an event handler

Syntax:
node.addEventListener(event,callback)
node.removeEventListener(event,callback)
Notes:
1. Callback is function that we used to used the call the outer function and store it in callback as a argument.
2. In the callback we write the code that should be executed after the event.
3. The callback reference should be same to remove means the variable that addEvent is assigned


