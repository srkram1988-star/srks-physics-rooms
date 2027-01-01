---
title: "The Optical Microscope and Its Limit"
order: 1
unit: 16
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, sections 7.1, 7.2 and 7.2.1 (Figs. 7.1 to 7.3, Box 7.2). This note explains the ideas in my own words.

## 1. Seeing small things

A thing looks large when it fills a large **angle** at the eye. Bring it closer and the angle grows. But nearer than about **25 cm** the eye cannot focus. At this distance a normal eye can separate two points about **0.1 mm (100 μm)** apart.

A lens lets us bring the object much closer and still see it clearly. The angle becomes larger, and the **magnification** is

$$
M=\frac{\theta'}{\theta}
$$

with $\theta'$ the angle seen with the instrument and $\theta$ the angle seen by the naked eye at 25 cm.

## 2. The compound microscope (Fig. 7.2)

Two lenses work one after the other.

1. The **objective** (short focal length $f_1$) makes a real, large image of the object inside the tube.
2. The **eyepiece** (focal length $f_2$) works as a magnifying glass and shows this image larger still.

With $x$ the distance from the focus of the objective to the first image (about 16 cm),

$$
M=-\frac{x}{f_1}\times\frac{25\ \text{cm}}{f_2}
$$

The minus sign says that the image is upside down. In a microscope with more parts, the total is the product of the parts: objective × eyepiece × camera and other factors.

## 3. Why can we not magnify for ever?

Light is a wave. Each point of the object becomes a small disc with rings in the image, the **Airy pattern**. Two points closer than the size of this disc cannot be separated.

[[sim:nopt]]

**What to see.** Bring the two points together until the dip between them disappears. Then increase θ or put oil under the lens, and the dip comes back. Magnification does not appear in this experiment at all.

The smallest distance that can be resolved is

$$
R=\frac{\lambda}{2\,n\sin\theta}=\frac{\lambda}{2\,NA}
$$

| Symbol | Meaning |
|---|---|
| $\lambda$ | wavelength of the light |
| $n$ | refractive index of the medium between sample and lens |
| $\theta$ | half the angle of the cone of light that enters the lens |
| $NA=n\sin\theta$ | **numerical aperture** |

Another common form is the Rayleigh condition $0.61\lambda/NA$. It asks for a slightly deeper dip, so its number is a little larger.

With the best lens ($NA\approx1.4$) and green light, $R\approx0.2\ \mu$m. This is the limit of ordinary light microscopes. A nanoparticle of 20 nm is ten times smaller.

> **SRK's tip:** **Magnification** makes a picture bigger. **Resolution** makes it richer. Bigger without richer is *empty magnification*, like zooming a blurred photo.

## 4. Two other words

- **Depth of focus:** how far we may move the sample up or down and still see it sharp. It gets smaller when $NA$ grows.
- **Contrast:** parts of the sample must differ in brightness or colour. A rough surface sends light away from the detector and looks dark, and a flat one looks bright (Fig. 7.3).

**Mechanics comparison.** Water waves do not notice a thin stick in a pond. They go round it and no shadow is left. A large rock throws a shadow. A wave can tell us only about objects that are not much smaller than its wavelength.

## 5. How to do better?

$R$ falls when $\lambda$ falls. Ultraviolet helps a little. **Electrons** of 100 keV have a wavelength 100 000 times shorter than light. That is the idea of the electron microscope.

## 6. Worked examples

### Example A: resolution in air

$\lambda=550$ nm and $NA=0.95$: $R=550/1.90=$ **289 nm**.

### Example B: with oil

$NA=1.4$: $R=550/2.8=$ **196 nm**, about 0.2 μm.

### Example C: magnification

$x=16$ cm, $f_1=4$ mm, $f_2=25$ mm.

$$
M=-\frac{16}{0.4}\times\frac{25}{2.5}=-400
$$

### Example D: useful magnification

To make 0.2 μm look as large as the 100 μm which the eye can separate we need $100/0.2=$ **500 times**. Up to about 1000 times is comfortable. More is empty.

## 7. Summary

> **Summary:** A microscope increases the angle at which we see an object. For two lenses $M=-(x/f_1)(25/f_2)$. Because light is a wave, two points closer than $R=\lambda/2NA$ cannot be separated, whatever the magnification. The best light microscope reaches about 0.2 μm. To see nanoparticles we need a shorter wavelength.
