import asyncio, os, sys
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = await b.new_page(viewport={'width': 1280, 'height': 720})
        for v in ('a', 'b'):
            await pg.goto(f'file://{os.path.join(HERE, "thumb.html")}?v={v}')
            await pg.wait_for_timeout(800)
            await pg.screenshot(path=f'out/thumb_{v}.png')
        await b.close()
asyncio.run(main())
