import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

// jsdom has no canvas implementation. Stub the 2D context with a no-op whose
// methods all return the stub, so the lock drawing code can run.
beforeAll(() => {
  const noopContext = new Proxy({}, {
    get: (target, prop) => (prop in target ? target[prop] : () => noopContext),
    set: (target, prop, value) => { target[prop] = value; return true; },
  });
  HTMLCanvasElement.prototype.getContext = () => noopContext;
});

it('renders without crashing', () => {
  const div = document.createElement('div');
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});
