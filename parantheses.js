var isvalied = function (s) {
  var stack = [];
  var map = {
    "(": ")",
    "{": "}",
    "[": "]",
  };
  for (var i = 0; i < s.length; i++) {
    if (map[s[i]]) {
      stack.push(map[s[i]]);
    } else {
      if (stack.pop() !== s[i]) {
        return false;
      }
    }
  }
  return stack.length === 0;
};
console.log(isvalied("()"));
console.log(isvalied("()[]{}"));
console.log(isvalied("(]"));
console.log(isvalied("([)]"));
console.log(isvalied("{[]}"));
