import axiosInstance from "../Api";

class StoreApi {
  api;
  constructor() {
    this.api = axiosInstance;
  }

  async create({ name, currency, storeLink }) {
    return this.api.post("/storefront", { name, currency, storeLink });
  }

  async getAll({ page = 1, limit = 10 }) {
    return this.api.get("/storefronts/all", { page, limit });
  }

  //   async create({ name, currency, storeLink }) {
  //     return this.api.post("/storefront", { name, currency, storeLink });
  //   }
}

const storeApi = new StoreApi();

export default storeApi;
