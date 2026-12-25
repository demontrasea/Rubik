importScripts('cube.js', 'solve.js');
Cube.initSolver();
postMessage({ ready: true });
onmessage = ({ data }) => postMessage({ key: data, moves: Cube.fromString(data).solve() });
