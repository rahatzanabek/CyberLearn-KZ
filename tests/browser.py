"""Optional end-to-end tests with local files, no published GitHub issues."""
from pathlib import Path

from playwright.sync_api import sync_playwright


COURSE = (Path(__file__).resolve().parents[1] / "index.html").as_uri()


def check_course(browser, language, width):
    page = browser.new_page(viewport={"width": width, "height": 820})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("https://api.github.com/**", lambda route: route.fulfill(json=[], headers={"Access-Control-Allow-Origin":"*"}))
    page.goto(COURSE)
    page.select_option("select", index=language)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert page.locator(".subject").count() == 6
    page.click("#author")
    assert "@rahatzanabek" in page.inner_text("article")
    page.click("#close")
    page.click('[data-tab="4"]')
    page.locator(".subject").first.click()
    assert page.locator("video").get_attribute("src").split("?")[0] == "media/1-" + ["ru", "kk", "en"][language] + ".mp4"
    page.click(".script summary")
    assert page.locator(".script li").count() == 4
    page.click("#movie-lab")
    assert "CTF / 01" in page.inner_text("article")
    page.click("#close")
    for i, answer in enumerate([1, 2, 0, "B", "104", "NOTE", 1, 2, 0, "A2", "R4", "24"]):
        if i % 3 == 0:
            page.reload()
            assert f"{i} / 12" in page.inner_text("#score")
            assert page.locator(".up-next").get_attribute("data-task") == str(i)
            page.click("#start")
        assert page.evaluate("document.querySelector('dialog').scrollWidth <= document.querySelector('dialog').clientWidth")
        if isinstance(answer, int):
            buttons = page.locator("#exercise button")
            buttons.nth((answer + 1) % 3).click()
            assert page.inner_text("#result")
            buttons.nth(answer).click()
        else:
            page.click("summary")
            page.fill("input", "wrong")
            page.click("form button")
            assert page.inner_text("#result")
            page.fill("input", "KZ{" + answer + "}")
            page.click("form button")
        page.click("#exercise .primary")
    page.reload()
    assert "12 / 12" in page.inner_text("#score")
    assert page.locator(".finished").count() == 6
    assert page.locator("html").get_attribute("lang") == ["ru", "kk", "en"][language]
    page.click("#finish button")
    page.wait_for_selector("#board .empty")
    page.click("#begin-quiz")
    for _ in range(6):
        page.locator("#answers button").first.click()
        page.wait_for_selector(".correct-answer")
        page.click("#advance")
    page.click("#return-top")
    page.wait_for_selector("#rank-draft")
    assert page.locator("#rank-draft").get_attribute("href").startswith("https://github.com/rahatzanabek/CyberLearn-KZ/issues/new?")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.goto(COURSE + "#ctf-5")
    page.wait_for_selector("dialog[open]")
    assert "CTF / 05" in page.inner_text("article")
    page.click("#feedback-toggle")
    page.click("#copy-feedback")
    assert page.inner_text("#response")
    page.fill("#comment-text", "Review #5")
    page.click("#copy-feedback")
    page.wait_for_selector("#response:not(:empty)")
    page.press("#comment-text", "Escape")
    page.click("#comment")
    assert page.input_value("#comment-text") == ""
    assert not errors, errors
    page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for lang, size in enumerate([1366, 360, 390]):
            check_course(browser, lang, size)
            print(lang, size, "ok")
        browser.close()
