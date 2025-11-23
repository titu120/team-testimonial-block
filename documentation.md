# Team & Testimonial Blocks Pro - Documentation

## Table of Contents

1. Installation
2. Team Member Block
3. Testimonial Block
4. Creating Layouts
5. Styling Options
6. Troubleshooting
7. FAQs

## 1. Installation

### Requirements

- WordPress 6.0 or higher
- PHP 7.4 or higher
- Gutenberg editor enabled

### Steps

1. Upload plugin ZIP file via WordPress admin
2. Activate the plugin
3. Blocks appear in editor under "Common" category

## 2. Team Member Block

### Adding a Team Member

1. Click (+) to add new block
2. Search for "Team Member"
3. Click to add block

### Required Fields

- **Name**: Team member's full name
- **Position**: Job title or role

### Optional Fields

- **Bio**: Short description (max 200 characters)
- **Email**: Contact email
- **Phone**: Contact phone
- **Social Media**: Facebook, Twitter, LinkedIn, Instagram URLs

### Image Settings

- **Recommended Size**: 400x400px
- **Format**: JPG, PNG, or WebP
- **Shape**: Circle or Square

### Style Variations

**Style 1: Image Top**

- Perfect for: Team pages, about sections
- Image centered at top
- Content below

**Style 2: Horizontal**

- Perfect for: Detailed bios
- Image on left (or right in RTL)
- Content beside image

**Style 3: Card with Shadow**

- Perfect for: Modern websites
- Elevated card design
- Hover effects

**Style 4: Minimal**

- Perfect for: Clean layouts
- No borders or shadows
- Text-focused

**Style 5: Overlay**

- Perfect for: Creative designs
- Name appears on hover
- Image-focused

## 3. Testimonial Block

### Adding a Testimonial

1. Click (+) to add new block
2. Search for "Testimonial"
3. Click to add block

### Fields

- **Author Name**: Person giving testimonial
- **Position**: Their job title
- **Company**: Their company name
- **Testimonial**: The review text (max 500 characters)
- **Rating**: 1-5 stars
- **Author Image**: Profile photo

### Settings

- **Show Rating**: Toggle star display on/off
- **Show Quote Icon**: Display quotation mark
- **Enable Schema**: Add SEO markup (recommended: ON)

### Style Variations

**Style 1: Classic Quote**

- Large quotation marks
- Traditional design

**Style 2: Modern Card**

- Clean card layout
- Shadow effect

**Style 3: Minimal**

- Text-focused
- No extra decoration

**Style 4: Image Left**

- Horizontal layout
- Image beside content

**Style 5: Centered**

- Author info below testimonial
- Centered alignment

## 4. Creating Layouts

### Team Grid (3 columns)

1. Add "Columns" block
2. Choose 3 columns
3. Add Team Member block in each column
4. Customize each member

### Testimonial Slider (Alternative)

Since this plugin focuses on quality single blocks:

1. Install a carousel plugin like "Carousel Block"
2. Add our Testimonial blocks inside carousel
3. This keeps our code clean and flexible

### Mixed Layout Example

```
Row Block
├── Columns (2 cols)
│   ├── Team Member (Style 1)
│   └── Team Member (Style 1)
└── Testimonial (Style 2)
```

## 5. Styling Options

### Colors

- Background color picker
- Text color picker
- Custom colors supported
- Reset to defaults available

### Alignment

- Left, Center, Right
- Responsive on mobile
- RTL support included

### Spacing

- Consistent padding
- Responsive margins
- Mobile optimized

## 6. Troubleshooting

**Block doesn't appear in editor**

- Clear browser cache
- Check if Gutenberg is enabled
- Verify plugin is activated

**Images not uploading**

- Check file size (max: as per WordPress settings)
- Verify file type (JPG, PNG, WebP)
- Check server upload limits

**Styles not applying**

- Clear cache (browser and WordPress)
- Check for theme conflicts
- Try disabling other plugins temporarily

**Schema markup not working**

- Ensure "Enable Schema" is ON
- Validate with Google Rich Results Test
- Check for conflicting Schema plugins

## 7. FAQs

**Q: Can I use custom fonts?**

A: Yes, blocks inherit theme fonts or use theme customizer.

**Q: Is it translation-ready?**

A: Yes, all text uses proper text domain for translation.

**Q: Does it work with page builders?**

A: Works with Gutenberg. May have limitations with other builders.

**Q: Can I export/import team members?**

A: Currently manual. Future version may include import/export.

**Q: What about GDPR compliance?**

A: Plugin doesn't store personal data. You're responsible for content compliance.

**Q: Mobile responsive?**

A: Yes, fully responsive with mobile-first design.

**Q: Can I customize CSS?**

A: Yes, via theme's additional CSS or child theme.

**Q: Support for WooCommerce?**

A: Blocks work on any page, including WooCommerce pages.

## Support

For support questions:

- Email: your-email@domain.com
- Documentation: yourwebsite.com/docs
- Support forum: codecanyon.net

## Updates

Check for updates regularly via WordPress dashboard.

