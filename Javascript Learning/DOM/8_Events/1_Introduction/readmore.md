## Event
Event is an action that occurs in a web page.
For example, when you click a button on a webpage, you may want to respond to this click event by displaying a dialog box.

## Event bubbling
Event starts at the most specific element and flows towards least specific events.
For eg: button is the most specific and it flows to the least specific that is doctype html.

![Alt text](https://www.javascripttutorial.net/wp-content/uploads/2020/02/JavaScript-event-bubbling.png)

## Event capturing
Event starts at the least specific elements and flows toward the most specific element
For eg: doctype html is the least speific element and flows towards the most specific element that is button.

![Alt text](https://www.javascripttutorial.net/wp-content/uploads/2020/02/JavaScript-event-capturing.png)

## Event handler
An event handler is a piece of code that will be executed when the event occurs. An event handler is also known as an event listener. It listens to the event and responds accordingly to the event fires.

An event listener is a function with an explicit name if you intend to reuse it or an anonymous function if you only use it once.

An event can be handled by one or multiple event handlers. If an event has multiple event handlers, all the event handlers will be executed when the event is fired.

There are three ways to assign event handlers.
1) HTML event handler attributes
2) DOM Level 0 event handlers
3) DOM Level 2 event handlers

<!-- ------------------------------------------------------------------------->



## Relationship between event object and event handler
When the event occurs, the web browser passes an Event object to the event handler
Event object has alot of properties and methods and some of them are given below:

![Alt text](Image2.png)
