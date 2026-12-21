"""Smoke tests for a local Next build. Run python tests/storefront.py with Playwright + Chromium."""
from os import getenv
from urllib.parse import unquote
from playwright.sync_api import sync_playwright, expect

with sync_playwright() as api:
    browser = api.chromium.launch(executable_path=getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 320, "height": 568}, reduced_motion="reduce")
    page.set_default_timeout(6000)
    base = "http://127.0.0.1:" + getenv("PORT", "3000")
    page.goto(base)
    expect(page.locator("#colecao article")).to_have_count(12)
    page.get_by_role("button", name="Abrir menu").click()
    page.locator("dialog").get_by_text("Buscar peça").click()
    search = page.locator("#busca")
    expect(search).to_be_focused()
    for term, product, color in [
        ("legging preta", "legging-feminina", "Preto"),
        ("boné branco", "bone-ferg", "Branco"),
        ("faixa branca", "faixa-cabelo-ferg", "Branco"),
        ("camiseta bege", "camiseta-recortes", "Bege"),
    ]:
        search.fill(term)
        card = page.locator("#colecao article").first
        expect(card).to_have_id("card-" + product)
        expect(card.locator("a")).to_have_attribute("href", "/produto/" + product + "?cor=" + color)

    card.locator("a").click()
    page.locator(".quick button").click()
    expect(page.locator("#add")).to_be_in_viewport(ratio=1)
    page.get_by_role("button", name="P", exact=True).click()
    page.get_by_role("button", name="Guia de medidas").click()
    page.keyboard.press("Escape")
    expect(page.locator("#tamanhos [aria-pressed=true]")).to_have_text("P")
    page.locator("#add").click()
    bag = page.locator("dialog")
    bag.get_by_text("Editar opções").click()
    bag.get_by_label("Cor", exact=True).select_option(label="Branco")
    bag.get_by_label("Tamanho", exact=True).select_option(label="G")
    expect(bag.locator("a.cta")).to_have_count(0)
    bag.get_by_text("Salvar alterações").click()
    link = unquote(bag.locator("a.cta").get_attribute("href"))
    assert "Branco · Tam. G" in link and "Bege · Tam. P" not in link
    assert "Branco" in bag.locator("img").first.get_attribute("alt")
    page.keyboard.press("Escape")
    page.goto(base + "/produto/conjunto-top-legging")
    page.get_by_role("button", name="M", exact=True).click()
    page.locator("#add").click()
    message = unquote(bag.locator("a.cta").get_attribute("href"))
    assert "Preço a confirmar" in message and "145,00" in message
    assert "Subtotal dos itens com preço confirmado" in message
    browser.close()
