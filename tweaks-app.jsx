const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "amber",
  "mood": "technical",
  "gridVisible": true
}/*EDITMODE-END*/;

function TweaksApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // --- Palette definitions ---
  const palettes = {
    flame:  { accent: '#F26B1D', accentSoft: '#F2C94C', label: 'Flame Orange' },
    amber:  { accent: '#F59E0B', accentSoft: '#FBBF24', label: 'Amber / Warm' },
    blue:   { accent: '#3B82F6', accentSoft: '#60A5FA', label: 'Blue / Corporate' },
    emerald:{ accent: '#10B981', accentSoft: '#34D399', label: 'Emerald / Tech' },
    rose:   { accent: '#F43F5E', accentSoft: '#FB7185', label: 'Rose / Bold' },
  };

  // --- Mood (type pairing) definitions ---
  const moods = {
    technical: {
      display: "'Space Grotesk', sans-serif",
      body: "'Manrope', sans-serif",
      mono: "'JetBrains Mono', monospace",
      label: 'Technical',
    },
    editorial: {
      display: "'Playfair Display', Georgia, serif",
      body: "'Source Sans 3', sans-serif",
      mono: "'JetBrains Mono', monospace",
      label: 'Editorial',
    },
    clean: {
      display: "'DM Sans', sans-serif",
      body: "'DM Sans', sans-serif",
      mono: "'DM Mono', monospace",
      label: 'Clean',
    },
  };

  // Apply palette
  React.useEffect(() => {
    const p = palettes[t.palette] || palettes.amber;
    document.documentElement.style.setProperty('--amber', p.accent);
    document.documentElement.style.setProperty('--amber-soft', p.accentSoft);

    // Update all accent-colored elements that use amber directly
    document.querySelectorAll('.eyebrow, .s1-eyebrow, .s12-eyebrow').forEach(el => {
      el.style.color = p.accent;
    });
    document.querySelectorAll('.footer-mark .dot, .s1-mark-glyph, .s12-mark-glyph').forEach(el => {
      el.style.borderColor = p.accent;
    });
    document.querySelectorAll('.s1-author .role').forEach(el => {
      el.style.color = p.accent;
    });

    return () => {
      document.documentElement.style.removeProperty('--amber');
      document.documentElement.style.removeProperty('--amber-soft');
    };
  }, [t.palette]);

  // Apply mood (font pairing)
  React.useEffect(() => {
    const m = moods[t.mood] || moods.technical;
    document.documentElement.style.setProperty('--font-display', m.display);
    document.documentElement.style.setProperty('--font-body', m.body);
    document.documentElement.style.setProperty('--font-mono', m.mono);

    // Inject Google Font links if needed
    const fontLinks = {
      editorial: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Source+Sans+3:wght@300;400;500;600;700&display=swap',
      clean: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap',
    };
    const existingLink = document.getElementById('tweak-font-link');
    if (existingLink) existingLink.remove();

    if (fontLinks[t.mood]) {
      const link = document.createElement('link');
      link.id = 'tweak-font-link';
      link.rel = 'stylesheet';
      link.href = fontLinks[t.mood];
      document.head.appendChild(link);
    }

    // Apply to elements
    document.querySelectorAll('.display, [class*="-title"], .s1-title, .s12-thanks, .pillar-title, .sol-title, .problem-title, .phase-title, .skill-title, .metric-value, .metric-label, .flow-stat .num, .skill-num, .s2-snap-name, .sp2-title, .sp3-title, .stack-tool .name, .s1-author .name, .s12-footer-block .value').forEach(el => {
      el.style.fontFamily = m.display;
    });
    document.querySelectorAll('.pillar-desc, .sol-desc, .problem-list, .s3-lede, .s4-lede, .s7-lede, .s9-lede, .metric-desc, .skill-desc, .phase-list, .sp2-desc, .sp3-desc, .s1-sub, .s12-sub').forEach(el => {
      el.style.fontFamily = m.body;
    });

    return () => {
      document.documentElement.style.removeProperty('--font-display');
      document.documentElement.style.removeProperty('--font-body');
      document.documentElement.style.removeProperty('--font-mono');
    };
  }, [t.mood]);

  // Apply grid visibility
  React.useEffect(() => {
    document.querySelectorAll('.grid-bg, .grid-bg-light').forEach(el => {
      el.style.opacity = t.gridVisible ? '' : '0';
    });
  }, [t.gridVisible]);

  return (
    <TweaksPanel>
      <TweakSection label="Accent Palette">
        <TweakColor
          label="Brand color"
          value={t.palette}
          onChange={v => setTweak('palette', v)}
          options={[
            { value: 'flame', color: '#F26B1D', label: 'Flame' },
            { value: 'amber', color: '#F59E0B', label: 'Amber' },
            { value: 'blue', color: '#3B82F6', label: 'Blue' },
            { value: 'emerald', color: '#10B981', label: 'Emerald' },
            { value: 'rose', color: '#F43F5E', label: 'Rose' },
          ]}
        />
      </TweakSection>
      <TweakSection label="Typography">
        <TweakRadio
          label="Type mood"
          value={t.mood}
          onChange={v => setTweak('mood', v)}
          options={[
            { value: 'technical', label: 'Technical' },
            { value: 'editorial', label: 'Editorial' },
            { value: 'clean', label: 'Clean' },
          ]}
        />
      </TweakSection>
      <TweakSection label="Details">
        <TweakToggle
          label="Grid overlay"
          value={t.gridVisible}
          onChange={v => setTweak('gridVisible', v)}
        />
      </TweakSection>
    </TweaksPanel>
  );
}

const tweaksRoot = document.createElement('div');
tweaksRoot.id = 'tweaks-root';
document.body.appendChild(tweaksRoot);
ReactDOM.createRoot(tweaksRoot).render(<TweaksApp />);
