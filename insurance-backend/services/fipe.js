const axios = require("axios");

const BASE_URL = "https://parallelum.com.br/fipe/api/v1";

const getBrands = async () => {
  const response = await axios.get(
    `${BASE_URL}/carros/marcas`
  );

  return response.data;
};

const getModels = async (brandId) => {
  const response = await axios.get(
    `${BASE_URL}/carros/marcas/${brandId}/modelos`
  );

  return response.data;
};

const getYears = async (brandId, modelId) => {
  const response = await axios.get(
    `${BASE_URL}/carros/marcas/${brandId}/modelos/${modelId}/anos`
  );

  return response.data;
};

const getCarPrice = async (
  brandId,
  modelId,
  yearId
) => {

  const response = await axios.get(
    `${BASE_URL}/carros/marcas/${brandId}/modelos/${modelId}/anos/${yearId}`
  );

  return response.data;
};

const searchVehicle = async (vehicleName) => {

  // SIMPLE MVP MOCK

  return 100000;
};

module.exports = {
  getBrands,
  getModels,
  getYears,
  getCarPrice,
  searchVehicle,
};