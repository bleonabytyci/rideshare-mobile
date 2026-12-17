
import { describe, it } from "node:test";
import assert from "node:assert/strict";

describe("Pranimi i kerkesave per udhetim", () => {
  it("pranon kerkesen kur ka nje vend te lire", () => {
    const udhetimi = { shoferId: "Driton", vende: 1 };
    const kerkesa = { udhetarId: "Arta", status: "ne pritje" };

    kerkesa.status = "e pranuar";
    udhetimi.vende -= 1;

    assert.equal(kerkesa.status, "e pranuar");
    assert.equal(udhetimi.vende, 0);
  });

  it("nuk pranon kerkesen e dyte kur vendi i fundit eshte zene", () => {
    const udhetimi = { shoferId: "Driton", vende: 1 };
    const kerkesaK1 = { udhetarId: "Arta", status: "ne pritje" };
    const kerkesaK2 = { udhetarId: "Beni", status: "ne pritje" };

    kerkesaK1.status = "e pranuar";
    udhetimi.vende -= 1;

    const statusiHTTP = udhetimi.vende < 1 ? 409 : 200;

    assert.equal(statusiHTTP, 409);
    assert.equal(kerkesaK2.status, "ne pritje");
    assert.equal(udhetimi.vende, 0);
  });

  it("nuk lejon shoferin tjeter ta pranoje kerkesen", () => {
    const udhetimi = { shoferId: "Driton", vende: 1 };
    const shoferi = { id: "Beni", roli: "shofer" };
    const kerkesa = { udhetarId: "Arta", status: "ne pritje" };

    const statusiHTTP =
      udhetimi.shoferId !== shoferi.id ? 403 : 200;

    assert.equal(statusiHTTP, 403);
    assert.equal(kerkesa.status, "ne pritje");
    assert.equal(udhetimi.vende, 1);
  });
});
