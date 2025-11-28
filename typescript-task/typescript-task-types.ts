// 1. Cover the following code with types

function addNumbers(a: number, b: number): number {
	return a + b;
}

function multiplyNumbers(a: number, b: number): number {
	return a * b;
}

function findLargest(numbers: number[]): number {
	let largest: number = -Infinity;

	for (let i = 0; i < numbers.length; i++) {
		if (numbers[i] > largest) {
			largest = numbers[i];
		}
	}

	return largest;
}

function getLetterCount(str: string): Record<string, number> {
	let letterCount: Record<string, number> = {};

	for (let i = 0; i < str.length; i++) {
		let letter = str[i].toLowerCase();
		if (letterCount[letter]) {
			letterCount[letter]++;
		} else {
			letterCount[letter] = 1;
		}
	}

	return letterCount;
}

const myNumber: number = 42;
const myString: string = "Hello, TypeScript!";
const myBoolean: boolean = true;
const myArray: number[] = [1, 2, 3, 4, 5];
const myObject: { name: string; age: number } = { name: "John Doe", age: 30 };

let myAny: any = 42;
myAny = "Hello, TypeScript!";
myAny = { name: "Jane Doe", age: 25 };

/* ******************************************************************************************************************************** */

function linearSearch(array: number[], target: number): number {
	for (let i = 0; i < array.length; i++) {
		if (array[i] === target) {
			return i;
		}
	}
	return -1;
}

function binarySearch(array: number[], target: number): number {
	let left = 0;
	let right = array.length - 1;

	while (left <= right) {
		let mid = Math.floor((left + right) / 2);
		if (array[mid] === target) {
			return mid;
		} else if (array[mid] < target) {
			left = mid + 1;
		} else {
			right = mid - 1;
		}
	}

	return -1;
}

class GraphNode {
	value: number;
	children: GraphNode[];

	constructor(value: number) {
		this.value = value;
		this.children = [];
	}

	addChild(node: GraphNode): void {
		this.children.push(node);
	}
}

function depthFirstSearch(
	root: GraphNode,
	target: number
): GraphNode | null {
	let stack: GraphNode[] = [root];

	while (stack.length > 0) {
		let node = stack.pop()!;
		if (node.value === target) {
			return node;
		}
		for (let i = node.children.length - 1; i >= 0; i--) {
			stack.push(node.children[i]);
		}
	}

	return null;
}

let root = new GraphNode(1);
let child1 = new GraphNode(2);
let child2 = new GraphNode(3);
let grandchild1 = new GraphNode(4);
let grandchild2 = new GraphNode(5);

/* ******************************************************************************************************************************** */

// 2. Cover the following code with types. Each class should implement an interface

interface IBurger {
	patty?: string;
	cheese?: string;
	sauce?: string;
	toppings?: string[];
}

interface IBurgerBuilder {
	addPatty(type: string): IBurgerBuilder;
	addCheese(type: string): IBurgerBuilder;
	addSauce(type: string): IBurgerBuilder;
	addToppings(toppings: string[]): IBurgerBuilder;
	build(): Burger;
}

class BurgerBuilder implements IBurgerBuilder {
	burger: IBurger;

	constructor() {
		this.burger = {};
	}

	addPatty(type: string): IBurgerBuilder {
		this.burger.patty = type;
		return this;
	}

	addCheese(type: string): IBurgerBuilder {
		this.burger.cheese = type;
		return this;
	}

	addSauce(type: string): IBurgerBuilder {
		this.burger.sauce = type;
		return this;
	}

	addToppings(toppings: string[]): IBurgerBuilder {
		this.burger.toppings = toppings;
		return this;
	}

	build(): Burger {
		return new Burger(this.burger);
	}
}

class Burger implements IBurger {
	patty?: string;
	cheese?: string;
	sauce?: string;
	toppings?: string[];

	constructor(burger: IBurger) {
		this.patty = burger.patty;
		this.cheese = burger.cheese;
		this.sauce = burger.sauce;
		this.toppings = burger.toppings;
	}

	describe(): string {
		let description = `Burger with ${this.patty} patty, `;
		if (this.cheese) description += `${this.cheese} cheese, `;
		if (this.sauce) description += `${this.sauce} sauce, `;
		if (this.toppings)
			description += `${this.toppings.join(", ")} toppings`;
		return description;
	}
}

let burger = new BurgerBuilder()
	.addPatty("beef")
	.addCheese("cheddar")
	.addSauce("ketchup")
	.addToppings(["lettuce", "tomato"])
	.build();

console.log(burger.describe());

/* ******************************************************************************************************************************** */

interface IPerson {
	name: string;
	age: number;
	introduce(): void;
	celebrateBirthday(): void;
}

class Person implements IPerson {
	name: string;
	age: number;

	constructor(name: string, age: number) {
		this.name = name;
		this.age = age;
	}

	introduce(): void {
		console.log(
			`Hi, my name is ${this.name} and I'm ${this.age} years old.`
		);
	}

	celebrateBirthday(): void {
		this.age++;
		console.log(
			`Happy birthday, ${this.name}! You are now ${this.age} years old.`
		);
	}
}

/* ******************************************************************************************************************************** */

interface IBankAccount {
	owner: string;
	balance: number;
	deposit(amount: number): void;
	withdraw(amount: number): void;
}

class BankAccount implements IBankAccount {
	owner: string;
	balance: number;

	constructor(owner: string, balance: number) {
		this.owner = owner;
		this.balance = balance;
	}

	deposit(amount: number): void {
		this.balance += amount;
		console.log(
			`${amount} deposited. Current balance is ${this.balance}.`
		);
	}

	withdraw(amount: number): void {
		if (amount > this.balance) {
			console.log(
				`Insufficient funds. Current balance is ${this.balance}.`
			);
		} else {
			this.balance -= amount;
			console.log(
				`${amount} withdrawn. Current balance is ${this.balance}.`
			);
		}
	}
}

/* ******************************************************************************************************************************** */

interface IRectangle {
	width: number;
	height: number;
	readonly area: number;
	readonly perimeter: number;
}

class Rectangle implements IRectangle {
	width: number;
	height: number;

	constructor(width: number, height: number) {
		this.width = width;
		this.height = height;
	}

	get area(): number {
		return this.width * this.height;
	}

	get perimeter(): number {
		return 2 * (this.width + this.height);
	}
}

/* ******************************************************************************************************************************** */

interface ITodoList {
	tasks: string[];
	addTask(task: string): void;
	removeTask(task: string): void;
}

class TodoList implements ITodoList {
	tasks: string[];

	constructor() {
		this.tasks = [];
	}

	addTask(task: string): void {
		this.tasks.push(task);
		console.log(
			`Task "${task}" added. Total tasks: ${this.tasks.length}.`
		);
	}

	removeTask(task: string): void {
		let index = this.tasks.indexOf(task);
		if (index === -1) {
			console.log(`Task "${task}" not found.`);
		} else {
			this.tasks.splice(index, 1);
			console.log(
				`Task "${task}" removed. Total tasks: ${this.tasks.length}.`
			);
		}
	}
}

/* ******************************************************************************************************************************** */

interface IBook {
	id: number;
	title: string;
	author: string;
	publishedYear: number;
}

class Book implements IBook {
	id: number;
	title: string;
	author: string;
	publishedYear: number;

	constructor(
		id: number,
		title: string,
		author: string,
		publishedYear: number
	) {
		this.id = id;
		this.title = title;
		this.author = author;
		this.publishedYear = publishedYear;
	}
}

interface IBookCollection {
	books: IBook[];
	fetchData(): Promise<void>;
	logBooks(): void;
	findBookById(id: number): IBook | undefined;
	addBook(book: IBook): void;
	removeBookById(id: number): void;
}

class BookCollection implements IBookCollection {
	books: IBook[];

	constructor() {
		this.books = [];
	}

	async fetchData(): Promise<void> {
		const response: Response = await fetch(
			"https://my-book-api.com/books"
		);
		const data: any[] = await response.json();

		this.books = data.map(
			(book: any) =>
				new Book(book.id, book.title, book.author, book.publishedYear)
		);
	}

	logBooks(): void {
		console.log(this.books);
	}

	findBookById(id: number): IBook | undefined {
		return this.books.find((book) => book.id === id);
	}

	addBook(book: IBook): void {
		this.books.push(book);
	}

	removeBookById(id: number): void {
		this.books = this.books.filter((book) => book.id !== id);
	}
}
