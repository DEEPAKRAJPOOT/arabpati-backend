export const updateUserDetailsSchema = {
  body: {
    type: 'object',
    properties: {
      userId: { type: 'number' },
      dateOfBirth: { type: ['string', 'null'] }
      // user: { type: 'object' },
      // firstName: { type: ['string', 'null'], maxLength: 50, minLength: 3 },
      // lastName: { type: ['string', 'null'], maxLength: 50 },
      // phone: { type: ['string', 'null'], pattern: '^[0-9]{0,12}$' },
      // phoneCode: { type: ['string', 'null'], minLength: 2, maxLength: 5, pattern: '^[+][0-9]+$' },
      // gender: {
      //   enum: ['Female', 'Male', 'F', 'M', 'Not to say', 'Other', 'null']
      // },
      // username: { type: ['string', 'null'], pattern: '^[A-Za-z][A-Za-z0-9_]{2,49}$' },
      // countryCode: { type: ['string', 'null'], minLength: 2, maxLength: 8 }
    },
    required: ['userId', 'dateOfBirth']
  }
}
