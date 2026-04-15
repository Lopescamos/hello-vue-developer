/**
 * Represents
 *
 *
 */



export class Developer {
    #firstMame;
    #lastName;

    constructor(firstMame, lastName) {
        this.#firstMame = firstMame?.trim() || '';
        this.#lastName = lastName?.trim() || '';
    }

    get firstMame() {
        return this.#firstMame;
    }

    get lastName() {
        return this.#lastName;
    }



}