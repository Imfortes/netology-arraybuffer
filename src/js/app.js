// TODO: write your code here
import sum from './basic';
import Magician from './classes/Magician';
import Daemon from './classes/Daemon';
import ArrayBufferConverter from './classes/ArrayBufferConverter';
import { getBuffer } from './utils/getBuffer'

console.log('worked');

console.log(sum([1, 2]));


const m = new Magician('Test');
const d = new Daemon('Test');
console.log(m)
console.log(d)
m.stoned = true;

console.log(m.calculateAttack(3))
console.log(d.calculateAttack(5))
console.log(m)


const converter = new ArrayBufferConverter();
converter.load(getBuffer());
const jsonStr = converter.toString();
const obj = JSON.parse(jsonStr);
console.log(obj.data.user.name);
