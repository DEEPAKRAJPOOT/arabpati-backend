export const getUserDetailsSchema = {
  query: {
    type: 'object',
    properties: { userId: { type: 'number' } },
    required: ['userId']
  }
}
