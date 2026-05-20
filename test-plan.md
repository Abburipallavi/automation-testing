# Automation Testing Practice - Test Plan

## Application Overview

Test plan for Automation Testing Practice website - a comprehensive automation testing learning platform featuring various GUI elements, form interactions, alerts, file uploads, tables, drag-and-drop, and other advanced web testing scenarios. The site is designed for practicing Selenium, Cypress, and Playwright automation.

## Test Scenarios

### 1. Form Validation & Text Input

**Seed:** `tests/seed.spec.ts`

#### 1.1. Submit form with valid data

**File:** `tests/form-validation/submit-valid-data.spec.ts`

**Steps:**
  1. -
    - expect: Verify all form fields are visible and empty on page load
  2. Enter 'John Doe' in the Name field
    - expect: Name field contains 'John Doe'
  3. Enter 'john@example.com' in the Email field
    - expect: Email field contains 'john@example.com'
  4. Enter '1234567890' in the Phone field
    - expect: Phone field contains '1234567890'
  5. Select 'Male' radio button
    - expect: Male radio button is selected
  6. Select Monday, Wednesday, Friday checkboxes
    - expect: Monday, Wednesday, Friday checkboxes are checked
  7. Select 'Canada' from country dropdown
    - expect: Canada is selected in dropdown
  8. Select 'Blue' from colors dropdown
    - expect: Blue is displayed as selected
  9. Select 'Lion' from animals dropdown
    - expect: Lion is selected
  10. Enter 'Test message' in textarea
    - expect: Textarea contains 'Test message'
  11. Click Submit button
    - expect: Form is submitted successfully, success message appears

#### 1.2. Submit form with empty fields

**File:** `tests/form-validation/submit-empty-form.spec.ts`

**Steps:**
  1. -
    - expect: All form fields are empty and unchecked
  2. Click Submit button without filling any fields
    - expect: Form validation errors are displayed or alert shown

#### 1.3. Enter special characters and long text in name field

**File:** `tests/form-validation/special-chars-name.spec.ts`

**Steps:**
  1. -
    - expect: Name field is visible and empty
  2. Enter special characters '@#$%^&*' in Name field
    - expect: Name field accepts special characters
  3. Enter very long name (100+ characters)
    - expect: Field either truncates or accepts the long text
  4. Clear field and enter 'Name with Numbers 123'
    - expect: Field accepts alphanumeric input

#### 1.4. Test email validation

**File:** `tests/form-validation/email-validation.spec.ts`

**Steps:**
  1. -
    - expect: Email field is visible and empty
  2. Enter invalid email 'notanemail' in Email field
    - expect: Field accepts text without validation feedback
  3. Enter valid email 'test@domain.com'
    - expect: Email field contains valid email
  4. Enter email with spaces 'test @domain.com'
    - expect: Field accepts email with spaces

#### 1.5. Test phone field with non-numeric input

**File:** `tests/form-validation/phone-validation.spec.ts`

**Steps:**
  1. -
    - expect: Phone field is visible and empty
  2. Enter letters 'abcdefghij' in Phone field
    - expect: Field accepts alphabetic characters
  3. Enter special characters in Phone field
    - expect: Field accepts special characters
  4. Enter valid phone number '9876543210'
    - expect: Phone field contains numeric input

### 2. Radio Buttons & Checkboxes

**Seed:** `tests/seed.spec.ts`

#### 2.1. Select single radio button option

**File:** `tests/radio-checkbox/radio-single-select.spec.ts`

**Steps:**
  1. -
    - expect: Male and Female radio buttons are visible
  2. Click Male radio button
    - expect: Male radio button is selected
  3. Verify Female is not selected
    - expect: Female radio button remains unselected

#### 2.2. Switch radio button selection

**File:** `tests/radio-checkbox/radio-switch-selection.spec.ts`

**Steps:**
  1. -
    - expect: Gender radio buttons are visible
  2. Select Male radio button
    - expect: Male is selected
  3. Click Female radio button
    - expect: Female becomes selected and Male is deselected

#### 2.3. Select multiple checkboxes

**File:** `tests/radio-checkbox/checkbox-multiple-select.spec.ts`

**Steps:**
  1. -
    - expect: Days checkboxes (Sunday-Saturday) are visible and unchecked
  2. Check Monday checkbox
    - expect: Monday checkbox is checked
  3. Check Wednesday checkbox
    - expect: Wednesday checkbox is checked, Monday remains checked
  4. Check Friday checkbox
    - expect: Friday checkbox is checked, Monday and Wednesday remain checked

#### 2.4. Uncheck selected checkboxes

**File:** `tests/radio-checkbox/checkbox-uncheck.spec.ts`

**Steps:**
  1. -
    - expect: Days checkboxes are visible
  2. Check Tuesday and Thursday checkboxes
    - expect: Both checkboxes are checked
  3. Uncheck Tuesday checkbox
    - expect: Tuesday is unchecked, Thursday remains checked
  4. Uncheck Thursday checkbox
    - expect: Thursday is unchecked, all are now unchecked

#### 2.5. Select all days checkboxes

**File:** `tests/radio-checkbox/checkbox-select-all-days.spec.ts`

**Steps:**
  1. -
    - expect: All 7 day checkboxes are visible and unchecked
  2. Check Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
    - expect: All 7 checkboxes are checked

### 3. Dropdown Selection

**Seed:** `tests/seed.spec.ts`

#### 3.1. Select country from dropdown

**File:** `tests/dropdown/country-selection.spec.ts`

**Steps:**
  1. -
    - expect: Country dropdown is visible with United States as default
  2. Click country dropdown
    - expect: Dropdown expands showing all country options
  3. Select 'Germany' from dropdown
    - expect: Germany is displayed as selected option
  4. Select 'Japan' from dropdown
    - expect: Japan is displayed as selected, Germany no longer selected

#### 3.2. Select color from colors dropdown

**File:** `tests/dropdown/colors-selection.spec.ts`

**Steps:**
  1. -
    - expect: Colors dropdown is visible
  2. Select 'Red' from colors dropdown
    - expect: Red is selected
  3. Select 'Green' from colors dropdown
    - expect: Green is now selected

#### 3.3. Select from multi-select animals dropdown

**File:** `tests/dropdown/animals-multiselect.spec.ts`

**Steps:**
  1. -
    - expect: Animals dropdown is visible with all animal options available
  2. Select 'Lion' from animals dropdown
    - expect: Lion is selected
  3. Select 'Elephant' from animals dropdown
    - expect: Elephant is selected (may support multi-select)
  4. Verify available options include Cat, Dog, Zebra, Giraffe
    - expect: All listed animals are present in dropdown

#### 3.4. Interact with all three dropdowns in sequence

**File:** `tests/dropdown/all-dropdowns-sequence.spec.ts`

**Steps:**
  1. -
    - expect: All three dropdowns are visible
  2. Select 'United Kingdom' from country dropdown
    - expect: United Kingdom is selected
  3. Select 'Blue' from colors dropdown
    - expect: Blue is selected
  4. Select 'Tiger' or 'Lion' from animals dropdown
    - expect: Selected animal is displayed

### 4. Alerts & Popup Handling

**Seed:** `tests/seed.spec.ts`

#### 4.1. Handle simple alert

**File:** `tests/alerts/simple-alert.spec.ts`

**Steps:**
  1. -
    - expect: Simple Alert button is visible
  2. Click Simple Alert button
    - expect: JavaScript alert dialog appears with message
  3. Accept/Click OK button on alert
    - expect: Alert is dismissed and page returns to normal state

#### 4.2. Handle confirmation alert

**File:** `tests/alerts/confirmation-alert-accept.spec.ts`

**Steps:**
  1. -
    - expect: Confirmation Alert button is visible
  2. Click Confirmation Alert button
    - expect: Confirmation dialog appears asking for confirmation
  3. Click OK button on confirmation dialog
    - expect: Confirmation is accepted, result message displayed

#### 4.3. Dismiss confirmation alert

**File:** `tests/alerts/confirmation-alert-dismiss.spec.ts`

**Steps:**
  1. -
    - expect: Confirmation Alert button is visible
  2. Click Confirmation Alert button
    - expect: Confirmation dialog appears
  3. Click Cancel button on confirmation dialog
    - expect: Confirmation is dismissed, result message shows cancellation

#### 4.4. Handle prompt alert with input

**File:** `tests/alerts/prompt-alert.spec.ts`

**Steps:**
  1. -
    - expect: Prompt Alert button is visible
  2. Click Prompt Alert button
    - expect: Prompt dialog appears with text input field
  3. Enter 'Test Name' in prompt field
    - expect: Text 'Test Name' is entered in prompt field
  4. Click OK button on prompt
    - expect: Prompt is accepted and result message displays entered text

#### 4.5. Dismiss prompt alert without input

**File:** `tests/alerts/prompt-alert-cancel.spec.ts`

**Steps:**
  1. -
    - expect: Prompt Alert button is visible
  2. Click Prompt Alert button
    - expect: Prompt dialog appears
  3. Click Cancel button without entering text
    - expect: Prompt is cancelled, result message shows cancellation

#### 4.6. Handle popup window

**File:** `tests/alerts/popup-window.spec.ts`

**Steps:**
  1. -
    - expect: Popup Windows button is visible
  2. Click Popup Windows button
    - expect: New popup window opens
  3. Switch to popup window and verify content
    - expect: Popup content is displayed correctly
  4. Close popup window and return to main page
    - expect: Popup is closed, focus returns to main window

### 5. File Upload Operations

**Seed:** `tests/seed.spec.ts`

#### 5.1. Upload single file

**File:** `tests/file-upload/upload-single-file.spec.ts`

**Steps:**
  1. -
    - expect: Single file upload button is visible
  2. Click 'Upload Single File' button
    - expect: File chooser dialog opens
  3. Select a test file to upload
    - expect: File is selected
  4. Verify file upload completion
    - expect: File upload is successful, confirmation message displayed

#### 5.2. Upload multiple files

**File:** `tests/file-upload/upload-multiple-files.spec.ts`

**Steps:**
  1. -
    - expect: Multiple files upload button is visible
  2. Click 'Upload Multiple Files' button
    - expect: File chooser dialog opens
  3. Select multiple test files to upload
    - expect: Multiple files are selected
  4. Verify all files uploaded successfully
    - expect: All files are uploaded, confirmation message displayed

#### 5.3. Upload without selecting file

**File:** `tests/file-upload/upload-no-file.spec.ts`

**Steps:**
  1. -
    - expect: Upload button is visible
  2. Click 'Upload Single File' button and cancel file selection
    - expect: File chooser dialog closes without selecting file
  3. Verify page state remains unchanged
    - expect: No upload occurs, page functions normally

### 6. Mouse Interactions

**Seed:** `tests/seed.spec.ts`

#### 6.1. Hover over element to reveal hidden content

**File:** `tests/mouse-interactions/hover-reveal-content.spec.ts`

**Steps:**
  1. -
    - expect: Point Me button is visible
  2. Hover mouse over 'Point Me' button
    - expect: Hidden tooltip or content appears on hover
  3. Move mouse away from button
    - expect: Hidden content disappears

#### 6.2. Double click element

**File:** `tests/mouse-interactions/double-click.spec.ts`

**Steps:**
  1. -
    - expect: Copy Text button is visible
  2. Double click on 'Copy Text' button
    - expect: Text is copied or action triggered

#### 6.3. Right click on element

**File:** `tests/mouse-interactions/right-click.spec.ts`

**Steps:**
  1. -
    - expect: Element visible for right-click interaction
  2. Right click on element
    - expect: Context menu appears
  3. Click away to dismiss context menu
    - expect: Context menu closes

### 7. Dynamic Elements & Interactions

**Seed:** `tests/seed.spec.ts`

#### 7.1. Start dynamic button interaction

**File:** `tests/dynamic/start-button-click.spec.ts`

**Steps:**
  1. -
    - expect: START button is visible
  2. Click START button
    - expect: Button click triggers dynamic action, element changes or animation starts

#### 7.2. Interact with new tab button

**File:** `tests/dynamic/new-tab-button.spec.ts`

**Steps:**
  1. -
    - expect: New Tab button is visible
  2. Click 'New Tab' button
    - expect: New browser tab/window opens
  3. Verify new tab content is loaded
    - expect: New tab displays expected content
  4. Close new tab and return to original tab
    - expect: Original page remains intact

### 8. Drag and Drop Operations

**Seed:** `tests/seed.spec.ts`

#### 8.1. Drag element to valid drop zone

**File:** `tests/drag-drop/drag-to-drop-zone.spec.ts`

**Steps:**
  1. -
    - expect: Draggable and drop target elements are visible
  2. Drag element to drop zone
    - expect: Element is successfully dropped in target zone
  3. Verify element is repositioned in drop zone
    - expect: Element remains in new position after drop

#### 8.2. Drag multiple elements in sequence

**File:** `tests/drag-drop/drag-multiple-elements.spec.ts`

**Steps:**
  1. -
    - expect: Multiple draggable elements are visible
  2. Drag first element to drop zone
    - expect: First element is dropped successfully
  3. Drag second element to drop zone
    - expect: Second element is dropped successfully
  4. Verify both elements are positioned correctly
    - expect: Both elements remain in drop zone

### 9. Date Picker Operations

**Seed:** `tests/seed.spec.ts`

#### 9.1. Select date from date picker

**File:** `tests/date-picker/select-date.spec.ts`

**Steps:**
  1. -
    - expect: Date picker field is visible
  2. Click on date picker field
    - expect: Calendar widget opens
  3. Select a date from calendar
    - expect: Selected date is populated in date field

#### 9.2. Select start and end dates

**File:** `tests/date-picker/date-range.spec.ts`

**Steps:**
  1. -
    - expect: Start date and end date fields are visible
  2. Click start date field and select a date
    - expect: Start date is populated
  3. Click end date field and select a later date
    - expect: End date is populated
  4. Verify date range is correctly set
    - expect: Both dates are displayed correctly

#### 9.3. Enter date manually in date field

**File:** `tests/date-picker/manual-date-entry.spec.ts`

**Steps:**
  1. -
    - expect: Date field is visible
  2. Type date directly in date field (e.g., '05/20/2026')
    - expect: Date is accepted in field

### 10. Table Operations

**Seed:** `tests/seed.spec.ts`

#### 10.1. Verify static table content

**File:** `tests/tables/static-table-content.spec.ts`

**Steps:**
  1. -
    - expect: Static web table is visible with multiple rows and columns
  2. Verify table headers are displayed correctly
    - expect: All column headers are visible
  3. Verify table data rows are displayed
    - expect: All rows contain expected data

#### 10.2. Search and filter dynamic table

**File:** `tests/tables/dynamic-table-filter.spec.ts`

**Steps:**
  1. -
    - expect: Dynamic web table is visible with search functionality
  2. Enter search term in table search field
    - expect: Table rows are filtered based on search term
  3. Clear search field
    - expect: All table rows are displayed again

#### 10.3. Navigate pagination in table

**File:** `tests/tables/pagination-navigation.spec.ts`

**Steps:**
  1. -
    - expect: Pagination web table is visible with page numbers
  2. Click page 2 button
    - expect: Table displays page 2 data, page 2 is highlighted
  3. Click page 3 button
    - expect: Table displays page 3 data
  4. Click page 1 to return to first page
    - expect: First page data is displayed

### 11. Links and Navigation

**Seed:** `tests/seed.spec.ts`

#### 11.1. Navigate using menu links

**File:** `tests/navigation/menu-links.spec.ts`

**Steps:**
  1. -
    - expect: Home, Udemy Courses, Online Trainings, Blog links are visible in navigation
  2. Click 'Home' link
    - expect: Page navigates to home page
  3. Click 'Blog' link
    - expect: Blog page opens in browser or new window

#### 11.2. Verify broken links error handling

**File:** `tests/navigation/broken-links.spec.ts`

**Steps:**
  1. -
    - expect: Multiple error code links are visible (400, 401, 403, 404, etc.)
  2. Click 'Errorcode 404' link
    - expect: Page displays 404 error
  3. Click 'Errorcode 500' link
    - expect: Page displays 500 error
  4. Navigate back to main page
    - expect: Main page loads correctly

#### 11.3. Verify product category links

**File:** `tests/navigation/product-links.spec.ts`

**Steps:**
  1. -
    - expect: Product category links (Mobiles, Laptops) and brand links are visible
  2. Click 'Mobiles' link
    - expect: Mobiles category content or filter is applied
  3. Click 'Laptops' link
    - expect: Laptops category content or filter is applied
  4. Click 'Apple' brand link
    - expect: Apple products or Apple website loads

### 12. Data Input and Calculation

**Seed:** `tests/seed.spec.ts`

#### 12.1. Enter numerical values in calculation fields

**File:** `tests/calculation/numeric-input.spec.ts`

**Steps:**
  1. -
    - expect: Number input fields (field1, field2, amount) are visible
  2. Enter '100' in field1
    - expect: field1 contains '100'
  3. Enter '200' in field2
    - expect: field2 contains '200'
  4. Verify sum calculation if applicable
    - expect: Amount field shows calculated value or remains empty

#### 12.2. Test combobox with autocomplete

**File:** `tests/calculation/combobox-autocomplete.spec.ts`

**Steps:**
  1. -
    - expect: Combobox field is visible
  2. Click combobox field to view available options
    - expect: Combobox options are displayed
  3. Type characters to filter options
    - expect: Options are filtered based on typed characters
  4. Select an option from filtered list
    - expect: Selected option appears in combobox

### 13. Form Sections and Advanced Elements

**Seed:** `tests/seed.spec.ts`

#### 13.1. Fill form section 1 with valid data

**File:** `tests/form-sections/section1-fill.spec.ts`

**Steps:**
  1. -
    - expect: Section 1 form fields are visible
  2. Fill all required fields in Section 1
    - expect: All fields contain entered data
  3. Click Submit button for Section 1
    - expect: Section 1 form is submitted successfully

#### 13.2. Verify multiple submit buttons work independently

**File:** `tests/form-sections/multiple-submit-buttons.spec.ts`

**Steps:**
  1. -
    - expect: Multiple submit buttons (btn1, btn2, btn3) are visible
  2. Click btn1
    - expect: btn1 action is triggered
  3. Click btn2
    - expect: btn2 action is triggered separately
  4. Click btn3
    - expect: btn3 action is triggered

#### 13.3. Test input fields with different names

**File:** `tests/form-sections/named-inputs.spec.ts`

**Steps:**
  1. -
    - expect: Input fields (input1, input2, input3) are visible
  2. Enter 'Value1' in input1
    - expect: input1 contains 'Value1'
  3. Enter 'Value2' in input2
    - expect: input2 contains 'Value2'
  4. Enter 'Value3' in input3
    - expect: input3 contains 'Value3'

### 14. Advanced Features

**Seed:** `tests/seed.spec.ts`

#### 14.1. Test slider interaction

**File:** `tests/advanced/slider-interaction.spec.ts`

**Steps:**
  1. -
    - expect: Slider element is visible
  2. Drag slider to different positions
    - expect: Slider value changes as it is dragged
  3. Verify slider displays current value
    - expect: Slider value is displayed correctly

#### 14.2. Interact with SVG elements

**File:** `tests/advanced/svg-interaction.spec.ts`

**Steps:**
  1. -
    - expect: SVG elements are visible on page
  2. Click on SVG element
    - expect: SVG element responds to click
  3. Hover over SVG element
    - expect: SVG element shows hover effect or tooltip

#### 14.3. Test ShadowDOM element access

**File:** `tests/advanced/shadowdom-interaction.spec.ts`

**Steps:**
  1. -
    - expect: ShadowDOM element is visible
  2. Attempt to interact with ShadowDOM element
    - expect: Element is accessible and interactive

#### 14.4. Test scrollable dropdown

**File:** `tests/advanced/scrolling-dropdown.spec.ts`

**Steps:**
  1. -
    - expect: Scrolling dropdown is visible
  2. Click dropdown to open
    - expect: Dropdown options are displayed
  3. Scroll within dropdown to view more options
    - expect: Additional options become visible on scroll
  4. Select an option from scrolled list
    - expect: Selected option is populated in dropdown

#### 14.5. Test Wikipedia search integration

**File:** `tests/advanced/wikipedia-search.spec.ts`

**Steps:**
  1. -
    - expect: Wikipedia search field is visible
  2. Type 'Automation' in Wikipedia search field
    - expect: Search field accepts text input
  3. Press Enter or click search button
    - expect: Wikipedia search results are displayed or page navigates

### 15. Page Layout and Tabs

**Seed:** `tests/seed.spec.ts`

#### 15.1. Navigate between tabs

**File:** `tests/tabs/tab-navigation.spec.ts`

**Steps:**
  1. -
    - expect: Tab interface with multiple tabs is visible
  2. Click first tab
    - expect: First tab content is displayed
  3. Click second tab
    - expect: Second tab content is displayed, first tab content hidden
  4. Verify tab switching works smoothly
    - expect: Content updates correctly when switching tabs

### 16. Accessibility and Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 16.1. Verify page accessibility with keyboard navigation

**File:** `tests/accessibility/keyboard-navigation.spec.ts`

**Steps:**
  1. -
    - expect: Page is fully loaded
  2. Press Tab key multiple times to navigate through elements
    - expect: All interactive elements are reachable via Tab key
  3. Verify focus indicator is visible for each element
    - expect: Focus outline/indicator is visible on keyboard navigation

#### 16.2. Verify form submission with Enter key

**File:** `tests/accessibility/enter-key-submit.spec.ts`

**Steps:**
  1. -
    - expect: Form with inputs is visible
  2. Fill form fields with valid data
    - expect: Fields contain entered data
  3. Press Enter key to submit form
    - expect: Form is submitted using Enter key

#### 16.3. Test page with multiple tabs open

**File:** `tests/accessibility/multiple-tabs.spec.ts`

**Steps:**
  1. -
    - expect: Main page is loaded
  2. Open 'New Tab' button to open new tab
    - expect: New tab is opened
  3. Switch between tabs multiple times
    - expect: Each tab maintains its state and content
