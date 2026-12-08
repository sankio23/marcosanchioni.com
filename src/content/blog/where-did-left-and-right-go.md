---
title: "Where Did Left and Right Go?"
description: "In 1957 a cobalt experiment showed that the weak interaction tells a process from its mirror image. A note on what it means to say that nature distinguishes left from right, from Kant's hands to the Ozma problem."
date: 2026-12-15
hero: "/assets/where-did-left-and-right-go-hero.webp"
heroAlt: "Pieces of electrolytically refined cobalt metal next to a polished one-centimetre cobalt cube, on a pale grey background."
thumb: "/assets/where-did-left-and-right-go-thumb.webp"
share: "/assets/where-did-left-and-right-go-share.jpg"
heroCredit: "Cobalt metal, photograph by Alchemist-hp, Wikimedia Commons, Free Art License"
heroCreditUrl: "https://commons.wikimedia.org/wiki/File:Kobalt_electrolytic_and_1cm3_cube.jpg"
heroTheme: "light"
tags: ["philosophy of physics", "parity", "Kant"]
unlisted: true
---

Last June, reading Weinberg's *The Quantum Theory of Fields* with a group of colleagues, we spent a session on parity. For most of the twentieth century physicists took for granted that the laws of nature are indifferent to it. In 1957 this turned out to be false. The usual way of stating the result is that nature distinguishes left from right. Since then I have been trying to understand what that sentence means.

Parity is the operation that reverses the three directions of space at once, sending every point to the point opposite it through the origin:

$$P:\ (x,\,y,\,z)\ \longmapsto\ (-x,\,-y,\,-z).$$

An ordinary mirror does a little less. It reverses only the direction perpendicular to its surface, so that a mirror lying in the plane $z=0$ sends $(x,y,z)$ to $(x,y,-z)$. The two operations differ by a rotation of half a turn about the $z$ axis, which takes $(x,y,-z)$ to $(-x,-y,-z)$. Physicists assume that the laws do not change when the apparatus is rotated, so a theory indifferent to parity is indifferent to mirrors, and the other way round. Neither operation can be obtained by rotating: a rotation can bring an object into any orientation, but it never turns it into its mirror image.

Parity acts differently on different quantities. A position $\mathbf r$ or a momentum $\mathbf p$ changes sign. An angular momentum does not. It is defined as $\mathbf L = \mathbf r \times \mathbf p$, and when both factors change sign the product stays the same:

$$\mathbf L\ \longmapsto\ (-\mathbf r)\times(-\mathbf p) = \mathbf L .$$

The spin of a particle behaves in the same way. Under parity a spinning top keeps its axis and sense of rotation and moves off in the opposite direction. This difference between the arrows that flip and the arrows that stay is what made the experiment of 1957 possible.

A law conserves parity if, whenever a process is possible, the process obtained from it by applying $P$ is possible too. In quantum mechanics $P$ acts on states, and a state that $P$ leaves unchanged up to a sign has a definite parity, $+1$ or $-1$:

$$P\,|\psi\rangle = \pm\,|\psi\rangle .$$

Parities multiply. If parity is conserved, the parity of a particle before it decays equals the product of the parities of the particles it decays into.

The question is older than physics. In 1768 Kant published a short essay on the first ground of the distinction of regions in space.[^kant] Its argument begins with a single hand. Imagine a universe that contains nothing but one human hand: is it a left hand or a right one? Kant answered that it must be one or the other, and that nothing in the hand itself can settle which. A left and a right hand agree in every internal relation, with the same lengths, the same angles and the same order of fingers, and yet no rigid motion turns one into the other. Kant called such pairs incongruent counterparts. He concluded that the difference between them is grounded in space itself, which must therefore be more than a system of relations between bodies.

<figure class="figure">
<svg viewBox="0 0 600 320" role="img" aria-label="A left hand and a right hand seen from the back, drawn as mirror images of each other on either side of a dashed line." xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;max-width:600px;display:block;margin:0 auto">
<g fill="#5f646b">
<g transform="translate(600,0) scale(-1,1) translate(350,20)"><rect x="40" y="105" width="100" height="115" rx="24"/><rect x="42" y="42" width="22" height="108" rx="11.0"/><rect x="67" y="26" width="22" height="124" rx="11.0"/><rect x="92" y="36" width="22" height="114" rx="11.0"/><rect x="117" y="62" width="20" height="88" rx="10.0"/><rect x="30" y="95" width="26" height="92" rx="13" transform="rotate(-30 50 185)"/><rect x="60" y="200" width="62" height="60" rx="8"/></g>
<g transform="translate(350,20)"><rect x="40" y="105" width="100" height="115" rx="24"/><rect x="42" y="42" width="22" height="108" rx="11.0"/><rect x="67" y="26" width="22" height="124" rx="11.0"/><rect x="92" y="36" width="22" height="114" rx="11.0"/><rect x="117" y="62" width="20" height="88" rx="10.0"/><rect x="30" y="95" width="26" height="92" rx="13" transform="rotate(-30 50 185)"/><rect x="60" y="200" width="62" height="60" rx="8"/></g>
</g>
<line x1="300" y1="20" x2="300" y2="280" stroke="#b6f04a" stroke-width="1.6" stroke-dasharray="6 6"/>
<g font-family="Inter, system-ui, sans-serif" font-size="11" letter-spacing=".08em" fill="rgba(185,190,196,.68)" text-anchor="middle">
<text x="170" y="306">LEFT</text><text x="430" y="306">RIGHT</text><text x="300" y="306" fill="#b6f04a">MIRROR</text>
</g>
</svg>
<figcaption>Kant's incongruent counterparts: a left and a right hand, seen from the back. Every length and every angle in one hand is matched in the other, and yet no rotation, in the plane or out of it, carries one onto the other. A reflection does.</figcaption>
</figure>

For a long time physics seemed to side with the mirror. Film an experiment through a mirror and the film shows a process that obeys the same laws as the original. Parity conservation is the precise form of this idea: the mirror image of any possible process is also possible. The principle was so well established that it decided what physicists were prepared to believe. In 1929 Hermann Weyl wrote down an equation for a particle with two components, and Pauli rejected it a few years later because it was not symmetric under reflection.[^weyl] The equation stayed in the literature, unused, for almost thirty years.

In the early 1950s the principle produced a puzzle. Two particles found in cosmic rays, called tau and theta, decayed in different ways: the theta into two pions, the tau into three. Each pion has parity $-1$. Two pions coming from a particle without spin have parity $(-1)^2=+1$, and Richard Dalitz showed that the three pions of the tau have parity $-1$.[^dalitz] If parity is conserved in the decay, the theta has parity $+1$ and the tau $-1$, and they had to be different particles. As measurements improved, their masses and lifetimes came closer and closer, until the two particles agreed within the errors in everything except the way they decayed. Physicists accepted the coincidence and kept the symmetry. Two particles with the same mass and the same lifetime, for no reason anyone could give, seemed a smaller price than a world able to tell itself from its mirror image.

In 1956 Tsung-Dao Lee and Chen-Ning Yang went through the evidence again.[^leeyang] Parity conservation had been tested many times in strong and electromagnetic processes, and never in weak ones, the processes responsible for radioactive beta decay. If the weak interaction does not respect the mirror, tau and theta can be a single particle, today called the kaon, which sometimes decays into two pions and sometimes into three. Lee and Yang also proposed experiments to settle the question.

Chien-Shiung Wu carried out the first one, with a group at the National Bureau of Standards in Washington.[^wu] She cooled nuclei of cobalt-60 to a few thousandths of a degree above absolute zero and aligned their spins with a magnetic field. Cobalt-60 decays by emitting electrons. Parity reverses the direction of every electron and leaves the spin of the nucleus as it is. If the decay conserved parity, an electron leaving at an angle $\theta$ from the spin and one leaving at the angle $\pi-\theta$ would be equally likely, and as many electrons would go along the spin as against it. They did not: the electrons came out mostly opposite to the spin. For nuclei perfectly aligned, the theory that later absorbed the result gives a distribution of the form

$$W(\theta)\ \propto\ 1-\frac{v}{c}\cos\theta ,$$

where $v$ is the speed of the electron. The term in $\cos\theta$ is the one that parity forbids, and here it is as large as it can be.

<figure class="figure">
<svg viewBox="0 0 600 350" role="img" aria-label="Two panels. On the left, a cobalt nucleus with its spin pointing up emits most electrons downwards, against the spin. On the right, its parity image: the spin still points up, and most electrons go upwards, along the spin." xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;max-width:600px;display:block;margin:0 auto">
<defs>
<marker id="wa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="rgba(185,190,196,.68)"/></marker>
<marker id="wl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#b6f04a"/></marker>
</defs>
<line x1="196.0" y1="184.1" x2="243.5" y2="266.3" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><line x1="190.7" y1="186.3" x2="215.3" y2="278.0" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><line x1="185.0" y1="187.0" x2="185.0" y2="282.0" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><line x1="179.3" y1="186.3" x2="154.7" y2="278.0" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><line x1="174.0" y1="184.1" x2="126.5" y2="266.3" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><line x1="180.4" y1="143.5" x2="173.1" y2="109.2" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><line x1="189.6" y1="143.5" x2="196.9" y2="109.2" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><circle cx="185" cy="165" r="16" fill="rgba(185,190,196,.25)" stroke="rgba(185,190,196,.68)" stroke-width="1.4"/><line x1="90" y1="200" x2="90" y2="125" stroke="#b6f04a" stroke-width="2.4" marker-end="url(#wl)"/><path d="M76 151 a14 5 0 1 0 28 0" fill="none" stroke="#b6f04a" stroke-width="1.4" marker-end="url(#wl)"/><text x="90" y="223" text-anchor="middle" font-family="Spectral, Georgia, serif" font-style="italic" font-size="18" fill="#b6f04a">spin</text>
<line x1="459.0" y1="145.9" x2="411.5" y2="63.7" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><line x1="464.3" y1="143.7" x2="439.7" y2="52.0" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><line x1="470.0" y1="143.0" x2="470.0" y2="48.0" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><line x1="475.7" y1="143.7" x2="500.3" y2="52.0" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><line x1="481.0" y1="145.9" x2="528.5" y2="63.7" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><line x1="474.6" y1="186.5" x2="481.9" y2="220.8" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><line x1="465.4" y1="186.5" x2="458.1" y2="220.8" stroke="rgba(185,190,196,.68)" stroke-width="1.6" marker-end="url(#wa)"/><circle cx="470" cy="165" r="16" fill="rgba(185,190,196,.25)" stroke="rgba(185,190,196,.68)" stroke-width="1.4"/><line x1="375" y1="200" x2="375" y2="125" stroke="#b6f04a" stroke-width="2.4" marker-end="url(#wl)"/><path d="M361 151 a14 5 0 1 0 28 0" fill="none" stroke="#b6f04a" stroke-width="1.4" marker-end="url(#wl)"/><text x="375" y="223" text-anchor="middle" font-family="Spectral, Georgia, serif" font-style="italic" font-size="18" fill="#b6f04a">spin</text>
<line x1="315" y1="25" x2="315" y2="310" stroke="rgba(185,190,196,.35)" stroke-width="1.2" stroke-dasharray="5 6"/>
<g font-family="Inter, system-ui, sans-serif" font-size="11" letter-spacing=".08em" fill="rgba(185,190,196,.68)" text-anchor="middle">
<text x="160" y="338">WHAT WU OBSERVED</text><text x="445" y="338">ITS PARITY IMAGE</text>
</g>
</svg>
<figcaption>The cobalt experiment and its parity image. Parity reverses the direction of every electron but leaves the spin of the nucleus as it is, since spin is an angular momentum. If parity were conserved, both pictures would describe possible experiments, and the electrons would go up and down in equal numbers. Only the left one occurs.</figcaption>
</figure>

In mid-January 1957, before the news had reached him, Pauli wrote to Victor Weisskopf that he did not believe "that the Lord is a weak left-hander" and that he was ready to bet a large sum on a symmetric result.[^pauli] Fortunately he had not placed the bet. Lee and Yang received the Nobel Prize that same year; Wu did not.

What the cobalt experiment shows is that the two mirror versions of the decay are not equally possible. It does not say which of them is the left one. The word enters through a convention that goes back to our bodies. Physicists fix the direction of a rotation with the right-hand rule: curl the fingers of the right hand in the sense of the rotation, and the thumb gives the direction of the spin. Without a right hand to point at, the convention cannot be stated.

Martin Gardner turned this into a puzzle he called the Ozma problem, after the first project to listen for radio signals from other civilizations.[^gardner] Suppose we are in contact with someone very far away, by radio only, with no object that both of us can see. Can we tell them what we mean by left? If the laws respect the mirror, we cannot: any description we send fits an experiment and its mirror image equally well. After 1957 we can. We describe the cobalt experiment and tell them that the electrons come out mostly opposite to the spin; this fixes the sense in which the nuclei turn, and with it which hand is the right one. Gardner saw a catch. If our correspondent is made of antimatter, their experiment on anti-cobalt gives the mirror result, and they will learn our left as their right. The weak interaction distinguishes left from right only together with matter from antimatter, and in 1964 even this combined symmetry was found to fail slightly, in decays of the same kaon.[^cp]

This is where my own work on the question starts. In the theory that absorbed Wu's result, the electroweak part of the Standard Model, left and right no longer name anything with a shape. Electrons, quarks and neutrinos are each described by a field with two components, which parity exchanges:

$$\psi = \psi_L + \psi_R .$$

The part of the weak force responsible for beta decay acts on $\psi_L$ only. The labels $L$ and $R$ stand for left and right. The two components are distinguished by no figure and no direction in space. They correspond to two ways in which the symmetries of spacetime can act on a particle, and no change of description turns one into the other. Space has to allow the distinction, since it must have a consistent orientation, but it is the same space in a world with parity violation and in a world without it. The difference lies in the matter and in the way the weak force reads it.

What survives of Kant's hands is the structure he isolated: two kinds, exchanged by a mirror, joined by no continuous motion, and distinguished by nothing intrinsic. The names still come from our hands. If this is right, 1957 left Kant's question open and moved it from space to matter. I am writing this up as a paper, and I will come back to it here when it is finished.

[^kant]: I. Kant, "Von dem ersten Grunde des Unterschiedes der Gegenden im Raume" (1768), in *Kant's gesammelte Schriften*, Akademie-Ausgabe, vol. II, 375–383. An English translation is in J. Van Cleve and R. E. Frederick (eds.), *The Philosophy of Right and Left: Incongruent Counterparts and the Nature of Space*, Kluwer, 1991.

[^weyl]: H. Weyl, "Elektron und Gravitation. I", *Zeitschrift für Physik* 56 (1929), 330–352. Pauli's objection is in W. Pauli, "Die allgemeinen Prinzipien der Wellenmechanik", *Handbuch der Physik* 24/1, Springer, 1933.

[^dalitz]: R. H. Dalitz, "Decay of τ mesons of known charge", *Physical Review* 94 (1954), 1046–1051.

[^leeyang]: T. D. Lee and C. N. Yang, "Question of parity conservation in weak interactions", *Physical Review* 104 (1956), 254–258.

[^wu]: C. S. Wu, E. Ambler, R. W. Hayward, D. D. Hoppes and R. P. Hudson, "Experimental test of parity conservation in beta decay", *Physical Review* 105 (1957), 1413–1415. A second experiment, on the decay of pions and muons, was published alongside it: R. L. Garwin, L. M. Lederman and M. Weinrich, *Physical Review* 105 (1957), 1415–1417.

[^pauli]: The letter is quoted in A. Pais, *Inward Bound: Of Matter and Forces in the Physical World*, Oxford University Press, 1986.

[^gardner]: M. Gardner, *The Ambidextrous Universe*, Basic Books, 1964; and "The Ozma problem and the fall of parity", in Van Cleve and Frederick (eds.), cited above.

[^cp]: J. H. Christenson, J. W. Cronin, V. L. Fitch and R. Turlay, "Evidence for the 2π decay of the K₂⁰ meson", *Physical Review Letters* 13 (1964), 138–140.
