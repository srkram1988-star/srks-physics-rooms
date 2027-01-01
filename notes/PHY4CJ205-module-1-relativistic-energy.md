---
title: "Kinetic Energy, Total Energy and Rest Energy"
date: 2027-01-01
order: 13
unit: 7
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.7 (relativistic kinetic energy, total energy and rest energy). This note explains the ideas in my own words.

## 1. Relativistic kinetic energy

As in classical physics, the kinetic energy is the **work** done to bring the particle from rest to the speed v. We use F = dp/dt with the relativistic momentum.

### Derivation

$$
K=\int F\,dx=\int\frac{dp}{dt}\,dx=\int v\,dp
$$

Integrate by parts, d(pv) = v dp + p dv:

$$
K=pv-\int_0^v p\,dv=\frac{mv^2}{\sqrt{1-v^2/c^2}}-\int_0^v\frac{mv\,dv}{\sqrt{1-v^2/c^2}}
$$

The last integral is −mc²√(1 − v²/c²), taken between 0 and v:

$$
K=\frac{mv^2}{\sqrt{1-v^2/c^2}}+mc^2\sqrt{1-v^2/c^2}-mc^2
$$

Put the first two terms over one root. The top is mv² + mc²(1 − v²/c²) = mc²:

$$
\boxed{K=\frac{mc^2}{\sqrt{1-v^2/c^2}}-mc^2}
$$

### The slow limit

For v much smaller than c use 1/√(1 − x) ≈ 1 + x/2 + 3x²/8:

$$
K\approx mc^2\left(1+\frac{v^2}{2c^2}+\frac{3v^4}{8c^4}\right)-mc^2=\tfrac12mv^2+\tfrac38\frac{mv^4}{c^2}+\dots
$$

The first term is the old formula. The old formula is good to 1 % up to v = 0.115c.

> **SRK's tip:** Never put the relativistic mass into ½mv². The expression ½γmv² is **wrong**. K is the difference γmc² − mc².

## 2. Total energy and rest energy

K is the difference of two terms. Einstein gave each of them a meaning:

$$
E=\frac{mc^2}{\sqrt{1-v^2/c^2}}\ \ \text{(total energy)},\qquad E_0=mc^2\ \ \text{(rest energy)}
$$

$$
\boxed{E=K+E_0}
$$

A body has the energy **mc² even at rest**. Mass is a form of energy. When a body gives away energy and stays at rest, its mass becomes smaller by Δm = ΔE/c². When a body is heated or a spring is pressed, its mass grows a little.

| Particle | mc² |
|---|---|
| electron | 0.511 MeV |
| muon | 105.7 MeV |
| pion π± | 139.6 MeV |
| proton | 938.3 MeV |
| neutron | 939.6 MeV |

## 3. Energy and momentum

Often we know p and not v. Square E and pc:

$$
E^2=\frac{m^2c^4}{1-v^2/c^2},\qquad (pc)^2=\frac{m^2v^2c^2}{1-v^2/c^2}
$$

Subtract:

$$
E^2-(pc)^2=\frac{m^2c^4\,(1-v^2/c^2)}{1-v^2/c^2}=m^2c^4
$$

$$
\boxed{E^2=(pc)^2+(mc^2)^2}
$$

It looks like Pythagoras: E is the long side of a right triangle with the sides pc and mc².

### Two more useful relations

- Divide p by E: v/c = pc/E.
- With E = K + mc²: pc = √(K² + 2Kmc²).

### Very fast particles and massless particles

If E is much larger than mc², then E ≈ pc and v ≈ c. This is the **extreme relativistic** case. A particle with **m = 0** must have E = pc exactly and must always move at c. The photon is such a particle.

[[sim:mrener]]

## 4. Physical significance

- K has no upper limit, but v has. At an accelerator the energy of an electron can be doubled again and again while its speed hardly changes.
- Energy and mass are not two separate things that are conserved one by one. In the next unit mass turns into kinetic energy and back.
- One gram of matter corresponds to (10⁻³)(9 × 10¹⁶) = 9 × 10¹³ J, about 25 million kilowatt-hours.

## 5. Worked examples

### Example A: the proton at 0.86c

γ = 1.96. E = 1.96 × 938 = **1837 MeV** and K = 1837 − 938 = **899 MeV**. Check: √(1580² + 938²) = 1837 MeV.

### Example B: an electron of 10 MeV

E = 10 + 0.511 = 10.511 MeV. Then pc = √(10.511² − 0.511²) = 10.5 MeV, so p = **10.5 MeV/c**, and v/c = pc/E = 10.498/10.511 = **0.9988**. The classical formula gives v = 6.3c, which has no meaning.

### Example C: electrons of 50 GeV

Here mc²/E is very small, and v/c = √(1 − (mc²/E)²) ≈ 1 − ½(mc²/E)². So

$$
c-v\approx\frac{c}{2}\left(\frac{0.511\ \text{MeV}}{50\,000\ \text{MeV}}\right)^2=1.6\times10^{-2}\ \text{m/s}=1.6\ \text{cm/s}
$$

The electrons lose against light by only 1.6 cm in every second.

### Example D: the Sun loses mass

At the Earth, 1.5 × 10¹¹ m from the Sun, sunlight brings 1.4 × 10³ W to each square metre. The Sun sends out P = 4π(1.5 × 10¹¹)²(1.4 × 10³) = 4.0 × 10²⁶ W. So every second it loses

$$
\frac{\Delta m}{\Delta t}=\frac{P}{c^2}=\frac{4.0\times10^{26}}{9\times10^{16}}=4.4\times10^9\ \text{kg/s}
$$

It has 2 × 10³⁰ kg, so this can go on for a very long time.

### Example E: warm copper

1 g of copper heated from 0 to 100 °C takes in 0.40 × 100 = 40 J. Its mass grows by 40/c² = **4.5 × 10⁻¹⁶ kg**. No balance can show this.

## 6. Summary

> **Summary:** K = mc²/√(1 − v²/c²) − mc², E = K + mc², E₀ = mc² and E² = (pc)² + (mc²)². Also v/c = pc/E. For a fast particle E ≈ pc. A particle without mass always moves at c.
