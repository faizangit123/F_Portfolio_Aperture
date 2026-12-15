# Aperture production notes

## Direction

I reviewed public write-ups, search excerpts, documentation, video descriptions and demos during the design process. These are references for decisions, not source assets. The video links identify the source pages. This was not a full playback review.

* [Resn and VanMoof on Awwwards](https://assets.awwwards.com/awards/gallery/2020/10/resn-vanmoof.pdf) and [The FWA](https://thefwa.com/) informed the choice to build a tactile product experience. An arbitrary scroll position can leave a scrambled assembly, so each movement arrives at a distinct resting point.
* [Industrial product visualization on Vimeo](https://vimeo.com/1082120375) and [The Boundary’s architectural work](https://www.the-boundary.com/apac/work/inaura) informed the separated optical elements and architectural framing. [The Glossier film entry](https://vimeo.com/1136046697) prompted a study of changes in scale and material.
* [A Blender camera path on Codrops](https://tympanus.net/codrops/2026/07/07/building-a-scroll-driven-3d-gallery-using-a-blender-camera-path-with-three-js-and-gsap/) and [a portfolio production breakdown](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/) helped shape the camera work. A single perspective camera uses an off-axis projection for the asymmetric stage and straightens into the tunnel. A changing field of view accompanies the dolly.
* [Studio Roosegaarde’s DUNE](https://www.studioroosegaarde.net/project/dune) and [SYNC](https://www.studioroosegaarde.net/project/sync) explore movement controlling light. Pressing and dragging a mechanism here adds warm bounce light. A separate control lets you take over its motion.
* [Unreal Engine’s GDC lighting presentation](https://www.youtube.com/watch?v=ZBq5_ZhQPN4) and [Disney’s reflectance notes](https://media.disneyanimation.com/uploads/production/publication_asset/48/asset/s2012_pbs_disney_brdf_notes_v3.pdf) were references for the separation of painted, polished and rubber surfaces. The glass shader approximates multiple coatings artistically and does not simulate a calibrated lens.
* [Three.js examples](https://threejs.org/examples/), [a WebGPU simulation breakdown](https://tympanus.net/codrops/2025/01/29/particles-progress-and-perseverance-a-journey-into-webgpu-fluids/), [MDN on WebGPU](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API) and [the renderer documentation](https://threejs.org/docs/pages/WebGLRenderer) informed the choice of WebGL2. The largest workload here is rasterizing detailed geometry. [WebGL performance guidance](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_best_practices) informed the adaptive drawing buffer and the decision to batch geometry by finish.

## Content

The professional history and contact details come from the supplied résumé. The PDF and private phone number are excluded from the build. Public profile and selected project sources are [Md Faizan](https://github.com/faizangit123), [LearnVanta](https://github.com/faizangit123/LearnVanta-Platform), [Remote Monitoring Portal](https://github.com/faizangit123/Remote-Monitoring-Portal) and [SkillSync](https://github.com/faizangit123/SkillSync). The cartridge illustrations are original abstract graphics. They do not represent screenshots.

