/**
 * Centralized test data for users
 * Generates unique emails per run
 */
module.exports = {
  validUser: () => ({
    firstName: 'John',
    lastName: 'Doe',
    phone: '1234567890',
    country: 'Poland',
    email: `user_${Date.now()}@test.com`,
    password: 'Password123!',
    acceptTerms: true
  }),

  invalidUser: () => ({
    firstName: '',
    lastName: '',
    phone: '',
    country: '',
    email: 'invalidEmail',
    password: '123',
    acceptTerms: false
  }),

  edgeCases: {
    unregisteredEmail: `unregistered_${Date.now()}@test.com`,
    missingEmail: '',
    weakPassword: '12345'
  }
};
