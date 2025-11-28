enum AnimalType {
    Dog = 0,
    Cat = 1,
    Bird = 2,
    Fish = 3
}

function makeAnimalSound(type: AnimalType) {
    switch (type) {
        case AnimalType.Dog:
            console.log('Woof!');
            break;
        case AnimalType.Cat:
            console.log('Meow!');
            break;
        case AnimalType.Bird:
            console.log('Chirp!');
            break;
        case AnimalType.Fish:
            console.log('Blub!');
            break;
        default:
            console.log('Unknown animal type');
            break;
    }
}

type Pet = {
    name: string;
    age: number;
    type: AnimalType;
};

function getPetDescription(pet: Pet) {
    const animal = AnimalType[pet.type];
    return `${pet.name} is a ${animal.toLowerCase()} that is ${pet.age} years old.`;
}

const myPet: Pet = {
    name: 'Fluffy',
    age: 5,
    type: AnimalType.Cat,
};

console.log(getPetDescription(myPet));

interface PetOwner {
    name: string;
    age: number;
    pets: Pet[];
}

function getPetOwnerDescription(owner: PetOwner) {
    const pets = owner.pets.map((pet) => {
        const animal = AnimalType[pet.type];
        return `${pet.name} the ${animal.toLowerCase()}`;
    });
    return `${owner.name} is ${owner.age} years old and has ${pets.length} pets: ${pets.join(', ')}.`;
}

const myPetOwner: PetOwner = {
    name: 'John Doe',
    age: 30,
    pets: [
        { name: 'Fluffy', age: 5, type: AnimalType.Cat },
        { name: 'Spot', age: 3, type: AnimalType.Dog },
    ],
};

console.log(getPetOwnerDescription(myPetOwner));

function mapPetNames<T extends { name: string }>(pets: T[]): string[] {
    return pets.map(p => p.name);
}

const myPets = [
    { name: 'Max', age: 3, type: AnimalType.Dog },
    { name: 'Fluffy', age: 1, type: AnimalType.Cat },
    { name: 'Tweety', age: 2, type: AnimalType.Bird },
];

const petNames = mapPetNames(myPets);
console.log(petNames);

function print<T>(arg: T): void {
    console.log(arg);
}

print('hello');
print(42);
print(true);

function firstElement<T>(arr: T[]): T {
    return arr[0];
}

const numbers = [1, 2, 3, 4, 5];
const firstNumber = firstElement(numbers);

const strings = ['apple', 'banana', 'orange'];
const firstString = firstElement(strings);

type Pair<T, U> = {
    first: T;
    second: U;
};

let pair1: Pair<string, number> = { first: 'one', second: 1 };
let pair2: Pair<() => void, any[]> = { first: () => {}, second: [] };
let pair3: Pair<boolean, { x: number }> = { first: true, second: { x: 1 } };

function log(value: any, context: ClassMethodDecoratorContext) {
    return function (...args: any[]) {
        console.log(`Calling ${String(context.name)} with arguments:`, args);
        const result = value.apply(this, args);
        console.log(`Result: ${result}`);
        return result;
    };
}

class MyClass {
    @log
    myMethod(arg1: number, arg2: number) {
        return arg1 + arg2;
    }
}

const myObj = new MyClass();
myObj.myMethod(2, 3);

type Constructor<T = {}> = new (...args: any[]) => T;

function Playable<TBase extends Constructor>(Base: TBase) {
    return class extends Base {
        duration = 0;
        currentTime = 0;

        play() {
            console.log("Playing...");
        }
        pause() {
            console.log("Paused.");
        }
        stop() {
            this.currentTime = 0;
            console.log("Stopped.");
        }
        getDuration() {
            return this.duration;
        }
        getCurrentTime() {
            return this.currentTime;
        }
    };
}

class RegularVideo {
    constructor(public title: string, public url: string) {}
}

class PremiumVideo {
    constructor(public title: string, public url: string) {}
}

class LiveVideo {
    constructor(public title: string, public url: string) {}
}

const PlayableRegularVideo = Playable(RegularVideo);
const PlayablePremiumVideo = Playable(PremiumVideo);
const PlayableLiveVideo = Playable(LiveVideo);

const video1 = new PlayableRegularVideo("Title1", "url1");
video1.play();

type MyType = {
	name: string,
	age: number,
	isStudent: boolean,
	hobbies: string[],
	address: {
		street: string,
		city: string,
		country: string,
	},
	email?: string,
	job?: {
		title: string,
		company: string,
		salary: number,
	},
	phoneNumbers: Map<string, string>,
	birthday: Date,
};

type MyTypeOptional = Partial<MyType>;
type MyTypeRequired = Required<MyType>;
type MyTypeReadonly = Readonly<MyType>;
type MyTypePicked = Pick<MyType, "name" | "age" | "isStudent" | "hobbies">;
type MyTypeOmitted = Omit<MyType, "job" | "phoneNumbers" | "birthday">;
type MyTypeKeys = keyof MyType;
