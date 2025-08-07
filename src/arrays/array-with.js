const state = [
    {
        id: 1,
        name: "Batman",
    },
    {
        id: 2,
        name: "Superman",
    },
    {
        id: 3,
        name: "Flash",
    },
    {
        id: 4,
        name: "Aquaman",
    },
];

const index = 1;
const newName = "Wonder Woman";

/*const newState = state.map((hero, i) => {
    if (i === index) {
        return { ...hero, name: newName };
    }

    return { ...hero };
});*/

const newState = state.with(index, {
    ...state.at(index),
    name: newName,
});

state[0].name = "Dark Knight";

console.table(newState);

console.log('Last Hero:', newState.at(-1));
