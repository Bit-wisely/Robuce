# Robotics Club UCE Project Rules & Coding Templates

This document outlines the templates for future additions of Team Members and Past Events to maintain consistency in style, layout, and functionality.

---

## 1. Team Member Card Template (ID Card Style)

Add new members to the grid inside `team.html` (`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">`) using this structure:

```html
<!-- Member: [Name] -->
<div class="group flex flex-row overflow-hidden relative rounded-2xl border border-white/10 glass-panel max-w-[420px] mx-auto w-full aspect-[5/8] hover:border-brand-[COLOR]/40 transition-all duration-300 hover:shadow-2xl">
    <!-- Left vertical column (vertical name tag) -->
    <div class="w-1/3 bg-white/5 flex items-center justify-start p-4 border-r border-white/5 select-none relative overflow-hidden">
        <div class="absolute -left-16 -top-16 h-32 w-32 rounded-full bg-brand-[COLOR]/5 blur-2xl"></div>
        <div class="flex flex-col justify-between items-start h-full py-8 text-left uppercase tracking-[0.15em] font-mono text-xl sm:text-2xl lg:text-3xl" style="writing-mode: vertical-rl; transform: rotate(180deg);">
            <span class="font-black text-white leading-none">[FIRST_NAME]</span>
            <span class="font-light text-slate-400 leading-none">[LAST_NAME]</span>
        </div>
    </div>
    
    <!-- Right side details -->
    <div class="w-2/3 p-6 flex flex-col justify-between text-left space-y-4 bg-black/80">
        <!-- Top Logo -->
        <div class="flex justify-end items-center">
            <img src="assets/images/logo.png" class="h-8 w-auto opacity-80 object-contain" alt="Robotics Logo">
        </div>
        
        <!-- Role Info -->
        <div class="space-y-1 pt-2">
            <h4 class="text-base sm:text-lg font-black text-white uppercase tracking-wider leading-tight">[ROLE_NAME]</h4>
            <div class="h-[2px] w-10 bg-brand-[COLOR] my-2"></div>
            <span class="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">Cadet ID: RC-2026-[ID]</span>
        </div>
        
        <!-- Bio/Expertise -->
        <p class="text-[10px] text-slate-400 font-mono leading-relaxed">
            Expertise: [BIO_TEXT].
        </p>
        
        <!-- Graphic/Icon representation as portrait -->
        <div class="flex-1 flex items-end justify-center pt-2">
            <div class="w-full aspect-[4/3] rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:border-brand-[COLOR]/30 transition-all">
                <i class="fa-solid fa-[ICON_CLASS] text-4xl text-brand-[COLOR]"></i>
            </div>
        </div>
    </div>
</div>
```

*Replace placeholders:*
- `[COLOR]`: `pink` | `orange` | `cyan`
- `[ICON_CLASS]`: FontAwesome class e.g. `user-astronaut`, `user-tie`, `code`, `microchip`

---

## 2. Past Event Card & Modal Data Template

### Card Markup (events.html)
Add new completed events inside the grid (`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">`):

```html
<!-- Event: [Title] -->
<div onclick="openEventModal('[EVENT_ID]')" class="p-6 glass-panel rounded-2xl hover:border-brand-[COLOR]/35 transition-all duration-300 cursor-pointer hover:scale-[1.02] space-y-4 shadow-xl flex flex-col justify-between">
    <div class="space-y-4 text-left">
        <div class="w-10 h-10 rounded-xl bg-brand-[COLOR]/10 flex items-center justify-center text-brand-[COLOR]">
            <i class="fa-solid fa-[ICON_CLASS] text-lg"></i>
        </div>
        <div>
            <span class="text-[9px] font-mono text-brand-[COLOR] uppercase tracking-widest block">[CATEGORY_NAME]</span>
            <h3 class="text-lg font-bold text-white">[EVENT_TITLE]</h3>
        </div>
        <p class="text-xs text-slate-300 font-mono leading-relaxed">
            [SHORT_CARD_DESCRIPTION]
        </p>
    </div>
    <span class="text-[9px] font-mono text-slate-500 mt-2 block border-t border-white/5 pt-2 text-left">COLLEGE LEVEL // COMPLETED // CLICK FOR DETAILS</span>
</div>
```

### Slideshow Javascript Data (events.html script block)
Append details of the event inside the `pastEventsData` dictionary:

```javascript
    '[EVENT_ID]': {
        title: '[EVENT_TITLE]',
        category: '[CATEGORY_NAME]',
        desc: '[DETAILED_PARAGRAPH_ABOUT_THE_EVENT]',
        slides: [
            '[ PHOTO PLACEHOLDER A ]',
            '[ PHOTO PLACEHOLDER B ]',
            '[ PHOTO PLACEHOLDER C ]'
        ]
    }
```
