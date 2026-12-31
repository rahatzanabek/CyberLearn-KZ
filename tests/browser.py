"""Run the whole course, including a reload after all three lessons."""
from pathlib import Path

from playwright.sync_api import sync_playwright


def check_course(browser, language, width):
    page = browser.new_page(viewport={"width": width, "height": 820})
    page.goto((Path(__file__).resolve().parents[1] / "index.html").as_uri())
    page.select_option("select", index=language)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.click("#intro button")

    for index, answer in enumerate([1, 2, 0]):
        buttons = page.locator("#exercise button")
        buttons.nth((answer + 1) % 3).click()
        assert page.inner_text("output")
        buttons.nth(answer).click()
        if index < 2:
            page.click("#exercise .primary")

    page.reload()
    assert "3 / 6" in page.inner_text("#score")
    assert page.locator("nav button").nth(1).get_attribute("aria-pressed") == "true"
    assert page.locator(".up-next").get_attribute("data-task") == "3"
    page.click("#intro button")
    assert "CTF / 01" in page.inner_text("article")

    for flag in ["B", "104", "NOTE"]:
        page.click("summary")
        page.fill("input", "wrong")
        page.click("form button")
        assert page.inner_text("output")
        page.fill("input", "KZ{" + flag + "}")
        page.click("form button")
        page.click("#exercise .primary")

    page.reload()
    assert "6 / 6" in page.inner_text("#score")
    assert all(s.startswith("✓") for s in page.locator(".card > span:last-child").all_text_contents())
    assert page.locator("html").get_attribute("lang") == ["ru", "kk", "en"][language]
    page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for lang, size in enumerate([1366, 360, 390]):
            check_course(browser, lang, size)
            print(lang, size, "ok")
        browser.close()
