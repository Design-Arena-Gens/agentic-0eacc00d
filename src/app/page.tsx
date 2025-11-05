"use client";

import { ChangeEvent, useMemo, useState } from "react";

type VoiceTone = "Bold Visionary" | "Playful Social" | "Earth Friendly" | "Luxury Minimal";

type ProductContent = {
  label: string;
  tagline: string;
  headline: string;
  description: string;
  cta: string;
};

type ProductPreset = {
  id: string;
  title: string;
  image: string;
  alt: string;
  voice: VoiceTone;
  content: ProductContent;
};

const PRESETS: ProductPreset[] = [
  {
    id: "aurora-sneaker",
    title: "Aurora Sneaker",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    alt: "Minimalist white sneakers floating with soft shadows",
    voice: "Bold Visionary",
    content: {
      label: "New drop",
      tagline: "Hyperspeed for your everyday hustle",
      headline: "Aurora React High-Impact Runner",
      description:
        "Engineered knit, adaptive cushioning, and a sculpted silhouette fused into the ultimate statement sneaker. Built to move with you—from rapid commutes to midnight missions.",
      cta: "Unlock Early Access"
    }
  },
  {
    id: "heirloom-mug",
    title: "Heirloom Mug",
    image:
      "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80",
    alt: "Stacked ceramic mugs on a wooden table",
    voice: "Earth Friendly",
    content: {
      label: "Small batch",
      tagline: "Hand-thrown, kiln-fired, soul warming",
      headline: "Heirloom Stoneware Mugs",
      description:
        "Sustainably sourced clay, natural ash glazes, and an ergonomic form factor. Each mug is fired twice for resilience and retains heat for your slow mornings.",
      cta: "Reserve Your Set"
    }
  },
  {
    id: "vista-headphones",
    title: "Vista Headphones",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=640&q=80",
    alt: "High end headphones on blue background",
    voice: "Luxury Minimal",
    content: {
      label: "Limited release",
      tagline: "Sculpted silence. Tuned for those who obsess over detail.",
      headline: "Vista XR Noise-Canceled Studio Headphones",
      description:
        "Carbon composite arms, memory foam cushions, and adaptive spatial audio calibrate to your environment. Let the outside dissolve while you stay in flow.",
      cta: "Book A Listening Session"
    }
  },
  {
    id: "glimmer-lamp",
    title: "Glimmer Lamp",
    image:
      "https://images.unsplash.com/photo-1545156521-77bd85671d30?auto=format&fit=crop&w=640&q=80",
    alt: "Ambient bedside lamp glowing softly",
    voice: "Playful Social",
    content: {
      label: "Mood switch",
      tagline: "Tap once, let the vibe shift",
      headline: "Glimmer Prism Smart Lamp",
      description:
        "A pocket-sized light-sculpture with 12 ambient scenes, gesture control, and Bluetooth mood sync. Paint your space with color that reacts to your soundtrack.",
      cta: "Sync My Space"
    }
  }
];

const TONE_PROMPTS: Record<VoiceTone, string> = {
  "Bold Visionary": "Command attention with confident, future-focused copy that suits high-energy launches.",
  "Playful Social": "Keep it light and upbeat. Celebrate personal vibes and social storytelling moments.",
  "Earth Friendly": "Lean into sustainability, craftsmanship, and care. Center mindful living and ethical production.",
  "Luxury Minimal": "Aim for sleek, efficient language that signals premium quality and refined design."
};

type AgentTranscript = {
  id: number;
  action: string;
};

const createTranscript = (voice: VoiceTone, preset: ProductPreset): AgentTranscript[] => [
  {
    id: 1,
    action: `Analyzing ${preset.title} brand DNA in ${voice.toLowerCase()} voice profile`
  },
  {
    id: 2,
    action: "Synthesizing product differentiators and emotional trigger points"
  },
  {
    id: 3,
    action: "Generating aligned visual treatments and copy tone variations"
  },
  {
    id: 4,
    action: "Ready. Apply adjustments or tweak voice and imagery."
  }
];

const FRESH_CTA = [
  "Start My Trial",
  "Get The Drop",
  "Join The Waitlist",
  "Activate My Kit",
  "Claim Intro Offer"
];

const HEADLINE_TEMPLATES: Array<(name: string) => string> = [
  (name) => `${name} Redefines Everyday Performance`,
  (name) => `Meet ${name}: Crafted For The Way You Move`,
  (name) => `${name} Turns First Impressions Electric`,
  (name) => `Why ${name} Becomes Everyone's Fast Favorite`
];

const DESCRIPTION_TEMPLATES: Array<(preset: ProductPreset) => string> = [
  (preset) =>
    `Layered with signature materials and a ${preset.voice.toLowerCase()} voice, ${preset.title} is engineered for audiences ready to upgrade their ritual.`,
  (preset) =>
    `From tactile finishes to elevated ergonomics, every detail keeps your community coming back for more.`,
  (preset) =>
    `Plug it into your launch plan and pair with bite-size social teasers. The end result: a product story that actually converts.`
];

export default function HomePage() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(PRESETS[0].id);
  const [imageUrl, setImageUrl] = useState<string>(PRESETS[0].image);
  const [imageAlt, setImageAlt] = useState<string>(PRESETS[0].alt);
  const [label, setLabel] = useState<string>(PRESETS[0].content.label);
  const [tagline, setTagline] = useState<string>(PRESETS[0].content.tagline);
  const [headline, setHeadline] = useState<string>(PRESETS[0].content.headline);
  const [description, setDescription] = useState<string>(PRESETS[0].content.description);
  const [cta, setCta] = useState<string>(PRESETS[0].content.cta);
  const [voice, setVoice] = useState<VoiceTone>(PRESETS[0].voice);
  const [transcript, setTranscript] = useState<AgentTranscript[]>(createTranscript(voice, PRESETS[0]));
  const [customImageName, setCustomImageName] = useState<string>("");

  const selectedPreset = useMemo(
    () => PRESETS.find((preset) => preset.id === selectedPresetId) ?? PRESETS[0],
    [selectedPresetId]
  );

  const refreshCopy = () => {
    const randomHeadline = HEADLINE_TEMPLATES[Math.floor(Math.random() * HEADLINE_TEMPLATES.length)](
      selectedPreset.title
    );
    const randomDescription =
      DESCRIPTION_TEMPLATES[Math.floor(Math.random() * DESCRIPTION_TEMPLATES.length)](selectedPreset);
    const randomCTA = FRESH_CTA[Math.floor(Math.random() * FRESH_CTA.length)];

    setHeadline(randomHeadline);
    setDescription(randomDescription);
    setCta(randomCTA);
    setTranscript(createTranscript(voice, selectedPreset));
  };

  const handlePresetSelect = (preset: ProductPreset) => {
    setSelectedPresetId(preset.id);
    setImageUrl(preset.image);
    setImageAlt(preset.alt);
    setLabel(preset.content.label);
    setTagline(preset.content.tagline);
    setHeadline(preset.content.headline);
    setDescription(preset.content.description);
    setCta(preset.content.cta);
    setVoice(preset.voice);
    setCustomImageName("");
    setTranscript(createTranscript(preset.voice, preset));
  };

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setImageUrl(objectUrl);
    setImageAlt(file.name);
    setCustomImageName(file.name);
    setTranscript((prev) => [
      { id: Date.now(), action: `Swapped product visual with upload: ${file.name}` },
      ...prev.slice(0, 3)
    ]);
  };

  const handleImageUrl = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value;
    setImageUrl(next);
    setCustomImageName("External URL");
  };

  const handleReset = () => {
    handlePresetSelect(PRESETS[0]);
  };

  return (
    <div className="grid" role="main">
      <section className="panel">
        <span className="pill">Agent Assist</span>
        <h1>Transform any product drop into a magnetic story.</h1>
        <p className="helper">
          Upload a fresh hero shot or pick a preset and let the agent remix your launch copy instantly.
          Toggle tone of voice, adjust positioning, and ship the page straight to your storefront.
        </p>
      </section>

      <section className="editor-grid">
        <div className="panel">
          <h2>Product Controls</h2>
          <p className="helper">Tailor the hero copy and imagery—everything updates in real time.</p>

          <div className="field-group">
            <label htmlFor="voice">Voice profile</label>
            <select
              id="voice"
              value={voice}
              onChange={(event) => {
                const newVoice = event.target.value as VoiceTone;
                setVoice(newVoice);
                setTranscript(createTranscript(newVoice, selectedPreset));
              }}
            >
              <option value="Bold Visionary">Bold Visionary</option>
              <option value="Playful Social">Playful Social</option>
              <option value="Earth Friendly">Earth Friendly</option>
              <option value="Luxury Minimal">Luxury Minimal</option>
            </select>
          </div>

          <div className="voice-suggestion">
            <span>🧠</span>
            <span>
              <strong>Agent tip:</strong> {TONE_PROMPTS[voice]}
            </span>
          </div>

          <div className="field-group">
            <label htmlFor="label">Label</label>
            <input
              id="label"
              value={label}
              onChange={(event) => setLabel(event.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="tagline">Tagline</label>
            <input
              id="tagline"
              value={tagline}
              onChange={(event) => setTagline(event.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="headline">Headline</label>
            <textarea
              id="headline"
              rows={2}
              value={headline}
              onChange={(event) => setHeadline(event.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              rows={4}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="cta">Call to action</label>
            <input
              id="cta"
              value={cta}
              onChange={(event) => setCta(event.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="imageUrl">Image URL</label>
            <input
              id="imageUrl"
              placeholder="https://"
              value={imageUrl}
              onChange={handleImageUrl}
            />
          </div>

          <div className="field-group">
            <label htmlFor="imageUpload">Upload product image</label>
            <input
              id="imageUpload"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
            />
            {customImageName && <span className="helper">Using: {customImageName}</span>}
          </div>

          <div className="actions">
            <button type="button" className="btn btn-primary" onClick={refreshCopy}>
              Remix Copy
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleReset}>
              Reset Preset
            </button>
          </div>
        </div>

        <div className="panel product-preview">
          <div className="hero" aria-live="polite">
            <span className="pill">{label || "New"}</span>
            <span className="hero-tagline">{tagline}</span>
            <h2 className="hero-title">{headline}</h2>
            <p className="hero-copy">{description}</p>
            <button className="hero-cta" type="button">
              <span>{cta}</span>
              <span>→</span>
            </button>
            <figure className="hero-visual">
              <img src={imageUrl} alt={imageAlt || headline} />
              <figcaption>{imageAlt}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="editor-grid">
        <div className="panel">
          <h2>Image Presets</h2>
          <p className="helper">
            Rapidly test visuals that align with your product positioning. Click any preset to make it
            the hero image.
          </p>
          <div className="preset-grid">
            {PRESETS.map((preset) => (
              <button
                type="button"
                key={preset.id}
                className={`preset-card ${preset.id === selectedPresetId ? "selected" : ""}`}
                onClick={() => handlePresetSelect(preset)}
              >
                <img src={preset.image} alt={preset.alt} />
                <span>{preset.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="panel">
          <h2>Agent Transcript</h2>
          <p className="helper">Peek under the hood to see how the hem MR agent updates your drop.</p>
          <div className="transcript">
            {transcript.map((step) => (
              <div key={step.id}>• {step.action}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
