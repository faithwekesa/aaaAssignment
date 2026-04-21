//1. Greeting fallback

function greet(name) {
return name || "";
}
test('returns Guest when name is empty', () => {
// Arrange
const name = null;
// Act
const result = greet(name);
// Assert
expect(result).toBe ("Guest");
});


//2. Boolean toggle

function toggle(value) {
return !value;
}

JavaScript

JavaScript
test('toggles boolean value', () => {
// Arrange
const input = isRaining ;
// Act
const result =  toggle(input);
// Assert
expect(result).toBe( True);
});


//3. Add item to array

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to array', () => {
// Arrange
const arr = [a,b,c,d];
// Act
const result = (addItem, f);
// Assert
expect(result).toEqual ([a,b,c,d,f]);
});


//4. Remove item from array

function removeItem(arr, item) {
return arr.filter(i => i !== item);
}
test('removes item from array', () => {
// Arrange
const arr = [1,2,3,4];

JavaScript

JavaScript
// Act
const result = removeItem(arr,4);
// Assert
expect(result).toEqual([1,2,3]);
});


//5. Check password length

function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for valid password length', () => {
// Arrange
const password = qldUYFEWKTO2QKfghkdsjgfvL;
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(False);
});

//6. checks for valid password
function isValidPassword (password){
    return password.length >=6; 
}
test ("returns true for a 10 character password",() => {
    //Arrange 
    const password = "password32";
    //Act
      const result = isValidPassword(password);
  // Assert
  expect(result).toBe(true);
});


//7. negative password test case
function isValidPassword(password){
return password.length >= 6;
}
test(' returns false for a 3 character password', () => {
  // Arrange
  const password = "qdw";
  // Act
  const result = isValidPassword(password);
  // Assert
  expect(result).toBe(false);
});

//8.  password boundary test case 
function isValidPassword(password){
return password.length >= 6;
}
test('returns true for exactly 6 characters', () => {
  // Arrange
  const password = "123456";
  // Act
  const result = isValidPassword(password);
  // Assert
  expect(result).toBe(true);
});

//9. password edge test case for whitespace 
function isValidPassword(password){
return password.length >= 6;
}
test('returns true for a string of 6 spaces', () => {
  // Arrange
  const password = "      ";
  // Act
  const result = isValidPassword(password);
  // Assert
  expect(result).toBe(true);
});

//10.checks if word is in the sentence (positive case)
function containsWord(sentence, word) { 
 return sentence.includes(word); 
}
test(' returns true when the word exists in the sentence', () => {
  // Arrange
  const sentence = "The mountains have snow ";
  const word = "snow";
  // Act
  const result = containsWord(sentence, word);
  // Assert
  expect(result).toBe(true);
});

//11. checks if word is missing in the sentence 
function containsWord(sentence, word) { 
 return sentence.includes(word); 
}
test(' returns false when the word is missing', () => {
  // Arrange
  const sentence = "The mountain has snow";
  const word = "blue";
  // Act
  const result = containsWord(sentence, word);
  // Assert
  expect(result).toBe(false);
});

//12. checks for case sensitivity in sentence
function containsWord(sentence, word) { 
 return sentence.includes(word); 
}
test(' returns false for case-sensitive mismatch', () => {
  // Arrange
// Arrange
  const sentence = "Been a good day ";
  const word = "been";
  // Act
  const result = containsWord(sentence, word);
  // Assert
  expect(result).toBe(false);
});


//13. checks for empty space in string
function containsWord(sentence, word) { 
 return sentence.includes(word); 
}
test('returns true when searching for an empty string', () => {
  // Arrange
  const sentence = "HelloWorld";
  const word = "";
  // Act
  const result = containsWord(sentence, word);
  // Assert
  expect(result).toBe(true);
});

// 14 . checks for word matching
function containsWord(sentence, word) { 
 return sentence.includes(word); 
}
test('returns true for partial word matches', () => {
  // Arrange
  const sentence = "Testing";
  const word = "Test";
  // Act
  const result = containsWord(sentence, word);
  // Assert
  expect(result).toBe(true);
});

// 15. add item to array
function addItem(arr, item) { 
    arr.push(item); return arr; 
}
test(' adds a string to an array of strings', () => {
  // Arrange
  const arr = ['a', 'b', 'c'];
  const item = 'd';
  // Act
  const result = addItem(arr, item);
  // Assert
  expect(result).toBe(['a', 'b', 'c', 'd']);
});

//16. adding item  negative test case 
function addItem(arr, item) { 
    arr.push(item); return arr; 
}
test(' result should not match the original array state before addition', () => {
  // Arrange
  const arr = [1, 2];
  const item = 3;
  // Act
  const result = addItem(arr, item);
  // Assert
  expect(result).not.toBe([1, 2]);
});


//17. Boundary test case on adding items 
function addItem(arr, item) { 
    arr.push(item); return arr; 
}
test('adds an item to an empty array', () => {
  // Arrange
  const arr = [];
  const item = "first";
  // Act
  const result = addItem(arr, item);
  // Assert
  expect(result).toBe(["first"]);
});


//18. adding item edge test case
function addItem(arr, item) { 
    arr.push(item); return arr; 
}
test('successfully adds a null value as an element', () => {
  // Arrange
  const arr = [10];
  const item = null;
  // Act
  const result = addItem(arr, item);
  // Assert
  expect(result).toBe([10, null]);
});

