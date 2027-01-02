"""Optional end-to-end tests with local files, no published GitHub issues."""
import os
from pathlib import Path
from urllib.parse import urlparse, parse_qs

from playwright.sync_api import sync_playwright


COURSE = (Path(__file__).resolve().parents[1] / "index.html").as_uri()



def check_arena(page):
    cases = {
        "crypto": ["MINT", "K8", "R12"],
        "web": ["MAP", "ATLAS", "LIME"],
        "pwn": ["2F91", "19", "12"],
        "stego": ["ORBIT", "GLOW", "SKY"],
        "forensics": ["F7", "E6", "42"],
        "osint": ["PINE", "B2", "IRIS"],
    }
    assert page.locator("[data-track]").count() == 6
    page.click('[data-tab="7"]')
    assert page.locator("[data-challenge]").count() == 18
    page.select_option("#level", "2")
    assert page.locator("[data-challenge]").count() == 6
    page.check("#only-new")
    page.click("#all-tracks")
    score = 0
    for key, answers in cases.items():
        page.click(f'[data-track="{key}"]')
        assert page.url.endswith("#" + key)
        assert page.locator("[data-challenge]").count() == 3
        cards = page.locator(f'[data-challenge^="{key}-"]')
        assert cards.count() == 3
        cards.first.click()
        for level, answer in enumerate(answers, 1):
            assert "undefined" not in page.inner_text("article")
            assert f"{level*100} XP" in page.inner_text("article small")
            assert page.locator(".steps[open]").count() == 0
            page.locator("#exercise summary").first.click()
            if page.locator("#inspect").count():
                page.click("#inspect")
                page.wait_for_selector("#evidence:not([hidden])")
                assert page.inner_text("#evidence").strip()
                if level == 1:
                    assert page.locator("#evidence").evaluate("e=>e.scrollWidth <= e.clientWidth")
            assert page.locator("dialog").evaluate("e=>e.scrollWidth <= e.clientWidth")
            page.click("#workbench summary")
            page.click("#lab-run")
            page.wait_for_selector("#lab-out:not([hidden])")
            assert page.inner_text("#lab-out").strip()
            assert page.locator("dialog").evaluate("e=>e.scrollWidth<=e.clientWidth")
            data=page.input_value("#lab-data")
            page.fill("#lab-data","<b>TEST</b>")
            page.click("#lab-reset")
            assert page.input_value("#lab-data")==data
            page.click("#workbench summary")
            page.fill("#flag", "wrong")
            page.click("form button")
            assert page.inner_text("#result")
            assert f"· {score} XP" in page.inner_text("#score")
            page.click(".steps summary")
            assert page.locator(".steps li").count() == 2
            page.fill("#flag", answer if level == 2 else "kz{" + answer.lower() + "}")
            page.press("#flag", "Enter")
            score += level * 100
            assert page.locator("#exercise li").count() == 2
            assert f"· {score} XP" in page.inner_text("#score")
            if score == 100:
                page.click("#to-top")
                page.wait_for_selector("#board .empty")
                assert page.locator("#rank-draft").count() == 1
                page.click("#go-ctf")
                page.click('[data-track="crypto"]')
                cards.first.click()
                assert page.locator(".steps[open]").count() == 1
                page.fill("#flag", answer)
                page.click("form button")
                assert "· 100 XP" in page.inner_text("#score")
            page.click("#exercise .primary")
        page.reload()
        assert f"· {score} XP" in page.inner_text("#score")
        assert "600 / 600 XP" in page.inner_text(f'[data-track="{key}"]')
    page.click('[data-tab="7"]')
    page.check("#only-new")
    assert page.locator("[data-challenge]").count() == 0
    page.click("#finish button")
    page.wait_for_selector("#board .empty")
    assert "3600 / 3600 XP" in page.inner_text(".personal-score")
    assert page.locator("#begin-quiz").count() == 0
    page.click(".publish summary")
    link = urlparse(page.get_attribute("#rank-draft", "href"))
    assert link.netloc == "github.com" and link.path == "/rahatzanabek/CyberLearn-KZ/issues/new"
    params = parse_qs(link.query)
    assert params["title"] == ["[CyberLearn CTF] 3600 XP"]
    assert "KZ{" not in params["body"][0]
    entry = dict(state="open", user=dict(type="User", login="Student"), number=2,
                 body=params["body"][0], title=params["title"][0])
    page.route("https://api.github.com/**", lambda r: r.fulfill(json=[entry], headers={"Access-Control-Allow-Origin":"*"}))
    page.click("#reload")
    page.wait_for_selector("#board tbody tr")
    assert "@Student" in page.inner_text("#board")
    assert "#1" in page.inner_text("#my-rank")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.click('[data-tab="2"]')
    assert page.locator(".finished").count() == 6
    page.goto(COURSE + "#osint-map")
    page.wait_for_selector("dialog[open]")
    assert "KZ{B2}" in page.inner_text(".steps")
    page.click("#close")
    assert page.url.endswith("#osint")
    page.click("#all-tracks")
    page.go_back()
    page.wait_for_selector('[data-challenge="osint-map"]')
    assert page.locator("[data-challenge]").count() == 3


def check_course(browser, language, width):
    page = browser.new_page(viewport={"width": width, "height": 820})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("https://api.github.com/**", lambda route: route.fulfill(json=[], headers={"Access-Control-Allow-Origin":"*"}))
    page.set_default_timeout(4000)
    page.goto(COURSE)
    page.select_option("header select", index=language)
    check_arena(page)
    page.click('[data-tab="6"]')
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
    assert "18 / 18" in page.inner_text("#score")
    assert page.locator(".finished").count() == 12
    page.click('[data-tab="3"]')
    assert "12 / 12" in page.inner_text("#score")
    assert page.locator("html").get_attribute("lang") == ["ru", "kk", "en"][language]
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
    page.click("#transfer")
    assert page.input_value("article textarea").startswith("KZ1:")
    assert "KZ{" not in page.input_value("article textarea")
    page.click("#close")
    assert not errors, errors
    page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"), args=["--disable-gpu", "--disable-dev-shm-usage"])
        for lang, size in enumerate([1366, 360, 390]):
            check_course(browser, lang, size)
            print(lang, size, "ok")
        browser.close()
