export default {
  routes: [
    {
      method: 'POST',
      path: '/sleptuves-uzklausa',
      handler: 'sleptuves-submission.submit',
      config: {
        auth: false,
      },
    },
  ],
};
