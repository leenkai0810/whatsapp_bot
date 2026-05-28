const calculatePlans = (fipeValue) => {

  return {
    silver: fipeValue * 0.03,
    gold: fipeValue * 0.05,
    diamond: fipeValue * 0.07,
  };
};

module.exports = {
  calculatePlans,
};