const { test, expect } = require("@playwright/test");

test("carga el portal y permite navegar por la biblioteca", async ({ page }) => {
  const consoleErrors = [];
  const failedRequests = [];

  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("requestfailed", (request) => {
    failedRequests.push(`${request.url()} - ${request.failure()?.errorText}`);
  });

  await page.goto("/");
  await expect(page).toHaveTitle(/FBF/);
  await expect(page.locator("#home")).toBeVisible();
  await expect(page.getByRole("heading", { name: /Una historia que se juega/i })).toBeVisible();

  await page.getByRole("button", { name: /Biblioteca visual/i }).click();
  await expect(page.locator("#library")).toBeVisible();
  await expect(page.locator(".media-card")).toHaveCount(30);

  await page.getByRole("button", { name: "Diagramas", exact: true }).click();
  await expect(page.locator(".media-card")).toHaveCount(15);
  await page.locator(".media-card-image").first().click();
  await expect(page.locator("#lightbox")).toHaveClass(/open/);
  await page.getByRole("button", { name: "Cerrar" }).click();

  await page.getByRole("button", { name: "Documentos", exact: true }).click();
  await expect(page.locator(".media-card")).toHaveCount(9);

  expect(consoleErrors).toEqual([]);
  expect(failedRequests.filter((request) => !request.includes("fonts.googleapis.com"))).toEqual([]);
});

test("la navegación móvil abre y cierra el menú", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.getByRole("button", { name: "Abrir menú" }).click();
  await expect(page.locator("#sidebar")).toHaveClass(/open/);
  await page.getByRole("button", { name: "Selecciones", exact: true }).click();
  await expect(page.locator("#teams")).toBeVisible();
  await expect(page.locator("#sidebar")).not.toHaveClass(/open/);
});

test("una sección enlazada directamente inicia en la parte superior", async ({ page }) => {
  await page.goto("/#library");
  await expect(page.locator("#library")).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("el análisis estructurado muestra sus modelos y apartados", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Análisis Estructurado" }).click();
  await page.getByRole("button", { name: "Modelo Ambiental" }).click();
  await page.getByRole("button", { name: "Diagrama de Contexto", exact: true }).click();

  await expect(page.locator("#analysis")).toBeVisible();
  await expect(page.locator("#diagrama-contexto")).toBeVisible();
  await expect(page).toHaveURL(/#analysis\/diagrama-contexto$/);

  await page.getByRole("button", { name: "Modelo de Comportamiento" }).click();
  await page.getByRole("button", { name: "DFD Nivel 1", exact: true }).click();
  await expect(page.locator("#dfd-nivel-1")).toBeVisible();
  await expect(page).toHaveURL(/#analysis\/dfd-nivel-1$/);
});

test("la documentación fusionada incluye marco teórico y objetos", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Marco Teórico" }).click();
  await page.getByRole("button", { name: "Árbol de problema", exact: true }).click();
  await expect(page.locator("#arbol-problema")).toBeVisible();
  await expect(page.locator("#arbol-problema img")).toHaveAttribute("src", /arbol-problemas\.png$/);

  await page.getByRole("button", { name: "Orientado a Objetos" }).click();
  await page.getByRole("button", { name: "Diccionario de clases", exact: true }).click();
  await expect(page.locator("#diccionario-clases")).toBeVisible();
  await expect(page.locator(".dictionary-sheet")).toHaveCount(8);
  await expect(page.locator("#relaciones-clases .relationship-sheet")).toHaveCount(1);
});

test("multimedia muestra el video compartido desde Google Drive", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Multimedia", exact: true }).click();

  await expect(page.locator("#media")).toBeVisible();
  await expect(page.locator("#media iframe")).toHaveAttribute(
    "src",
    "https://drive.google.com/file/d/1iV-CqoQL7ZnHcEf84qnNchmaU4l_a1nn/preview"
  );
  await expect(page.getByRole("link", { name: /Abrir en Drive/i })).toHaveAttribute(
    "href",
    /1iV-CqoQL7ZnHcEf84qnNchmaU4l_a1nn/
  );
});
