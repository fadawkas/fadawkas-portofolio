/* global document, innerWidth, scrollY */
// Dependency-free browser checks. Supply a Playwright Page and a running preview URL.
// Example from a Playwright fixture: await checkPortfolio(page, 'http://localhost:4173');
export async function checkPortfolio(page, baseURL = 'http://localhost:4173') {
  const checks = [];
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
    checks.push(message);
  };

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(baseURL);
  await page.evaluate(() => globalThis.localStorage.setItem('theme', 'dark'));
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  const cursorGrid = page.locator('#home .cursor-grid');
  const gridCells = cursorGrid.locator('.cursor-grid__cell');
  const gridBounds = await cursorGrid.boundingBox();
  const heroBounds = await page.locator('#home').boundingBox();
  const summaryBounds = await page.locator('#home').getByRole('heading', { name: 'AI Engineering' }).boundingBox();
  assert(gridBounds.x === heroBounds.x && gridBounds.width === heroBounds.width
    && gridBounds.y + gridBounds.height < summaryBounds.y, 'The grid spans the hero intro without covering the skills summary');
  await page.locator('#home h1').hover();
  assert(await cursorGrid.isVisible() && await gridCells.count() === 0, 'Reduced motion keeps the hero grid static');

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.waitForTimeout(100);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `No horizontal overflow at ${width}px`);
  }

  await page.keyboard.press('Tab');
  assert(await page.evaluate(() => document.activeElement.textContent === 'Skip to content'), 'Skip link is first keyboard stop');
  await page.keyboard.press('Enter');
  assert(await page.evaluate(() => document.activeElement.id === 'main-content'), 'Skip link moves focus to main');

  await page.getByRole('button', { name: 'View Projects', exact: false }).click();
  const immediateY = await page.evaluate(() => scrollY);
  await page.waitForTimeout(120);
  assert(immediateY > 0 && Math.abs(await page.evaluate(() => scrollY) - immediateY) < 2, 'Reduced-motion hero navigation is immediate');
  const showcase = page.getByRole('region', { name: 'Project showcase' });
  const title = showcase.getByRole('heading', { level: 3 });
  const next = showcase.getByRole('button', { name: 'Next project', exact: true });
  const previous = showcase.getByRole('button', { name: 'Previous project', exact: true });
  const flagship = 'Agentic AI Voice Helpline';
  const middyTitle = 'Meeting Point Algorithm Website';
  const dottieTitle = 'Cycle Tracker Website';
  const expectedTitles = [flagship, 'RAG-Based Criminal Law Consultation', 'AI Interview Training Platform',
    'Real-Time Infrastructure Monitoring', middyTitle, 'ML-Based Phishing Detection',
    'NLP Fitness Recommendation System', 'ML-Based Flood Prediction', dottieTitle];
  assert(await title.innerText() === flagship, 'Voice helpline is the flagship project');
  assert(await showcase.getByRole('link', { name: /^GitHub:/ }).getAttribute('href') === 'https://github.com/fadawkas/agentic-ai-helpline', 'Flagship links to its repository');
  await previous.focus();
  await page.keyboard.press('ArrowLeft');
  assert(await title.innerText() === dottieTitle, 'Left arrow wraps to the last project');
  await page.keyboard.press('ArrowRight');
  assert(await title.innerText() === flagship, 'Right arrow wraps back to the flagship');
  assert(await previous.evaluate((element) => element === element.ownerDocument.activeElement), 'Keyboard navigation preserves control focus');
  for (const [neighbor, returnArrow] of [[dottieTitle, next], [expectedTitles[1], previous]]) {
    const preview = showcase.getByRole('button', { name: `Show ${neighbor}`, exact: true });
    await preview.hover();
    await page.waitForFunction((button) => {
      const style = globalThis.getComputedStyle(button.parentElement);
      return style.boxShadow !== 'none' && style.opacity === '1';
    }, await preview.elementHandle());
    assert(await title.innerText() === flagship, `Hover highlights ${neighbor} without centering it`);
    assert(await preview.evaluate((button) => button.closest('.project-showcase-stage').scrollLeft === 0), 'Hovering a neighboring preview does not scroll the stage');
    await preview.click();
    assert(await title.innerText() === neighbor, `Clicking ${neighbor} centers it`);
    assert(await page.getByRole('dialog').count() === 0, 'Clicking a side photo does not open the case study');
    await returnArrow.click();
  }

  const photoButton = (name) => showcase.getByRole('button', { name: `Open case study: ${name}`, exact: true });
  const photoDialog = page.getByRole('dialog');
  await photoButton(flagship).click();
  assert(await photoDialog.getByRole('heading', { name: flagship, exact: true }).isVisible(), 'Clicking the centered photo opens its case study');
  await page.keyboard.press('Escape');
  await photoDialog.waitFor({ state: 'detached' });
  assert(await photoButton(flagship).evaluate((button) => button === button.ownerDocument.activeElement), 'Closing the case study returns focus to the photo');
  await page.keyboard.press('ArrowRight');
  assert(await photoButton(expectedTitles[1]).evaluate((button) => button === button.ownerDocument.activeElement), 'Arrow navigation moves focus to the newly centered photo');
  await page.keyboard.press('Enter');
  assert(await photoDialog.getByRole('heading', { name: expectedTitles[1], exact: true }).isVisible(), 'Enter opens the newly centered case study');
  await page.keyboard.press('Escape');
  await photoDialog.waitFor({ state: 'detached' });
  await previous.click();

  for (let index = 0; index < expectedTitles.length; index++) {
    assert(await title.innerText() === expectedTitles[index], `Project ${index + 1} appears in the original order`);
    assert(await showcase.locator('[aria-live] [aria-hidden]').innerText() === `${String(index + 1).padStart(2, '0')} / ${String(expectedTitles.length).padStart(2, '0')}`, 'Counter matches the active project');
    const preview = showcase.getByRole('img', { name: `${expectedTitles[index]} screenshot` });
    await preview.evaluate((image) => image.decode());
    const opener = showcase.getByRole('button', { name: `View case study: ${expectedTitles[index]}` });
    await opener.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog');
    await dialog.waitFor();
    assert((await dialog.locator('h2').innerText()) === expectedTitles[index], `Correct case study opens: ${expectedTitles[index]}`);
    if (index === 0) {
      assert(await dialog.getByText('Not a substitute for professional mental health care or an emergency response service.', { exact: true }).count() === 1, 'Flagship case study includes the explicit limitation');
      assert(await dialog.getByRole('link', { name: 'View on GitHub' }).getAttribute('href') === 'https://github.com/fadawkas/agentic-ai-helpline', 'Flagship case study links to its repository');
      assert(await dialog.getByRole('link', { name: 'Live Demo' }).count() === 0, 'No unconfirmed live demo is advertised');
    }
    assert(await page.evaluate(() => document.activeElement.getAttribute('aria-label') === 'Close dialog'), 'Dialog receives keyboard focus');
    const projectTitle = expectedTitles[index];
    if (projectTitle === middyTitle || projectTitle === dottieTitle) {
      const repo = projectTitle === middyTitle ? 'middy-meeting-algorithm' : 'dottie-cycle-tracker';
      assert(await dialog.getByRole('link', { name: 'View on GitHub' }).getAttribute('href') === `https://github.com/fadawkas/${repo}`, `${projectTitle} links to its repository`);
      const gallery = dialog.getByRole('region', { name: `${projectTitle} screenshots` });
      for (const number of [1, 2, 3]) {
        if (number > 1) await gallery.getByRole('button', { name: `Next ${projectTitle} screenshot` }).click();
        const screenshot = gallery.getByRole('img', { name: `${projectTitle} screenshot ${number}` });
        await screenshot.evaluate((image) => image.decode());
        assert(await screenshot.evaluate((image) => image.naturalWidth > 0), `${projectTitle} screenshot ${number} loads`);
      }
      await dialog.getByRole('button', { name: 'Close dialog' }).focus();
    }
    const scrollBody = dialog.locator('.project-dialog-scroll');
    const headerStayedFixed = await dialog.evaluate((element) => {
      const header = element.querySelector('h2');
      const body = element.querySelector('.project-dialog-scroll');
      const before = header.getBoundingClientRect().top;
      body.scrollTop = body.scrollHeight;
      return header.getBoundingClientRect().top === before;
    });
    assert(await scrollBody.evaluate((element) => element.scrollTop > 0), 'Case study body scrolls independently');
    assert(await dialog.evaluate((element) => element.scrollTop === 0), 'Dialog shell does not scroll');
    assert(headerStayedFixed, 'Case study header stays fixed while reading');
    assert(await scrollBody.evaluate((element) => element.scrollWidth <= element.clientWidth), 'Case study body has no horizontal overflow');
    assert(await dialog.getByRole('heading', { name: 'How the system works' }).count() === 0, 'Case study does not show a system flow');
    if (index === 0) {
      const engineering = dialog.locator('section').filter({ has: page.getByRole('heading', { name: 'Engineering approach' }) }).locator('p');
      assert(await engineering.evaluate((element) => globalThis.getComputedStyle(element).textAlign === 'justify'), 'Engineering paragraph remains justified');
    }
    assert(await page.locator('#root').evaluate((element) => element.inert), 'Background is inert while case study is open');
    await page.keyboard.press('Shift+Tab');
    assert(await page.evaluate(() => !!document.activeElement.closest('[role="dialog"]') && document.activeElement.tagName === 'A'), 'Reverse Tab wraps inside dialog');
    await page.keyboard.press('Tab');
    assert(await page.evaluate(() => document.activeElement.getAttribute('aria-label') === 'Close dialog'), 'Forward Tab wraps to close button');
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' });
    await page.waitForTimeout(30);
    assert(await opener.evaluate((element) => element === element.ownerDocument.activeElement), 'Focus returns to the case-study opener');
    assert(!await page.locator('#root').evaluate((element) => element.inert), 'Background is restored after closing');
    await next.click();
  }
  assert(await title.innerText() === flagship, 'Next project wraps after all nine projects');

  const firstOpener = showcase.getByRole('button', { name: `View case study: ${flagship}` });
  await firstOpener.click();
  await page.keyboard.press('Escape');
  await firstOpener.focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(350);
  assert(await page.getByRole('dialog').count() === 1, 'Rapid dismissal and reopening does not clear the selected project');
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.reload();
  await firstOpener.click();
  const firstPreview = page.getByRole('dialog').getByRole('region', { name: `${flagship} screenshots` });
  const nextScreenshot = firstPreview.getByRole('button', { name: /^Next / });
  const imageChangedBeforePaint = await nextScreenshot.evaluate(async (button) => {
    button.click();
    await new Promise((resolve) => globalThis.requestAnimationFrame(resolve));
    const activeImage = button.closest('[role="region"]').querySelector('img:not([aria-hidden="true"])');
    return activeImage?.alt.endsWith('screenshot 2');
  });
  assert(imageChangedBeforePaint, 'Next screenshot becomes active on the next frame with motion enabled');
  await nextScreenshot.press('Enter');
  assert(await firstPreview.getByRole('img', { name: `${flagship} screenshot 3` }).count() === 1, 'Flagship case study reaches the third screenshot by keyboard');
  await firstPreview.getByRole('button', { name: /screenshot 1$/ }).click();
  assert(await firstPreview.getByRole('img', { name: `${flagship} screenshot 1` }).count() === 1, 'Screenshot pagination returns to the first image');
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseURL);
  const menu = page.getByRole('button', { name: 'Open menu', exact: true });
  await menu.click();
  assert(await page.getByRole('button', { name: 'Close menu', exact: true }).getAttribute('aria-expanded') === 'true', 'Mobile menu exposes expanded state');
  await page.keyboard.press('Escape');
  assert(await menu.getAttribute('aria-expanded') === 'false', 'Escape dismisses mobile navigation');
  await menu.click();
  await page.locator('#mobile-navigation').getByRole('link', { name: 'Contact', exact: true }).click();
  const contactY = await page.evaluate(() => scrollY);
  await page.waitForTimeout(120);
  assert(contactY > 0 && Math.abs(await page.evaluate(() => scrollY) - contactY) < 2, 'Reduced-motion menu navigation is immediate');
  assert(await menu.getAttribute('aria-expanded') === 'false', 'Choosing a destination closes mobile navigation');

  const email = page.locator('#contact a[href^="mailto:"]');
  assert(await email.getAttribute('href') === 'mailto:oemarkid@gmail.com', 'Email destination is preserved');
  assert(await page.locator('#contact a[href^="https://wa.me/"]').getAttribute('href') === 'https://wa.me/6285186861325', 'WhatsApp destination is preserved');
  const cv = await page.request.get(`${baseURL}/Fadawkas_CV.pdf`);
  assert(cv.ok() && cv.headers()['content-type'].includes('application/pdf'), 'CV is served as a PDF');

  await page.getByRole('link', { name: 'Back to top', exact: false }).click();
  await page.getByRole('button', { name: 'Switch to light mode', exact: true }).click();
  assert(!await page.locator('html').evaluate((element) => element.classList.contains('dark')), 'Light theme can be activated');
  await page.reload();
  assert(!await page.locator('html').evaluate((element) => element.classList.contains('dark')), 'Theme choice persists after reload');
  await page.getByRole('button', { name: 'Switch to dark mode', exact: true }).click();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  if (await page.evaluate(() => globalThis.matchMedia('(hover: hover) and (pointer: fine)').matches)) {
    for (const [locator, file, fallback] of [
      [page.locator('html'), 'arrow', 'default'],
      [page.locator('#home h1'), 'text', 'text'],
      [page.getByRole('button', { name: 'View Projects' }), 'hand', 'pointer'],
    ]) {
      const cursor = await locator.evaluate((element) => globalThis.getComputedStyle(element).cursor);
      assert(cursor.includes(`/cursors/bibata/${file}.svg`) && cursor.endsWith(fallback), `Bibata ${file} has a native cursor fallback`);
    }

    const bounds = await cursorGrid.boundingBox();
    await page.mouse.move(bounds.x + 8, bounds.y + 110);
    await gridCells.first().waitFor({ state: 'attached' });
    assert(await gridCells.count() > 0, 'The grid responds outside the hero content column');
    await page.waitForFunction(() => !document.querySelector('.cursor-grid__cell'));
    checks.push('Hero grid highlights fade when the pointer stops');
  }
  return checks;
}
