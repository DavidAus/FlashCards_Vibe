import { test, expect } from '@playwright/test';

test.describe('Spanish Flashcards App E2E', () => {
  test('Home Page loads and displays mode buttons', async ({ page }) => {
    await page.goto('/');
    
    // Check title
    await expect(page).toHaveTitle(/Spanish Flashcards/);
    await expect(page.locator('h1')).toHaveText('Spanish Flashcards');
    
    // Check buttons
    await expect(page.getByText('📚 Study Mode')).toBeVisible();
    await expect(page.getByText('📝 Quiz Mode')).toBeVisible();
    await expect(page.getByText('📊 Statistics')).toBeVisible();
  });

  test('Navigation to Study Mode and Category Selection', async ({ page }) => {
    await page.goto('/');
    await page.getByText('📚 Study Mode').click();
    
    // Check we are on Category Selection Page
    await expect(page).toHaveURL('/study');
    await expect(page.locator('h1')).toHaveText('Select a Category');
    
    // Check categories are listed
    await expect(page.getByText('animals')).toBeVisible();
    await expect(page.getByText('food')).toBeVisible();
    await expect(page.getByText('verbs')).toBeVisible();
  });

  test('Study Session: Flashcard interaction', async ({ page }) => {
    await page.goto('/study');
    
    // Select 'animals' category
    await page.getByText('animals').click();
    
    // Check we are on Study Session Page
    await expect(page).toHaveURL(/\/study\/animals/);
    await expect(page.locator('h1')).toContainText('animals Study');
    
    // Check Flashcard is visible
    const flashcard = page.locator('.flashcard-container');
    await expect(flashcard).toBeVisible();
    
    // Check Front side content (Spanish)
    // We know the first card in animals is "el gato" -> "the cat"
    await expect(page.locator('.flashcard-front h2')).toHaveText('el gato');
    
    // Click to flip
    await flashcard.click();
    
    // Check class changes to flipped
    await expect(flashcard).toHaveClass(/flipped/);
    
    // Check Back side content (English)
    await expect(page.locator('.flashcard-back h2')).toHaveText('the cat');
  });
});

