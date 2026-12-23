const assert = require("assert");
const { By, until } = require("selenium-webdriver");
const h = require("../helper");

const FORM = {
  name: By.id("add-username"),
  age: By.id("add-user-age"),
  submit: By.id("submit-new-user"),
  list: By.id("add-user-list-button"),
};

describe("Fitur Add User", function () {
  let driver;

  before(async function () {
    driver = await h.buatDriver();
  });

  after(async function () {
    if (driver) await driver.quit();
  });

  it("berhasil menambah user baru", async function () {
    const huruf = "abcdefghijklmnopqrstuvwxyz";
const acak = Array.from({ length: 6 }, () => huruf[Math.floor(Math.random() * 26)]);
const nama = "QA" + acak.join("");
    const umur = 25;
    await h.bukaDenganLogin(driver, "/add");

    const inputNama = await driver.wait(until.elementLocated(FORM.name), 30000);
    await inputNama.sendKeys(nama);
    await driver.findElement(FORM.age).sendKeys(String(umur));
    const tombol = await driver.findElement(FORM.submit);
    await driver.wait(until.elementIsEnabled(tombol), 10000);
    await tombol.click();


    const pesan = await driver.wait(async () => {
      const toast = await driver.findElements(h.LOGIN.toast);
      return toast.length ? await toast[0].getText() : "";
    }, 30000);
    console.log("      Notifikasi:", pesan);

  
    const { status, users } = await h.ambilUsersViaApi();
    assert.strictEqual(status, 200);
    const userBaru = users.find((u) => u.username === nama);
    assert.ok(userBaru, "User tidak tersimpan. Notifikasi: " + pesan);
    assert.strictEqual(Number(userBaru.age), umur);

  
    await driver.findElement(FORM.list).click();
    const body = await driver.findElement(By.css("body"));
    await driver.wait(until.elementTextContains(body, nama), 30000);
    assert.ok((await body.getText()).includes(nama));
  });
});