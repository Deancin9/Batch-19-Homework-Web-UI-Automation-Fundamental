// versi 3
const assert = require("assert");
const { By, until } = require("selenium-webdriver");
const h = require("../helper");

describe("Fitur Login", function () {
  let driver;

  beforeEach(async function () {
    driver = await h.buatDriver();
  });

  afterEach(async function () {
    if (driver) await driver.quit();
  });

  it("berhasil login dengan data valid", async function () {
    await h.bukaDenganLogin(driver, "/add");

    const token = await driver.executeScript("return localStorage.getItem('token')");
    assert.ok(token, "Token tidak tersimpan, login gagal");

    const judul = await driver.wait(until.elementLocated(By.id("add-user-title")), 30000);
    assert.strictEqual(await judul.getText(), "Add Users");
  });

  it("gagal login dengan password salah", async function () {
    await driver.get(h.BASE_URL);
    await driver.wait(until.elementLocated(h.LOGIN.button), 60000);
    await h.isiLogin(driver, h.USER.username, "passwordsalah");

    const toast = await driver.wait(until.elementLocated(h.LOGIN.toast), 30000);
    await driver.wait(until.elementTextContains(toast, "Invalid"), 10000);

    assert.strictEqual(await toast.getText(), "Invalid username or password!");
    assert.strictEqual(await h.formLoginTampil(driver), true);
  });
});