import re

def main():
    file_path = '/Users/apple/Desktop/Elango protfolio/src/index.css'
    
    with open(file_path, 'r') as f:
        css = f.read()
        
    # Replace the :root block with the light theme variables
    new_root = """:root {
  /* Color Palette - Light Theme */
  --bg-primary: #f8fafc;
  --bg-secondary: #f1f5f9;
  --bg-card: rgba(255, 255, 255, 0.6);
  --bg-card-hover: rgba(255, 255, 255, 0.95);
  --border-color: rgba(148, 163, 184, 0.25);
  --border-color-hover: rgba(99, 102, 241, 0.4);
  
  --text-primary: #0f172a;
  --text-secondary: #334155;
  --text-muted: #64748b;
  
  --color-primary: #4f46e5;
  --color-primary-glow: rgba(79, 70, 229, 0.15);
  --color-secondary: #0284c7;
  --color-secondary-glow: rgba(2, 132, 199, 0.15);
  --color-accent: #9333ea;
  --color-success: #059669;
  
  /* Background overlays for specific elements */
  --bg-overlay-light: rgba(0, 0, 0, 0.04);
  --bg-overlay-medium: rgba(0, 0, 0, 0.08);
  --bg-header-scrolled: rgba(248, 250, 252, 0.85);
  
  /* Fonts */
  --font-display: 'Outfit', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  
  /* Gradients */
  --gradient-main: linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 50%, var(--color-secondary) 100%);
  --gradient-text: linear-gradient(135deg, #4f46e5 0%, #0284c7 100%);
  --gradient-card: linear-gradient(180deg, rgba(255, 255, 255, 0.8) 0%, rgba(241, 245, 249, 0.5) 100%);
  
  /* UI Attributes */
  --border-radius-sm: 8px;
  --border-radius-md: 16px;
  --border-radius-lg: 24px;
  --transition-fast: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-normal: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  --shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -4px rgba(0, 0, 0, 0.02);
  --shadow-lg: 0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04);
  --shadow-glow: 0 0 20px rgba(79, 70, 229, 0.15);
}"""

    # Use regex to replace the old :root block
    css = re.sub(r':root\s*\{[^}]+\}', new_root, css, count=1)
    
    # Replace hardcoded white semi-transparent backgrounds with variables
    css = re.sub(r'rgba\(255,\s*255,\s*255,\s*0\.0[2345]\)', 'var(--bg-overlay-light)', css)
    
    # Replace scrolled header background
    css = css.replace('rgba(8, 7, 17, 0.85)', 'var(--bg-header-scrolled)')
    css = css.replace('rgba(8, 7, 17, 0.95)', 'var(--bg-header-scrolled)')
    css = css.replace('rgba(8, 7, 17, 0.98)', 'var(--bg-header-scrolled)')
    
    # Fix mobile menu line color
    css = css.replace('background-color: var(--text-primary);', 'background-color: var(--text-primary);')
    
    with open(file_path, 'w') as f:
        f.write(css)
        
if __name__ == "__main__":
    main()
