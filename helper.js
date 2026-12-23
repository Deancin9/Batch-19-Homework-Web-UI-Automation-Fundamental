const { Builder, By, until } = require("selenium-webdriver");

const BASE_URL = "https://belajar-bareng.onrender.com";
const USER = { username: "belajarbareng", password: "belajarbareng" };

const LOGIN = {
  page: By.id("login-page"),
  username: By.id("username"),
  password: By.id("password"),
  button: By.id("sign-in-submit"),
  toast: By.css('[data-testid="toast-content"]'),
};

async function buatDriver() {
  return new Builder().forBrowser("chrome").build();
}

async function formLoginTampil(driver) {
  return (await driver.findElements(LOGIN.page)).length > 0;
}

async function isiLogin(driver, username, password) {
  const input = await driver.wait(until.elementLocated(LOGIN.username), 60000);
  await input.clear();
  await input.sendKeys(username);
  const pass = await driver.findElement(LOGIN.password);
  await pass.clear();
  await pass.sendKeys(password);
  await driver.findElement(LOGIN.button).click();
}

async function bukaDenganLogin(driver, path) {
  await driver.get(BASE_URL + path);
  await driver.wait(until.elementLocated(By.css("#app *")), 60000);
  if (await formLoginTampil(driver)) {
    await isiLogin(driver, USER.username, USER.password);
    await driver.wait(async () => !(await formLoginTampil(driver)), 30000);
    await driver.get(BASE_URL + path); // setelah login, buka lagi halaman tujuan
  }
}

async function ambilUsersViaApi() {
  const login = await fetch(BASE_URL + "/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(USER),
  });
  const { token } = await login.json();
  const res = await fetch(BASE_URL + "/api/users", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

module.exports = { ambilUsersViaApi, BASE_URL, USER, LOGIN, buatDriver, formLoginTampil, isiLogin, bukaDenganLogin };
