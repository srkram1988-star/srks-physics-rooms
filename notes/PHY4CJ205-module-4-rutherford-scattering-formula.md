---
title: "The Rutherford Scattering Formula and Its Experimental Verification"
date: 2026-12-27
order: 4
unit: 22
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 6.3 (Rutherford scattering formula and its verification). This note explains the ideas in my own words.

Our syllabus leaves out the derivation of this formula. You must know the formula, what each part means, and how it was tested.

## 1. The formula

A beam of particles of charge ze and energy K falls on a foil of thickness t with n nuclei of charge Ze in each unit volume. A detector stands at a distance r from the foil, at angle θ. The part of the particles that hits each unit area of the detector is

$$
N(\theta)=\frac{nt}{4r^2}\left(\frac{zZ}{2K}\right)^2\left(\frac{e^2}{4\pi\varepsilon_0}\right)^2\frac{1}{\sin^4(\theta/2)}
$$

This is the **Rutherford scattering formula** (1911).

| Part | Why it is there |
|---|---|
| nt | nuclei in the way per unit area: more nuclei, more hits |
| 1/r² | the particles spread out over a larger sphere |
| (zZ)² | stronger push |
| 1/K² | fast particles are harder to turn |
| 1/sin⁴(θ/2) | far more particles pass at a distance than close by |

The number of nuclei is n = ρN_A/M, with M the molar mass.

## 2. The four tests

The formula makes four clear predictions. Geiger and Marsden tested every one of them by 1913, counting flashes of light on a small screen by eye, in the dark.

**Test 1: N ∝ t.** They used foils of different thickness at one angle. Twice the thickness gave twice the count. This also proves **single** scattering. With many small pushes the most likely angle would grow as √t.

**Test 2: N ∝ Z².** They used foils of gold, silver, copper, aluminium and others. After correcting for the number of atoms, the counts followed Z².

**Test 3: N ∝ 1/K².** They slowed the alphas with thin sheets of mica. The number that was scattered rose exactly as 1/K².

**Test 4: N ∝ 1/sin⁴(θ/2).** They counted from 5° to 150°. The number changed by a factor of more than 10⁵, and the formula was right all the way.

[[sim:ruthtest]]

Four tests, four successes. The nuclear atom was accepted.

> **SRK's tip:** For most problems you never need the whole formula. Take a **ratio** of two counts: N₁/N₂ = (t₁/t₂)(Z₁/Z₂)²(K₂/K₁)² × sin⁴(θ₂/2)/sin⁴(θ₁/2). Everything else cancels.

## 3. Physical significance

The factor 1/sin⁴(θ/2) is the **fingerprint of the 1/r² force** between two points. If the alpha entered the nucleus, or if the charge were spread out, the counts would leave this curve. This is how the size of the nucleus was found later (next note).

The formula has no h in it. It comes from Newton’s mechanics alone. Yet quantum mechanics gives exactly the same result for the 1/r² force. This is a piece of luck, and it helped Rutherford a great deal.

**Mechanics comparison.** Throw darts blindly at a wall with a small bull’s-eye and large rings around it. Few hit the centre, many hit the outer rings, because these have more area. A small impact parameter is the bull’s-eye. That is why few alphas are turned far and many are turned a little.

## 4. Worked examples

### Example A: two angles

Compare 30° with 150°. sin⁴(75°)/sin⁴(15°) = 0.8705/0.004487 = **194**. Geiger and Marsden counted 7800 at 30° and 33 at 150°, a ratio of 236. The fall of a factor of about 200 is there, although the exact number needs small corrections.

### Example B: 60° and 90°

sin⁴45°/sin⁴30° = 0.25/0.0625 = **4**. Four times more alphas arrive at 60° than at 90°.

### Example C: the full formula

8 MeV alphas fall on a gold foil of 2.0 μm. A detector 10 cm away stands at 60°. n = 19.3 × 6.02 × 10²³/197 = 5.90 × 10²² cm⁻³ = 5.90 × 10²⁸ m⁻³. (zZ/2K)(e²/4πε₀) = 14.2 fm = 1.42 × 10⁻¹⁴ m.

$$
N=\frac{(5.90\times10^{28})(2.0\times10^{-6})}{4(0.10)^2}(1.42\times10^{-14})^2\times16=9.5\times10^{-3}\ \text{m}^{-2}
$$

That is 9.5 × 10⁻⁷ of the beam on each cm². With 10⁶ alphas per second, a detector of 1 cm² counts about one per second.

### Example D: copper instead of gold

With the same number of nuclei per unit area, the count falls by (29/79)² = **0.135**.

## 5. Summary

> **Summary:** N(θ) = (nt/4r²)(zZ/2K)²(e²/4πε₀)²/sin⁴(θ/2). Geiger and Marsden confirmed that N ∝ t, Z², 1/K² and 1/sin⁴(θ/2). So the positive charge of the atom is concentrated in a nucleus, and each large turn comes from one meeting with it.
