require('./test-setup');

const { expect } = require('chai');
const OtherModule = require('../models/other-module');

describe('OtherModule', () => {
  it('exports someFunction returning its greeting', async () => {
    const result = await OtherModule.someFunction();
    expect(result).to.equal('Hello from other-module.js!');
  });
});
