# How to Test All 5 Style Variations

## Quick Guide to Testing Team Member & Testimonial Block Styles

### Method 1: Using the Block Settings Panel (Recommended)

#### For Team Member Block:

1. **Add a Team Member Block**
   - Click the (+) button in Gutenberg editor
   - Search for "Team Member"
   - Click to add the block

2. **Open Block Settings**
   - Click on the Team Member block to select it
   - Look at the right sidebar panel
   - Find the **"Style Settings"** panel (Panel 4)

3. **Change Style Variation**
   - In the "Style Settings" panel, find **"Style Variation"** dropdown
   - Click the dropdown to see all 5 options:
     - **Style 1: Image Top** - Image centered at top, content below
     - **Style 2: Horizontal Card** - Image on left, content on right
     - **Style 3: Card with Shadow** - Card design with hover effect
     - **Style 4: Minimal Design** - Clean, text-focused, no borders
     - **Style 5: Overlay Style** - Name/position overlay on image hover

4. **Preview Each Style**
   - Select each style from the dropdown
   - The preview updates immediately in the editor
   - Fill in sample data to see how each style looks:
     - Name: "John Doe"
     - Position: "CEO & Founder"
     - Bio: "Brief description about the team member."
     - Email: "john@example.com"
     - Phone: "+1 234 567 8900"
     - Upload an image

5. **Test All Variations**
   - Switch between styles 1-5 using the dropdown
   - Notice how the layout changes for each style
   - Test with different image shapes (Circle/Square)
   - Test different text alignments (Left/Center/Right)

#### For Testimonial Block:

1. **Add a Testimonial Block**
   - Click the (+) button
   - Search for "Testimonial"
   - Click to add the block

2. **Open Block Settings**
   - Click on the Testimonial block
   - Find the **"Style Settings"** panel in the right sidebar

3. **Change Style Variation**
   - Find **"Style Variation"** dropdown
   - Select from 5 options:
     - **Style 1: Classic Quote** - Large quotation marks
     - **Style 2: Modern Card** - Clean card with shadow
     - **Style 3: Minimal** - Text-focused design
     - **Style 4: Image Left** - Horizontal layout
     - **Style 5: Centered** - Author info below, centered

4. **Preview Each Style**
   - Select each style to see the preview
   - Fill in sample data:
     - Author Name: "Jane Smith"
     - Position: "Marketing Director"
     - Company: "ABC Company"
     - Testimonial: "This is an amazing product! Highly recommended."
     - Rating: 5 stars
     - Upload author image

### Method 2: Create Multiple Blocks (For Side-by-Side Comparison)

1. **Create a Test Page**
   - Create a new page in WordPress
   - Title it "Style Variations Test"

2. **Add Multiple Blocks**
   - Add 5 Team Member blocks (one for each style)
   - Or add 5 Testimonial blocks (one for each style)

3. **Set Each Block to Different Style**
   - Select the first block → Set to Style 1
   - Select the second block → Set to Style 2
   - Continue for all 5 blocks

4. **Use Columns Block for Side-by-Side View**
   - Add a "Columns" block
   - Choose 2 or 3 columns
   - Add Team Member blocks inside each column
   - Set different styles for each

### Method 3: Frontend Preview

1. **Publish or Preview the Page**
   - Click "Preview" or "Publish" button
   - View the page on the frontend
   - This shows how styles look to visitors

2. **Test Responsive Design**
   - Resize browser window
   - Check mobile view (use browser dev tools)
   - Verify all styles work on mobile

### Method 4: Quick Test Checklist

#### Team Member Block Styles:

- [ ] **Style 1: Image Top**
  - Image appears at top, centered
  - Content below image
  - Social links at bottom

- [ ] **Style 2: Horizontal Card**
  - Image on left (desktop)
  - Content on right
  - Stacks vertically on mobile

- [ ] **Style 3: Card with Shadow**
  - Card has shadow effect
  - Hover effect works (lifts up)
  - Image centered at top

- [ ] **Style 4: Minimal Design**
  - No borders or shadows
  - Clean, simple layout
  - Text-focused design

- [ ] **Style 5: Overlay Style**
  - Image fills the area
  - Hover shows overlay with name/position
  - Social links in overlay

#### Testimonial Block Styles:

- [ ] **Style 1: Classic Quote**
  - Large quotation marks visible
  - Traditional quote design
  - Author info below

- [ ] **Style 2: Modern Card**
  - Card with shadow
  - Clean modern design
  - Quote icon visible

- [ ] **Style 3: Minimal**
  - No quote icon
  - Text-focused
  - Simple layout

- [ ] **Style 4: Image Left**
  - Author image on left
  - Content on right
  - Horizontal layout

- [ ] **Style 5: Centered**
  - Everything centered
  - Author info below testimonial
  - Quote icon at top

### Tips for Testing:

1. **Fill All Fields** - Make sure to add:
   - Name and position (required)
   - Bio text
   - Email and phone
   - Social media links
   - Profile image

2. **Test Different Content Lengths**
   - Short bio vs long bio
   - With/without contact info
   - With/without social links

3. **Test Image Shapes**
   - Circle shape
   - Square shape

4. **Test Colors**
   - Change background color
   - Change text color
   - See how colors affect each style

5. **Test Responsive**
   - Desktop view (1920px)
   - Tablet view (768px)
   - Mobile view (375px)

### Keyboard Shortcuts:

- **Tab** - Navigate between blocks
- **Enter** - Add new block
- **/ (slash)** - Quick block inserter
- **Ctrl+Z / Cmd+Z** - Undo
- **Ctrl+Shift+Z / Cmd+Shift+Z** - Redo

### Troubleshooting:

**Styles not changing?**
- Make sure block is selected
- Check if you're in the right settings panel
- Try refreshing the page (Ctrl+F5)

**Preview not updating?**
- Click outside the block and back
- Save the page and refresh
- Clear browser cache

**Styles look broken?**
- Make sure you've run `npm run build`
- Check browser console for errors
- Verify plugin is activated

---

## Quick Reference: Style Names

### Team Member:
- `style-1` = Image Top
- `style-2` = Horizontal Card
- `style-3` = Card with Shadow
- `style-4` = Minimal Design
- `style-5` = Overlay Style

### Testimonial:
- `style-1` = Classic Quote
- `style-2` = Modern Card
- `style-3` = Minimal
- `style-4` = Image Left
- `style-5` = Centered

---

**Need Help?** Check the main `documentation.md` file for more details.

