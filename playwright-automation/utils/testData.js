function createCustomer(overrides = {}) {
  return {
    firstName: 'Alex',
    lastName: 'Tester',
    postalCode: '700001',
    ...overrides
  };
}

module.exports = { createCustomer };
