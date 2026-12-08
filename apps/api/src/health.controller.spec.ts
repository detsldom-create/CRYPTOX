import { HealthController } from "./health.controller";

describe("HealthController", () => {
  it("reports the responding API service", () => {
    expect(new HealthController().check()).toEqual({
      status: "ok",
      service: "cryptox-api"
    });
  });
});
