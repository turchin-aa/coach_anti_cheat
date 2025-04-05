interface User {
  name: string;
  id: number;
}

const user: User = {
  name: 'Jhon',
  id: 0,
};

// union
function getLength(obj: string | string[]): number {
  return obj.length;
}

// приклад юніона коли є методи для одного типу і немає для іншого
function printId(id: number | string) {
  if (typeof id === 'string') {
    // In this branch, id is of type 'string'
    console.log(id.toUpperCase());
  } else {
    // Here, id is of type 'number'
    console.log(id);
  }
}

// Приклад юніона для масиву
function welcomePeople(x: string[] | string) {
  if (Array.isArray(x)) {
    // Here: 'x' is 'string[]'
    console.log('Hello, ' + x.join(' and '));
  } else {
    // Here: 'x' is 'string'
    console.log('Welcome lone traveler ' + x);
  }
}

console.log(user);
console.log(getLength('bob'));

printId(1);
welcomePeople('Artem!');
