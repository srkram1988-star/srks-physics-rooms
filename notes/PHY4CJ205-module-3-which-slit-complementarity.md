---
title: "Through Which Slit Does the Particle Pass?"
date: 2026-12-27
order: 4
unit: 17
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 4.2 (through which slit does the particle pass?). This note explains the ideas in my own words.

## 1. The question

An electron makes one spot on the screen, so it seems natural to say that it went through slit 1 **or** slit 2. Let us find out. Put a small detector behind the slits, one that notes which slit was used and lets the electron go on.

The detector works. It never finds half an electron, always a whole one at one slit. But look at the screen: **the fringes have gone**. Only one broad patch is left.

[[sim:eslit w=on]]

Switch the detector off, and the fringes come back.

## 2. Why the fringes vanish

To see an electron we must touch it with something, for example light. Look at the best we can do.

- To tell two slits d apart, the light must have a wavelength λ′ not larger than d.
- Its photons then have momentum of at least h/d.
- A photon that bounces off the electron can give it a sideways push of about h/d.
- The electron with momentum p is then turned by an angle of about (h/d)/p = **λ/d**.

But λ/d is just the angle between neighbouring bright fringes. So the push is large enough to move an electron from a bright place to a dark one. All fringes are smeared out.

$$
\frac{\Delta p}{p}\sim\frac{h/d}{h/\lambda}=\frac{\lambda}{d}=\text{angle between fringes}
$$

Use weaker light? Then there are fewer photons, and some electrons are missed. The missed ones make fringes, the seen ones do not. Use light of longer wavelength? The push is gentler and the fringes return, but now we cannot tell which slit it was. Nature leaves no way round.

> **SRK's tip:** Do not say “the detector was clumsy”. Any detector, however good, that **can tell the slit** removes the fringes. If it cannot tell the slit, the fringes stay.

## 3. Complementarity

Niels Bohr called this the **principle of complementarity**. The wave picture and the particle picture are both needed, but one experiment shows only one of them.

- Ask “which slit?” and you get a particle answer. The fringes are lost.
- Ask “what is the pattern?” and you get a wave answer. The slit is unknown.

So “which slit did it use?” has no answer when fringes are seen. It is not that the electron used one slit and we do not know which. An electron that uses only one slit does not make double-slit fringes.

**Mechanics comparison.** Take a coin. You can look at its head or at its tail, never at both in one look, yet both belong to the coin. The comparison is not perfect: the coin has a tail even when you see the head. The electron has no definite path unless the experiment makes one.

## 4. The numbers for a slit experiment

If the slit is known, the place of the electron is known to about Δy ~ d/2. By the uncertainty relation (Unit 19) its sideways momentum must then be uncertain by at least

$$
\Delta p_y\ge\frac{\hbar}{2(d/2)}=\frac{\hbar}{d}
$$

This makes an angle ħ/(pd) = λ/(2πd), which already covers a good part of a fringe. This is the smallest possible disturbance. Real detectors push more.

## 5. Worked example

Electrons with λ = 0.10 nm meet two slits 50 nm apart, and the screen is 1 m away.

- Fringe spacing: Δy = λD/d = 0.10 × 1 m/50 = **2.0 mm**.
- To see which slit, use light with λ′ = 50 nm. Its photons have p′ = h/λ′ = 1.3 × 10⁻²⁶ kg m/s.
- The electron has p = h/λ = 6.6 × 10⁻²⁴ kg m/s. It is turned by up to p′/p = 0.002 rad.
- On the screen this is 0.002 × 1 m = **2.0 mm**, one whole fringe. The pattern is washed out.

## 6. Summary

> **Summary:** A detector that tells which slit was used destroys the fringes. The push needed to see the electron turns it by about λ/d, one fringe. Wave and particle behaviour are complementary: one experiment can show either, but not both at the same time.
