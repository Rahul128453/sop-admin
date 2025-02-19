"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if ((from && typeof from === "object") || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, {
          get: () => from[key],
          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable,
        });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (
  (target = mod != null ? __create(__getProtoOf(mod)) : {}),
  __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule
      ? __defProp(target, "default", { value: mod, enumerable: true })
      : target,
    mod,
  )
);
var __toCommonJS = (mod) =>
  __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.tsx
var index_exports = {};
__export(index_exports, {
  Footer: () => Footer_default,
  Header: () => Header_default,
});
module.exports = __toCommonJS(index_exports);

// #style-inject:#style-inject
function styleInject(css, { insertAt } = {}) {
  if (!css || typeof document === "undefined") return;
  const head = document.head || document.getElementsByTagName("head")[0];
  const style = document.createElement("style");
  style.type = "text/css";
  if (insertAt === "top") {
    if (head.firstChild) {
      head.insertBefore(style, head.firstChild);
    } else {
      head.appendChild(style);
    }
  } else {
    head.appendChild(style);
  }
  if (style.styleSheet) {
    style.styleSheet.cssText = css;
  } else {
    style.appendChild(document.createTextNode(css));
  }
}

// src/app/globals.css
styleInject(
  '*,\n::before,\n::after {\n  --tw-border-spacing-x: 0;\n  --tw-border-spacing-y: 0;\n  --tw-translate-x: 0;\n  --tw-translate-y: 0;\n  --tw-rotate: 0;\n  --tw-skew-x: 0;\n  --tw-skew-y: 0;\n  --tw-scale-x: 1;\n  --tw-scale-y: 1;\n  --tw-pan-x: ;\n  --tw-pan-y: ;\n  --tw-pinch-zoom: ;\n  --tw-scroll-snap-strictness: proximity;\n  --tw-gradient-from-position: ;\n  --tw-gradient-via-position: ;\n  --tw-gradient-to-position: ;\n  --tw-ordinal: ;\n  --tw-slashed-zero: ;\n  --tw-numeric-figure: ;\n  --tw-numeric-spacing: ;\n  --tw-numeric-fraction: ;\n  --tw-ring-inset: ;\n  --tw-ring-offset-width: 0px;\n  --tw-ring-offset-color: #fff;\n  --tw-ring-color: rgb(56 130 249 / 0.5);\n  --tw-ring-offset-shadow: 0 0 #0000;\n  --tw-ring-shadow: 0 0 #0000;\n  --tw-shadow: 0 0 #0000;\n  --tw-shadow-colored: 0 0 #0000;\n  --tw-blur: ;\n  --tw-brightness: ;\n  --tw-contrast: ;\n  --tw-grayscale: ;\n  --tw-hue-rotate: ;\n  --tw-invert: ;\n  --tw-saturate: ;\n  --tw-sepia: ;\n  --tw-drop-shadow: ;\n  --tw-backdrop-blur: ;\n  --tw-backdrop-brightness: ;\n  --tw-backdrop-contrast: ;\n  --tw-backdrop-grayscale: ;\n  --tw-backdrop-hue-rotate: ;\n  --tw-backdrop-invert: ;\n  --tw-backdrop-opacity: ;\n  --tw-backdrop-saturate: ;\n  --tw-backdrop-sepia: ;\n  --tw-contain-size: ;\n  --tw-contain-layout: ;\n  --tw-contain-paint: ;\n  --tw-contain-style: ;\n}\n::backdrop {\n  --tw-border-spacing-x: 0;\n  --tw-border-spacing-y: 0;\n  --tw-translate-x: 0;\n  --tw-translate-y: 0;\n  --tw-rotate: 0;\n  --tw-skew-x: 0;\n  --tw-skew-y: 0;\n  --tw-scale-x: 1;\n  --tw-scale-y: 1;\n  --tw-pan-x: ;\n  --tw-pan-y: ;\n  --tw-pinch-zoom: ;\n  --tw-scroll-snap-strictness: proximity;\n  --tw-gradient-from-position: ;\n  --tw-gradient-via-position: ;\n  --tw-gradient-to-position: ;\n  --tw-ordinal: ;\n  --tw-slashed-zero: ;\n  --tw-numeric-figure: ;\n  --tw-numeric-spacing: ;\n  --tw-numeric-fraction: ;\n  --tw-ring-inset: ;\n  --tw-ring-offset-width: 0px;\n  --tw-ring-offset-color: #fff;\n  --tw-ring-color: rgb(56 130 249 / 0.5);\n  --tw-ring-offset-shadow: 0 0 #0000;\n  --tw-ring-shadow: 0 0 #0000;\n  --tw-shadow: 0 0 #0000;\n  --tw-shadow-colored: 0 0 #0000;\n  --tw-blur: ;\n  --tw-brightness: ;\n  --tw-contrast: ;\n  --tw-grayscale: ;\n  --tw-hue-rotate: ;\n  --tw-invert: ;\n  --tw-saturate: ;\n  --tw-sepia: ;\n  --tw-drop-shadow: ;\n  --tw-backdrop-blur: ;\n  --tw-backdrop-brightness: ;\n  --tw-backdrop-contrast: ;\n  --tw-backdrop-grayscale: ;\n  --tw-backdrop-hue-rotate: ;\n  --tw-backdrop-invert: ;\n  --tw-backdrop-opacity: ;\n  --tw-backdrop-saturate: ;\n  --tw-backdrop-sepia: ;\n  --tw-contain-size: ;\n  --tw-contain-layout: ;\n  --tw-contain-paint: ;\n  --tw-contain-style: ;\n}\n*,\n::before,\n::after {\n  box-sizing: border-box;\n  border-width: 0;\n  border-style: solid;\n  border-color: #e5e7eb;\n}\n::before,\n::after {\n  --tw-content: "";\n}\nhtml,\n:host {\n  line-height: 1.5;\n  -webkit-text-size-adjust: 100%;\n  -moz-tab-size: 4;\n  tab-size: 4;\n  font-family:\n    ui-sans-serif,\n    system-ui,\n    sans-serif,\n    "Apple Color Emoji",\n    "Segoe UI Emoji",\n    "Segoe UI Symbol",\n    "Noto Color Emoji";\n  font-feature-settings: normal;\n  font-variation-settings: normal;\n  -webkit-tap-highlight-color: transparent;\n}\nbody {\n  margin: 0;\n  line-height: inherit;\n}\nhr {\n  height: 0;\n  color: inherit;\n  border-top-width: 1px;\n}\nabbr:where([title]) {\n  text-decoration: underline dotted;\n}\nh1,\nh2,\nh3,\nh4,\nh5,\nh6 {\n  font-size: inherit;\n  font-weight: inherit;\n}\na {\n  color: inherit;\n  text-decoration: inherit;\n}\nb,\nstrong {\n  font-weight: bolder;\n}\ncode,\nkbd,\nsamp,\npre {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-feature-settings: normal;\n  font-variation-settings: normal;\n  font-size: 1em;\n}\nsmall {\n  font-size: 80%;\n}\nsub,\nsup {\n  font-size: 75%;\n  line-height: 0;\n  position: relative;\n  vertical-align: baseline;\n}\nsub {\n  bottom: -0.25em;\n}\nsup {\n  top: -0.5em;\n}\ntable {\n  text-indent: 0;\n  border-color: inherit;\n  border-collapse: collapse;\n}\nbutton,\ninput,\noptgroup,\nselect,\ntextarea {\n  font-family: inherit;\n  font-feature-settings: inherit;\n  font-variation-settings: inherit;\n  font-size: 100%;\n  font-weight: inherit;\n  line-height: inherit;\n  letter-spacing: inherit;\n  color: inherit;\n  margin: 0;\n  padding: 0;\n}\nbutton,\nselect {\n  text-transform: none;\n}\nbutton,\ninput:where([type=button]),\ninput:where([type=reset]),\ninput:where([type=submit]) {\n  -webkit-appearance: button;\n  background-color: transparent;\n  background-image: none;\n}\n:-moz-focusring {\n  outline: auto;\n}\n:-moz-ui-invalid {\n  box-shadow: none;\n}\nprogress {\n  vertical-align: baseline;\n}\n::-webkit-inner-spin-button,\n::-webkit-outer-spin-button {\n  height: auto;\n}\n[type=search] {\n  -webkit-appearance: textfield;\n  outline-offset: -2px;\n}\n::-webkit-search-decoration {\n  -webkit-appearance: none;\n}\n::-webkit-file-upload-button {\n  -webkit-appearance: button;\n  font: inherit;\n}\nsummary {\n  display: list-item;\n}\nblockquote,\ndl,\ndd,\nh1,\nh2,\nh3,\nh4,\nh5,\nh6,\nhr,\nfigure,\np,\npre {\n  margin: 0;\n}\nfieldset {\n  margin: 0;\n  padding: 0;\n}\nlegend {\n  padding: 0;\n}\nol,\nul,\nmenu {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\ndialog {\n  padding: 0;\n}\ntextarea {\n  resize: vertical;\n}\ninput::placeholder,\ntextarea::placeholder {\n  opacity: 1;\n  color: #9ca3af;\n}\nbutton,\n[role=button] {\n  cursor: pointer;\n}\n:disabled {\n  cursor: default;\n}\nimg,\nsvg,\nvideo,\ncanvas,\naudio,\niframe,\nembed,\nobject {\n  display: block;\n  vertical-align: middle;\n}\nimg,\nvideo {\n  max-width: 100%;\n  height: auto;\n}\n[hidden]:where(:not([hidden=until-found])) {\n  display: none;\n}\n:root {\n  --background: 0 0% 100%;\n  --foreground: 240 10% 3.9%;\n  --card: 0 0% 100%;\n  --card-foreground: 240 10% 3.9%;\n  --popover: 0 0% 100%;\n  --popover-foreground: 240 10% 3.9%;\n  --primary: 240 5.9% 10%;\n  --primary-foreground: 0 0% 98%;\n  --secondary: 240 4.8% 95.9%;\n  --secondary-foreground: 240 5.9% 10%;\n  --muted: 240 4.8% 95.9%;\n  --muted-foreground: 240 3.8% 46.1%;\n  --accent: 240 4.8% 95.9%;\n  --accent-foreground: 240 5.9% 10%;\n  --destructive: 0 84.2% 60.2%;\n  --destructive-foreground: 0 0% 98%;\n  --border: 240 5.9% 90%;\n  --input: 240 5.9% 90%;\n  --ring: 240 10% 3.9%;\n  --chart-1: 12 76% 61%;\n  --chart-2: 173 58% 39%;\n  --chart-3: 197 37% 24%;\n  --chart-4: 43 74% 66%;\n  --chart-5: 27 87% 67%;\n  --radius: 0.5rem;\n}\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\nbody {\n  margin: 0px;\n  padding: 0px;\n}\nol,\nul,\nmenu {\n  list-style: initial;\n  margin: initial;\n  padding: revert;\n}\nol {\n  list-style: auto;\n}\n.container {\n  width: 100%;\n  margin-right: auto;\n  margin-left: auto;\n  padding-right: 1rem;\n  padding-left: 1rem;\n}\n@media (min-width: 768px) {\n  .container {\n    max-width: 768px;\n    padding-right: 1rem;\n    padding-left: 1rem;\n  }\n}\n@media (min-width: 810px) {\n  .container {\n    max-width: 810px;\n    padding-right: 2rem;\n    padding-left: 2rem;\n  }\n}\n@media (min-width: 1024px) {\n  .container {\n    max-width: 1024px;\n    padding-right: 2rem;\n    padding-left: 2rem;\n  }\n}\n@media (min-width: 1100px) {\n  .container {\n    max-width: 1100px;\n  }\n}\n@media (min-width: 1280px) {\n  .container {\n    max-width: 1280px;\n    padding-right: 2.5rem;\n    padding-left: 2.5rem;\n  }\n}\n.pointer-events-none {\n  pointer-events: none;\n}\n.pointer-events-auto {\n  pointer-events: auto;\n}\n.static {\n  position: static;\n}\n.fixed {\n  position: fixed;\n}\n.absolute {\n  position: absolute;\n}\n.\\!relative {\n  position: relative !important;\n}\n.relative {\n  position: relative;\n}\n.inset-0 {\n  inset: 0px;\n}\n.-top-8 {\n  top: -2rem;\n}\n.left-0 {\n  left: 0px;\n}\n.left-2 {\n  left: 0.5rem;\n}\n.left-3 {\n  left: 0.75rem;\n}\n.left-8 {\n  left: 2rem;\n}\n.right-2 {\n  right: 0.5rem;\n}\n.top-0 {\n  top: 0px;\n}\n.top-1\\/2 {\n  top: 50%;\n}\n.top-2 {\n  top: 0.5rem;\n}\n.z-10 {\n  z-index: 10;\n}\n.z-30 {\n  z-index: 30;\n}\n.z-40 {\n  z-index: 40;\n}\n.z-50 {\n  z-index: 50;\n}\n.z-\\[100\\] {\n  z-index: 100;\n}\n.-mx-1 {\n  margin-left: -0.25rem;\n  margin-right: -0.25rem;\n}\n.mx-0 {\n  margin-left: 0px;\n  margin-right: 0px;\n}\n.mx-auto {\n  margin-left: auto;\n  margin-right: auto;\n}\n.my-1 {\n  margin-top: 0.25rem;\n  margin-bottom: 0.25rem;\n}\n.my-6 {\n  margin-top: 1.5rem;\n  margin-bottom: 1.5rem;\n}\n.-mt-3 {\n  margin-top: -0.75rem;\n}\n.mb-2 {\n  margin-bottom: 0.5rem;\n}\n.mb-4 {\n  margin-bottom: 1rem;\n}\n.mb-48 {\n  margin-bottom: 12rem;\n}\n.mb-auto {\n  margin-bottom: auto;\n}\n.ml-1 {\n  margin-left: 0.25rem;\n}\n.ml-auto {\n  margin-left: auto;\n}\n.mr-0 {\n  margin-right: 0px;\n}\n.mr-1 {\n  margin-right: 0.25rem;\n}\n.mr-1\\.5 {\n  margin-right: 0.375rem;\n}\n.mr-2 {\n  margin-right: 0.5rem;\n}\n.mr-4 {\n  margin-right: 1rem;\n}\n.mt-2 {\n  margin-top: 0.5rem;\n}\n.mt-4 {\n  margin-top: 1rem;\n}\n.mt-6 {\n  margin-top: 1.5rem;\n}\n.box-border {\n  box-sizing: border-box;\n}\n.block {\n  display: block;\n}\n.inline-block {\n  display: inline-block;\n}\n.flex {\n  display: flex;\n}\n.inline-flex {\n  display: inline-flex;\n}\n.grid {\n  display: grid;\n}\n.hidden {\n  display: none;\n}\n.aspect-\\[3\\.58\\] {\n  aspect-ratio: 3.58;\n}\n.aspect-auto {\n  aspect-ratio: auto;\n}\n.aspect-square {\n  aspect-ratio: 1 / 1;\n}\n.\\!size-3 {\n  width: 0.75rem !important;\n  height: 0.75rem !important;\n}\n.\\!size-6 {\n  width: 1.5rem !important;\n  height: 1.5rem !important;\n}\n.size-10 {\n  width: 2.5rem;\n  height: 2.5rem;\n}\n.size-12 {\n  width: 3rem;\n  height: 3rem;\n}\n.size-16 {\n  width: 4rem;\n  height: 4rem;\n}\n.size-2 {\n  width: 0.5rem;\n  height: 0.5rem;\n}\n.size-4 {\n  width: 1rem;\n  height: 1rem;\n}\n.size-6 {\n  width: 1.5rem;\n  height: 1.5rem;\n}\n.size-8 {\n  width: 2rem;\n  height: 2rem;\n}\n.size-full {\n  width: 100%;\n  height: 100%;\n}\n.h-0 {\n  height: 0px;\n}\n.h-1 {\n  height: 0.25rem;\n}\n.h-10 {\n  height: 2.5rem;\n}\n.h-12 {\n  height: 3rem;\n}\n.h-14 {\n  height: 3.5rem;\n}\n.h-2 {\n  height: 0.5rem;\n}\n.h-3\\.5 {\n  height: 0.875rem;\n}\n.h-4 {\n  height: 1rem;\n}\n.h-44 {\n  height: 11rem;\n}\n.h-5 {\n  height: 1.25rem;\n}\n.h-6 {\n  height: 1.5rem;\n}\n.h-7 {\n  height: 1.75rem;\n}\n.h-8 {\n  height: 2rem;\n}\n.h-\\[calc\\(100vh-225px\\)\\] {\n  height: calc(100vh - 225px);\n}\n.h-auto {\n  height: auto;\n}\n.h-full {\n  height: 100%;\n}\n.h-px {\n  height: 1px;\n}\n.max-h-none {\n  max-height: none;\n}\n.max-h-screen {\n  max-height: 100vh;\n}\n.min-h-1 {\n  min-height: 0.25rem;\n}\n.min-h-3 {\n  min-height: 0.75rem;\n}\n.min-h-5 {\n  min-height: 1.25rem;\n}\n.min-h-7 {\n  min-height: 1.75rem;\n}\n.w-2 {\n  width: 0.5rem;\n}\n.w-3\\.5 {\n  width: 0.875rem;\n}\n.w-4 {\n  width: 1rem;\n}\n.w-56 {\n  width: 14rem;\n}\n.w-60 {\n  width: 15rem;\n}\n.w-80 {\n  width: 20rem;\n}\n.w-\\[34px\\] {\n  width: 34px;\n}\n.w-auto {\n  width: auto;\n}\n.w-full {\n  width: 100%;\n}\n.w-max {\n  width: max-content;\n}\n.min-w-5 {\n  min-width: 1.25rem;\n}\n.min-w-\\[8rem\\] {\n  min-width: 8rem;\n}\n.max-w-screen-2xl {\n  max-width: 1280px;\n}\n.max-w-xs {\n  max-width: 20rem;\n}\n.flex-1 {\n  flex: 1 1 0%;\n}\n.shrink-0 {\n  flex-shrink: 0;\n}\n.grow {\n  flex-grow: 1;\n}\n.-translate-x-full {\n  --tw-translate-x: -100%;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.-translate-y-1\\/2 {\n  --tw-translate-y: -50%;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.translate-x-0 {\n  --tw-translate-x: 0px;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.animate-spin {\n  animation: spin 1s linear infinite;\n}\n.cursor-default {\n  cursor: default;\n}\n.cursor-pointer {\n  cursor: pointer;\n}\n.select-none {\n  user-select: none;\n}\n.list-none {\n  list-style-type: none;\n}\n.flex-row {\n  flex-direction: row;\n}\n.flex-col {\n  flex-direction: column;\n}\n.flex-col-reverse {\n  flex-direction: column-reverse;\n}\n.flex-wrap {\n  flex-wrap: wrap;\n}\n.content-end {\n  align-content: flex-end;\n}\n.items-center {\n  align-items: center;\n}\n.items-baseline {\n  align-items: baseline;\n}\n.justify-start {\n  justify-content: flex-start;\n}\n.justify-center {\n  justify-content: center;\n}\n.justify-between {\n  justify-content: space-between;\n}\n.gap-0 {\n  gap: 0px;\n}\n.gap-1 {\n  gap: 0.25rem;\n}\n.gap-1\\.5 {\n  gap: 0.375rem;\n}\n.gap-12 {\n  gap: 3rem;\n}\n.gap-2 {\n  gap: 0.5rem;\n}\n.gap-3 {\n  gap: 0.75rem;\n}\n.gap-4 {\n  gap: 1rem;\n}\n.gap-5 {\n  gap: 1.25rem;\n}\n.gap-8 {\n  gap: 2rem;\n}\n.gap-y-1 {\n  row-gap: 0.25rem;\n}\n.space-x-2 > :not([hidden]) ~ :not([hidden]) {\n  --tw-space-x-reverse: 0;\n  margin-right: calc(0.5rem * var(--tw-space-x-reverse));\n  margin-left: calc(0.5rem * calc(1 - var(--tw-space-x-reverse)));\n}\n.space-x-4 > :not([hidden]) ~ :not([hidden]) {\n  --tw-space-x-reverse: 0;\n  margin-right: calc(1rem * var(--tw-space-x-reverse));\n  margin-left: calc(1rem * calc(1 - var(--tw-space-x-reverse)));\n}\n.space-y-2 > :not([hidden]) ~ :not([hidden]) {\n  --tw-space-y-reverse: 0;\n  margin-top: calc(0.5rem * calc(1 - var(--tw-space-y-reverse)));\n  margin-bottom: calc(0.5rem * var(--tw-space-y-reverse));\n}\n.space-y-4 > :not([hidden]) ~ :not([hidden]) {\n  --tw-space-y-reverse: 0;\n  margin-top: calc(1rem * calc(1 - var(--tw-space-y-reverse)));\n  margin-bottom: calc(1rem * var(--tw-space-y-reverse));\n}\n.overflow-hidden {\n  overflow: hidden;\n}\n.text-ellipsis {\n  text-overflow: ellipsis;\n}\n.whitespace-nowrap {\n  white-space: nowrap;\n}\n.rounded {\n  border-radius: 0.25rem;\n}\n.rounded-full {\n  border-radius: 9999px;\n}\n.rounded-lg {\n  border-radius: var(--radius);\n}\n.rounded-md {\n  border-radius: calc(var(--radius) - 2px);\n}\n.rounded-sm {\n  border-radius: calc(var(--radius) - 4px);\n}\n.rounded-xl {\n  border-radius: 0.75rem;\n}\n.rounded-b-xl {\n  border-bottom-right-radius: 0.75rem;\n  border-bottom-left-radius: 0.75rem;\n}\n.border {\n  border-width: 1px;\n}\n.border-0 {\n  border-width: 0px;\n}\n.border-b-2 {\n  border-bottom-width: 2px;\n}\n.border-t {\n  border-top-width: 1px;\n}\n.border-none {\n  border-style: none;\n}\n.border-destructive {\n  border-color: hsl(var(--destructive));\n}\n.border-gray-200 {\n  --tw-border-opacity: 1;\n  border-color: rgb(229 231 235 / var(--tw-border-opacity, 1));\n}\n.border-grey-100 {\n  --tw-border-opacity: 1;\n  border-color: rgb(242 244 247 / var(--tw-border-opacity, 1));\n}\n.border-grey-200 {\n  --tw-border-opacity: 1;\n  border-color: rgb(234 236 240 / var(--tw-border-opacity, 1));\n}\n.border-grey-300 {\n  --tw-border-opacity: 1;\n  border-color: rgb(208 213 221 / var(--tw-border-opacity, 1));\n}\n.border-input {\n  border-color: hsl(var(--input));\n}\n.border-b-gray-100 {\n  --tw-border-opacity: 1;\n  border-bottom-color: rgb(243 244 246 / var(--tw-border-opacity, 1));\n}\n.bg-background {\n  background-color: hsl(var(--background));\n}\n.bg-black\\/50 {\n  background-color: rgb(0 0 0 / 0.5);\n}\n.bg-blue-50 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(239 246 255 / var(--tw-bg-opacity, 1));\n}\n.bg-blue-600 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(44 106 239 / var(--tw-bg-opacity, 1));\n}\n.bg-destructive {\n  background-color: hsl(var(--destructive));\n}\n.bg-error-600 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(217 45 32 / var(--tw-bg-opacity, 1));\n}\n.bg-gray-200 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(229 231 235 / var(--tw-bg-opacity, 1));\n}\n.bg-gray-500 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(107 114 128 / var(--tw-bg-opacity, 1));\n}\n.bg-green-500 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(34 197 94 / var(--tw-bg-opacity, 1));\n}\n.bg-grey-100 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(242 244 247 / var(--tw-bg-opacity, 1));\n}\n.bg-grey-200 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(234 236 240 / var(--tw-bg-opacity, 1));\n}\n.bg-grey-50 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(249 250 251 / var(--tw-bg-opacity, 1));\n}\n.bg-muted {\n  background-color: hsl(var(--muted));\n}\n.bg-orange-50 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 247 237 / var(--tw-bg-opacity, 1));\n}\n.bg-popover {\n  background-color: hsl(var(--popover));\n}\n.bg-red-500 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(239 68 68 / var(--tw-bg-opacity, 1));\n}\n.bg-transparent {\n  background-color: transparent;\n}\n.bg-white {\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n}\n.fill-current {\n  fill: currentColor;\n}\n.object-contain {\n  object-fit: contain;\n}\n.object-cover {\n  object-fit: cover;\n}\n.object-left {\n  object-position: left;\n}\n.p-0 {\n  padding: 0px;\n}\n.p-1 {\n  padding: 0.25rem;\n}\n.p-2 {\n  padding: 0.5rem;\n}\n.p-3 {\n  padding: 0.75rem;\n}\n.p-4 {\n  padding: 1rem;\n}\n.p-6 {\n  padding: 1.5rem;\n}\n.px-0 {\n  padding-left: 0px;\n  padding-right: 0px;\n}\n.px-10 {\n  padding-left: 2.5rem;\n  padding-right: 2.5rem;\n}\n.px-2 {\n  padding-left: 0.5rem;\n  padding-right: 0.5rem;\n}\n.px-3 {\n  padding-left: 0.75rem;\n  padding-right: 0.75rem;\n}\n.px-4 {\n  padding-left: 1rem;\n  padding-right: 1rem;\n}\n.px-5 {\n  padding-left: 1.25rem;\n  padding-right: 1.25rem;\n}\n.px-6 {\n  padding-left: 1.5rem;\n  padding-right: 1.5rem;\n}\n.py-0 {\n  padding-top: 0px;\n  padding-bottom: 0px;\n}\n.py-1 {\n  padding-top: 0.25rem;\n  padding-bottom: 0.25rem;\n}\n.py-1\\.5 {\n  padding-top: 0.375rem;\n  padding-bottom: 0.375rem;\n}\n.py-2 {\n  padding-top: 0.5rem;\n  padding-bottom: 0.5rem;\n}\n.py-3 {\n  padding-top: 0.75rem;\n  padding-bottom: 0.75rem;\n}\n.py-4 {\n  padding-top: 1rem;\n  padding-bottom: 1rem;\n}\n.pb-3 {\n  padding-bottom: 0.75rem;\n}\n.pb-4 {\n  padding-bottom: 1rem;\n}\n.pb-6 {\n  padding-bottom: 1.5rem;\n}\n.pl-0 {\n  padding-left: 0px;\n}\n.pl-12 {\n  padding-left: 3rem;\n}\n.pl-4 {\n  padding-left: 1rem;\n}\n.pl-6 {\n  padding-left: 1.5rem;\n}\n.pl-8 {\n  padding-left: 2rem;\n}\n.pr-2 {\n  padding-right: 0.5rem;\n}\n.pr-4 {\n  padding-right: 1rem;\n}\n.pr-8 {\n  padding-right: 2rem;\n}\n.pt-0 {\n  padding-top: 0px;\n}\n.pt-12 {\n  padding-top: 3rem;\n}\n.pt-14 {\n  padding-top: 3.5rem;\n}\n.pt-3 {\n  padding-top: 0.75rem;\n}\n.pt-4 {\n  padding-top: 1rem;\n}\n.text-left {\n  text-align: left;\n}\n.text-base {\n  font-size: 1rem;\n  line-height: 1.5rem;\n}\n.text-lg {\n  font-size: 1.125rem;\n  line-height: 1.75rem;\n}\n.text-sm {\n  font-size: 0.875rem;\n  line-height: 1.25rem;\n}\n.text-xl {\n  font-size: 1.25rem;\n  line-height: 1.75rem;\n}\n.text-xs {\n  font-size: 0.75rem;\n  line-height: 1rem;\n}\n.font-bold {\n  font-weight: 700;\n}\n.font-medium {\n  font-weight: 500;\n}\n.font-normal {\n  font-weight: 400;\n}\n.font-semibold {\n  font-weight: 600;\n}\n.capitalize {\n  text-transform: capitalize;\n}\n.leading-7 {\n  line-height: 1.75rem;\n}\n.leading-base {\n  line-height: 25.6px;\n}\n.leading-relaxed {\n  line-height: 1.625;\n}\n.leading-sm {\n  line-height: 22.4px;\n}\n.tracking-widest {\n  letter-spacing: 0.1em;\n}\n.text-alphaDark-60 {\n  color: rgba(0, 0, 0, 0.6);\n}\n.text-blue-500 {\n  --tw-text-opacity: 1;\n  color: rgb(56 130 249 / var(--tw-text-opacity, 1));\n}\n.text-blue-600 {\n  --tw-text-opacity: 1;\n  color: rgb(44 106 239 / var(--tw-text-opacity, 1));\n}\n.text-blue-700 {\n  --tw-text-opacity: 1;\n  color: rgb(10 61 235 / var(--tw-text-opacity, 1));\n}\n.text-current {\n  color: currentColor;\n}\n.text-destructive-foreground {\n  color: hsl(var(--destructive-foreground));\n}\n.text-error-600 {\n  --tw-text-opacity: 1;\n  color: rgb(217 45 32 / var(--tw-text-opacity, 1));\n}\n.text-foreground {\n  color: hsl(var(--foreground));\n}\n.text-foreground\\/50 {\n  color: hsl(var(--foreground) / 0.5);\n}\n.text-gray-800 {\n  --tw-text-opacity: 1;\n  color: rgb(31 41 55 / var(--tw-text-opacity, 1));\n}\n.text-green-500 {\n  --tw-text-opacity: 1;\n  color: rgb(34 197 94 / var(--tw-text-opacity, 1));\n}\n.text-grey-400 {\n  --tw-text-opacity: 1;\n  color: rgb(152 162 179 / var(--tw-text-opacity, 1));\n}\n.text-grey-500 {\n  --tw-text-opacity: 1;\n  color: rgb(102 112 133 / var(--tw-text-opacity, 1));\n}\n.text-grey-600 {\n  --tw-text-opacity: 1;\n  color: rgb(71 84 103 / var(--tw-text-opacity, 1));\n}\n.text-grey-700 {\n  --tw-text-opacity: 1;\n  color: rgb(52 64 84 / var(--tw-text-opacity, 1));\n}\n.text-grey-900 {\n  --tw-text-opacity: 1;\n  color: rgb(16 24 40 / var(--tw-text-opacity, 1));\n}\n.text-popover-foreground {\n  color: hsl(var(--popover-foreground));\n}\n.text-red-500 {\n  --tw-text-opacity: 1;\n  color: rgb(239 68 68 / var(--tw-text-opacity, 1));\n}\n.text-success-600 {\n  --tw-text-opacity: 1;\n  color: rgb(3 152 85 / var(--tw-text-opacity, 1));\n}\n.text-white {\n  --tw-text-opacity: 1;\n  color: rgb(255 255 255 / var(--tw-text-opacity, 1));\n}\n.underline {\n  text-decoration-line: underline;\n}\n.opacity-0 {\n  opacity: 0;\n}\n.opacity-100 {\n  opacity: 1;\n}\n.opacity-60 {\n  opacity: 0.6;\n}\n.opacity-90 {\n  opacity: 0.9;\n}\n.shadow {\n  --tw-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);\n  --tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.shadow-\\[0px_1px_2px_0px_rgba\\(16\\,24\\,40\\,0\\.05\\)\\] {\n  --tw-shadow: 0px 1px 2px 0px rgba(16,24,40,0.05);\n  --tw-shadow-colored: 0px 1px 2px 0px var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.shadow-lg {\n  --tw-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);\n  --tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.shadow-md {\n  --tw-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);\n  --tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.shadow-none {\n  --tw-shadow: 0 0 #0000;\n  --tw-shadow-colored: 0 0 #0000;\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.outline-none {\n  outline: 2px solid transparent;\n  outline-offset: 2px;\n}\n.ring-offset-background {\n  --tw-ring-offset-color: hsl(var(--background));\n}\n.transition {\n  transition-property:\n    color,\n    background-color,\n    border-color,\n    text-decoration-color,\n    fill,\n    stroke,\n    opacity,\n    box-shadow,\n    transform,\n    filter,\n    backdrop-filter;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.transition-all {\n  transition-property: all;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.transition-colors {\n  transition-property:\n    color,\n    background-color,\n    border-color,\n    text-decoration-color,\n    fill,\n    stroke;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.transition-opacity {\n  transition-property: opacity;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.transition-transform {\n  transition-property: transform;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.duration-200 {\n  transition-duration: 200ms;\n}\n.duration-300 {\n  transition-duration: 300ms;\n}\n@keyframes enter {\n  from {\n    opacity: var(--tw-enter-opacity, 1);\n    transform: translate3d(var(--tw-enter-translate-x, 0), var(--tw-enter-translate-y, 0), 0) scale3d(var(--tw-enter-scale, 1), var(--tw-enter-scale, 1), var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0));\n  }\n}\n@keyframes exit {\n  to {\n    opacity: var(--tw-exit-opacity, 1);\n    transform: translate3d(var(--tw-exit-translate-x, 0), var(--tw-exit-translate-y, 0), 0) scale3d(var(--tw-exit-scale, 1), var(--tw-exit-scale, 1), var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0));\n  }\n}\n.duration-200 {\n  animation-duration: 200ms;\n}\n.duration-300 {\n  animation-duration: 300ms;\n}\nhtml {\n  scroll-behavior: smooth;\n}\n.pr-do-not-use-dbff-a-179hcsm {\n  display: none;\n}\ndiv.pr-do-not-use-baee-a-1bhhqx0 {\n  justify-content: start !important;\n}\n.pr-do-not-use-adfb-a-fgur50 {\n  margin-top: 15px;\n}\ndiv.pr-do-not-use-baee-a-x7t9kj {\n  width: 150px;\n}\ndiv.pac-container {\n  display: flex;\n  flex-direction: column;\n  background-color: #ffffff;\n  padding: 4px;\n  gap: 2px;\n  border-radius: 12px;\n  border: none;\n  box-shadow:\n    0px 8px 40px 0px #0000000a,\n    0px 2px 5px 0px #0000000d,\n    0px 0px 2px 0px #00000026;\n}\ndiv.pac-container:after {\n  content: none !important;\n}\ndiv.pac-item {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  text-align: left;\n  background-color: #ffffff;\n  padding: 10px 16px;\n  border-radius: 8px;\n  border: none;\n  font-size: 16px !important;\n  font-family: "DM Sans", sans-serif !important;\n  width: 100%;\n}\ndiv.pac-item-query,\ndiv.pac-item span {\n  font-size: 16px !important;\n  font-weight: 400 !important;\n  font-family: "DM Sans", sans-serif !important;\n}\ndiv.pac-item:hover {\n  background-color: #f2f4f7 !important;\n  text-decoration: underline !important;\n}\ndiv.pac-item::after {\n  content: "+";\n  font-size: 20px;\n  opacity: 0;\n  transition: opacity 0.2s ease-in-out;\n  position: absolute;\n  right: 16px;\n}\ndiv.pac-item:hover::after {\n  opacity: 1;\n}\n.pac-icon,\n.pac-icon-marker {\n  display: none !important;\n}\n.file\\:border-0::file-selector-button {\n  border-width: 0px;\n}\n.file\\:bg-transparent::file-selector-button {\n  background-color: transparent;\n}\n.file\\:text-sm::file-selector-button {\n  font-size: 0.875rem;\n  line-height: 1.25rem;\n}\n.file\\:font-medium::file-selector-button {\n  font-weight: 500;\n}\n.file\\:text-foreground::file-selector-button {\n  color: hsl(var(--foreground));\n}\n.placeholder\\:text-base::placeholder {\n  font-size: 1rem;\n  line-height: 1.5rem;\n}\n.placeholder\\:text-grey-500::placeholder {\n  --tw-text-opacity: 1;\n  color: rgb(102 112 133 / var(--tw-text-opacity, 1));\n}\n.placeholder\\:text-muted-foreground::placeholder {\n  color: hsl(var(--muted-foreground));\n}\n.before\\:absolute::before {\n  content: var(--tw-content);\n  position: absolute;\n}\n.before\\:bottom-0::before {\n  content: var(--tw-content);\n  bottom: 0px;\n}\n.last\\:mb-0:last-child {\n  margin-bottom: 0px;\n}\n.hover\\:bg-blue-700:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(10 61 235 / var(--tw-bg-opacity, 1));\n}\n.hover\\:bg-grey-100:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(242 244 247 / var(--tw-bg-opacity, 1));\n}\n.hover\\:bg-grey-50:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(249 250 251 / var(--tw-bg-opacity, 1));\n}\n.hover\\:bg-secondary:hover {\n  background-color: hsl(var(--secondary));\n}\n.hover\\:text-blue-600:hover {\n  --tw-text-opacity: 1;\n  color: rgb(44 106 239 / var(--tw-text-opacity, 1));\n}\n.hover\\:text-foreground:hover {\n  color: hsl(var(--foreground));\n}\n.hover\\:text-grey-700:hover {\n  --tw-text-opacity: 1;\n  color: rgb(52 64 84 / var(--tw-text-opacity, 1));\n}\n.hover\\:underline:hover {\n  text-decoration-line: underline;\n}\n.hover\\:before\\:absolute:hover::before {\n  content: var(--tw-content);\n  position: absolute;\n}\n.hover\\:before\\:inset-x-4:hover::before {\n  content: var(--tw-content);\n  left: 1rem;\n  right: 1rem;\n}\n.hover\\:before\\:bottom-0:hover::before {\n  content: var(--tw-content);\n  bottom: 0px;\n}\n.hover\\:before\\:h-1:hover::before {\n  content: var(--tw-content);\n  height: 0.25rem;\n}\n.hover\\:before\\:transition-all:hover::before {\n  content: var(--tw-content);\n  transition-property: all;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.hover\\:before\\:duration-300:hover::before {\n  transition-duration: 300ms;\n  content: var(--tw-content);\n  animation-duration: 300ms;\n}\n.focus\\:bg-accent:focus {\n  background-color: hsl(var(--accent));\n}\n.focus\\:text-accent-foreground:focus {\n  color: hsl(var(--accent-foreground));\n}\n.focus\\:opacity-100:focus {\n  opacity: 1;\n}\n.focus\\:outline-none:focus {\n  outline: 2px solid transparent;\n  outline-offset: 2px;\n}\n.focus\\:ring-2:focus {\n  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);\n  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow),\n    var(--tw-ring-shadow),\n    var(--tw-shadow, 0 0 #0000);\n}\n.focus\\:ring-ring:focus {\n  --tw-ring-color: hsl(var(--ring));\n}\n.focus\\:ring-offset-2:focus {\n  --tw-ring-offset-width: 2px;\n}\n.focus-visible\\:shadow-\\[0px_0px_0px_4px_rgb\\(215\\,232\\,255\\,1\\)\\]:focus-visible {\n  --tw-shadow: 0px 0px 0px 4px rgb(215,232,255,1);\n  --tw-shadow-colored: 0px 0px 0px 4px var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.focus-visible\\:shadow-\\[0px_0px_0px_4px_rgb\\(244\\,244\\,245\\,1\\)\\]:focus-visible {\n  --tw-shadow: 0px 0px 0px 4px rgb(244,244,245,1);\n  --tw-shadow-colored: 0px 0px 0px 4px var(--tw-shadow-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow, 0 0 #0000),\n    var(--tw-ring-shadow, 0 0 #0000),\n    var(--tw-shadow);\n}\n.focus-visible\\:outline-none:focus-visible {\n  outline: 2px solid transparent;\n  outline-offset: 2px;\n}\n.focus-visible\\:ring-2:focus-visible {\n  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);\n  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow),\n    var(--tw-ring-shadow),\n    var(--tw-shadow, 0 0 #0000);\n}\n.focus-visible\\:ring-ring:focus-visible {\n  --tw-ring-color: hsl(var(--ring));\n}\n.focus-visible\\:ring-offset-2:focus-visible {\n  --tw-ring-offset-width: 2px;\n}\n.disabled\\:pointer-events-none:disabled {\n  pointer-events: none;\n}\n.disabled\\:cursor-not-allowed:disabled {\n  cursor: not-allowed;\n}\n.disabled\\:border-grey-200:disabled {\n  --tw-border-opacity: 1;\n  border-color: rgb(234 236 240 / var(--tw-border-opacity, 1));\n}\n.disabled\\:bg-grey-50:disabled {\n  --tw-bg-opacity: 1;\n  background-color: rgb(249 250 251 / var(--tw-bg-opacity, 1));\n}\n.disabled\\:bg-white:disabled {\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));\n}\n.disabled\\:text-grey-300:disabled {\n  --tw-text-opacity: 1;\n  color: rgb(208 213 221 / var(--tw-text-opacity, 1));\n}\n.disabled\\:opacity-50:disabled {\n  opacity: 0.5;\n}\n.group:hover .group-hover\\:opacity-100 {\n  opacity: 1;\n}\n.group.destructive .group-\\[\\.destructive\\]\\:border-muted\\/40 {\n  border-color: hsl(var(--muted) / 0.4);\n}\n.group.destructive .group-\\[\\.destructive\\]\\:text-red-300 {\n  --tw-text-opacity: 1;\n  color: rgb(252 165 165 / var(--tw-text-opacity, 1));\n}\n.group.destructive .group-\\[\\.destructive\\]\\:hover\\:border-destructive\\/30:hover {\n  border-color: hsl(var(--destructive) / 0.3);\n}\n.group.destructive .group-\\[\\.destructive\\]\\:hover\\:bg-destructive:hover {\n  background-color: hsl(var(--destructive));\n}\n.group.destructive .group-\\[\\.destructive\\]\\:hover\\:text-destructive-foreground:hover {\n  color: hsl(var(--destructive-foreground));\n}\n.group.destructive .group-\\[\\.destructive\\]\\:hover\\:text-red-50:hover {\n  --tw-text-opacity: 1;\n  color: rgb(254 242 242 / var(--tw-text-opacity, 1));\n}\n.group.destructive .group-\\[\\.destructive\\]\\:focus\\:ring-destructive:focus {\n  --tw-ring-color: hsl(var(--destructive));\n}\n.group.destructive .group-\\[\\.destructive\\]\\:focus\\:ring-red-400:focus {\n  --tw-ring-opacity: 1;\n  --tw-ring-color: rgb(248 113 113 / var(--tw-ring-opacity, 1));\n}\n.group.destructive .group-\\[\\.destructive\\]\\:focus\\:ring-offset-red-600:focus {\n  --tw-ring-offset-color: #dc2626;\n}\n.data-\\[disabled\\]\\:pointer-events-none[data-disabled] {\n  pointer-events: none;\n}\n.data-\\[state\\=closed\\]\\:hidden[data-state=closed] {\n  display: none;\n}\n.data-\\[state\\=open\\]\\:hidden[data-state=open] {\n  display: none;\n}\n.data-\\[swipe\\=cancel\\]\\:translate-x-0[data-swipe=cancel] {\n  --tw-translate-x: 0px;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.data-\\[swipe\\=end\\]\\:translate-x-\\[var\\(--radix-toast-swipe-end-x\\)\\][data-swipe=end] {\n  --tw-translate-x: var(--radix-toast-swipe-end-x);\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.data-\\[swipe\\=move\\]\\:translate-x-\\[var\\(--radix-toast-swipe-move-x\\)\\][data-swipe=move] {\n  --tw-translate-x: var(--radix-toast-swipe-move-x);\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.data-\\[state\\=open\\]\\:bg-accent[data-state=open] {\n  background-color: hsl(var(--accent));\n}\n.data-\\[disabled\\]\\:opacity-50[data-disabled] {\n  opacity: 0.5;\n}\n.data-\\[swipe\\=move\\]\\:transition-none[data-swipe=move] {\n  transition-property: none;\n}\n.data-\\[state\\=open\\]\\:animate-in[data-state=open] {\n  animation-name: enter;\n  animation-duration: 150ms;\n  --tw-enter-opacity: initial;\n  --tw-enter-scale: initial;\n  --tw-enter-rotate: initial;\n  --tw-enter-translate-x: initial;\n  --tw-enter-translate-y: initial;\n}\n.data-\\[state\\=closed\\]\\:animate-out[data-state=closed] {\n  animation-name: exit;\n  animation-duration: 150ms;\n  --tw-exit-opacity: initial;\n  --tw-exit-scale: initial;\n  --tw-exit-rotate: initial;\n  --tw-exit-translate-x: initial;\n  --tw-exit-translate-y: initial;\n}\n.data-\\[swipe\\=end\\]\\:animate-out[data-swipe=end] {\n  animation-name: exit;\n  animation-duration: 150ms;\n  --tw-exit-opacity: initial;\n  --tw-exit-scale: initial;\n  --tw-exit-rotate: initial;\n  --tw-exit-translate-x: initial;\n  --tw-exit-translate-y: initial;\n}\n.data-\\[state\\=closed\\]\\:fade-out-0[data-state=closed] {\n  --tw-exit-opacity: 0;\n}\n.data-\\[state\\=closed\\]\\:fade-out-80[data-state=closed] {\n  --tw-exit-opacity: 0.8;\n}\n.data-\\[state\\=open\\]\\:fade-in-0[data-state=open] {\n  --tw-enter-opacity: 0;\n}\n.data-\\[state\\=closed\\]\\:zoom-out-95[data-state=closed] {\n  --tw-exit-scale: .95;\n}\n.data-\\[state\\=open\\]\\:zoom-in-95[data-state=open] {\n  --tw-enter-scale: .95;\n}\n.data-\\[side\\=bottom\\]\\:slide-in-from-top-2[data-side=bottom] {\n  --tw-enter-translate-y: -0.5rem;\n}\n.data-\\[side\\=left\\]\\:slide-in-from-right-2[data-side=left] {\n  --tw-enter-translate-x: 0.5rem;\n}\n.data-\\[side\\=right\\]\\:slide-in-from-left-2[data-side=right] {\n  --tw-enter-translate-x: -0.5rem;\n}\n.data-\\[side\\=top\\]\\:slide-in-from-bottom-2[data-side=top] {\n  --tw-enter-translate-y: 0.5rem;\n}\n.data-\\[state\\=closed\\]\\:slide-out-to-right-full[data-state=closed] {\n  --tw-exit-translate-x: 100%;\n}\n.data-\\[state\\=open\\]\\:slide-in-from-top-full[data-state=open] {\n  --tw-enter-translate-y: -100%;\n}\n@media not all and (min-width: 1024px) {\n  .max-lg\\:ml-0 {\n    margin-left: 0px;\n  }\n  .max-lg\\:w-full {\n    width: 100%;\n  }\n  .max-lg\\:flex-col {\n    flex-direction: column;\n  }\n}\n@media not all and (min-width: 810px) {\n  .max-md\\:ml-0 {\n    margin-left: 0px;\n  }\n  .max-md\\:w-auto {\n    width: auto;\n  }\n  .max-md\\:w-full {\n    width: 100%;\n  }\n}\n@media (min-width: 768px) {\n  .sm\\:bottom-0 {\n    bottom: 0px;\n  }\n  .sm\\:right-0 {\n    right: 0px;\n  }\n  .sm\\:top-auto {\n    top: auto;\n  }\n  .sm\\:flex {\n    display: flex;\n  }\n  .sm\\:hidden {\n    display: none;\n  }\n  .sm\\:h-12 {\n    height: 3rem;\n  }\n  .sm\\:grid-cols-2 {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .sm\\:flex-row {\n    flex-direction: row;\n  }\n  .sm\\:flex-col {\n    flex-direction: column;\n  }\n  .sm\\:items-center {\n    align-items: center;\n  }\n  .sm\\:justify-end {\n    justify-content: flex-end;\n  }\n  .sm\\:justify-between {\n    justify-content: space-between;\n  }\n  .sm\\:gap-0 {\n    gap: 0px;\n  }\n  .sm\\:gap-5 {\n    gap: 1.25rem;\n  }\n  .sm\\:rounded-full {\n    border-radius: 9999px;\n  }\n  .sm\\:px-4 {\n    padding-left: 1rem;\n    padding-right: 1rem;\n  }\n  .sm\\:py-2 {\n    padding-top: 0.5rem;\n    padding-bottom: 0.5rem;\n  }\n  .sm\\:text-base {\n    font-size: 1rem;\n    line-height: 1.5rem;\n  }\n  .sm\\:text-xl {\n    font-size: 1.25rem;\n    line-height: 1.75rem;\n  }\n  .sm\\:text-blue-600 {\n    --tw-text-opacity: 1;\n    color: rgb(44 106 239 / var(--tw-text-opacity, 1));\n  }\n  .sm\\:before\\:inset-x-4::before {\n    content: var(--tw-content);\n    left: 1rem;\n    right: 1rem;\n  }\n  .sm\\:before\\:h-1::before {\n    content: var(--tw-content);\n    height: 0.25rem;\n  }\n  .sm\\:before\\:bg-blue-600::before {\n    content: var(--tw-content);\n    --tw-bg-opacity: 1;\n    background-color: rgb(44 106 239 / var(--tw-bg-opacity, 1));\n  }\n  .sm\\:hover\\:bg-grey-100:hover {\n    --tw-bg-opacity: 1;\n    background-color: rgb(242 244 247 / var(--tw-bg-opacity, 1));\n  }\n  .data-\\[state\\=open\\]\\:sm\\:slide-in-from-bottom-full[data-state=open] {\n    --tw-enter-translate-y: 100%;\n  }\n}\n@media (min-width: 810px) {\n  .md\\:top-14 {\n    top: 3.5rem;\n  }\n  .md\\:hidden {\n    display: none;\n  }\n  .md\\:size-5 {\n    width: 1.25rem;\n    height: 1.25rem;\n  }\n  .md\\:max-w-\\[420px\\] {\n    max-width: 420px;\n  }\n  .md\\:flex-row {\n    flex-direction: row;\n  }\n  .md\\:px-10 {\n    padding-left: 2.5rem;\n    padding-right: 2.5rem;\n  }\n  .md\\:py-5 {\n    padding-top: 1.25rem;\n    padding-bottom: 1.25rem;\n  }\n  .md\\:pb-12 {\n    padding-bottom: 3rem;\n  }\n  .md\\:pt-0 {\n    padding-top: 0px;\n  }\n  .md\\:pt-\\[120px\\] {\n    padding-top: 120px;\n  }\n  .md\\:text-base {\n    font-size: 1rem;\n    line-height: 1.5rem;\n  }\n  .md\\:text-sm {\n    font-size: 0.875rem;\n    line-height: 1.25rem;\n  }\n  .md\\:text-xl {\n    font-size: 1.25rem;\n    line-height: 1.75rem;\n  }\n  .md\\:leading-\\[28px\\] {\n    line-height: 28px;\n  }\n  .md\\:leading-base {\n    line-height: 25.6px;\n  }\n}\n@media (min-width: 1024px) {\n  .lg\\:relative {\n    position: relative;\n  }\n  .lg\\:top-0 {\n    top: 0px;\n  }\n  .lg\\:top-14 {\n    top: 3.5rem;\n  }\n  .lg\\:mx-10 {\n    margin-left: 2.5rem;\n    margin-right: 2.5rem;\n  }\n  .lg\\:mx-5 {\n    margin-left: 1.25rem;\n    margin-right: 1.25rem;\n  }\n  .lg\\:mb-0 {\n    margin-bottom: 0px;\n  }\n  .lg\\:block {\n    display: block;\n  }\n  .lg\\:flex {\n    display: flex;\n  }\n  .lg\\:grid {\n    display: grid;\n  }\n  .lg\\:hidden {\n    display: none;\n  }\n  .lg\\:h-14 {\n    height: 3.5rem;\n  }\n  .lg\\:h-full {\n    height: 100%;\n  }\n  .lg\\:max-h-6 {\n    max-height: 1.5rem;\n  }\n  .lg\\:w-auto {\n    width: auto;\n  }\n  .lg\\:grid-cols-3 {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n  .lg\\:flex-row {\n    flex-direction: row;\n  }\n  .lg\\:flex-col {\n    flex-direction: column;\n  }\n  .lg\\:gap-5 {\n    gap: 1.25rem;\n  }\n  .lg\\:border-0 {\n    border-width: 0px;\n  }\n  .lg\\:px-5 {\n    padding-left: 1.25rem;\n    padding-right: 1.25rem;\n  }\n  .lg\\:px-6 {\n    padding-left: 1.5rem;\n    padding-right: 1.5rem;\n  }\n  .lg\\:py-0 {\n    padding-top: 0px;\n    padding-bottom: 0px;\n  }\n  .lg\\:py-2 {\n    padding-top: 0.5rem;\n    padding-bottom: 0.5rem;\n  }\n  .lg\\:py-3 {\n    padding-top: 0.75rem;\n    padding-bottom: 0.75rem;\n  }\n  .lg\\:py-8 {\n    padding-top: 2rem;\n    padding-bottom: 2rem;\n  }\n  .lg\\:pl-5 {\n    padding-left: 1.25rem;\n  }\n  .lg\\:pl-6 {\n    padding-left: 1.5rem;\n  }\n  .lg\\:pt-5 {\n    padding-top: 1.25rem;\n  }\n  .lg\\:text-grey-900 {\n    --tw-text-opacity: 1;\n    color: rgb(16 24 40 / var(--tw-text-opacity, 1));\n  }\n  .lg\\:hover\\:text-blue-600:hover {\n    --tw-text-opacity: 1;\n    color: rgb(44 106 239 / var(--tw-text-opacity, 1));\n  }\n  .lg\\:hover\\:before\\:bg-blue-600:hover::before {\n    content: var(--tw-content);\n    --tw-bg-opacity: 1;\n    background-color: rgb(44 106 239 / var(--tw-bg-opacity, 1));\n  }\n}\n.\\[\\&\\:has\\(\\~svg\\)\\]\\:pr-11:has(~ svg) {\n  padding-right: 2.75rem;\n}\n.\\[\\&\\:has\\(\\~svg\\)\\]\\:pr-12:has(~ svg) {\n  padding-right: 3rem;\n}\n.\\[\\&\\:has\\(\\~svg\\)\\]\\:pr-8:has(~ svg) {\n  padding-right: 2rem;\n}\n.\\[\\&\\>svg\\]\\:right-3\\.5 > svg {\n  right: 0.875rem;\n}\n.\\[\\&\\>svg\\]\\:top-\\[0\\.45rem\\] > svg {\n  top: 0.45rem;\n}\n.\\[\\&\\>svg\\]\\:top-\\[0\\.6rem\\] > svg {\n  top: 0.6rem;\n}\n.\\[\\&\\>svg\\]\\:top-\\[0\\.9rem\\] > svg {\n  top: 0.9rem;\n}\n.\\[\\&\\>svg\\]\\:top-\\[1\\.1rem\\] > svg {\n  top: 1.1rem;\n}\n.\\[\\&\\>svg\\]\\:size-3\\.5 > svg {\n  width: 0.875rem;\n  height: 0.875rem;\n}\n.\\[\\&\\>svg\\]\\:size-4 > svg {\n  width: 1rem;\n  height: 1rem;\n}\n.\\[\\&\\>svg\\]\\:size-5 > svg {\n  width: 1.25rem;\n  height: 1.25rem;\n}\n.\\[\\&\\[data-state\\=closed\\]\\>\\#minusicon\\]\\:hidden[data-state=closed] > #minusicon {\n  display: none;\n}\n.\\[\\&\\[data-state\\=open\\]\\>\\#plusicon\\]\\:hidden[data-state=open] > #plusicon {\n  display: none;\n}\n.\\[\\&\\[data-state\\=open\\]\\>svg\\]\\:rotate-180[data-state=open] > svg {\n  --tw-rotate: 180deg;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.\\[\\&_a\\]\\:text-blue-600 a {\n  --tw-text-opacity: 1;\n  color: rgb(44 106 239 / var(--tw-text-opacity, 1));\n}\n.\\[\\&_a\\]\\:underline a {\n  text-decoration-line: underline;\n}\n.\\[\\&_svg\\]\\:pointer-events-none svg {\n  pointer-events: none;\n}\n.\\[\\&_svg\\]\\:size-4 svg {\n  width: 1rem;\n  height: 1rem;\n}\n.\\[\\&_svg\\]\\:shrink-0 svg {\n  flex-shrink: 0;\n}\n',
);

// src/components/ui/toast.tsx
var ToastPrimitives = __toESM(require("@radix-ui/react-toast"), 1);
var import_class_variance_authority = require("class-variance-authority");
var import_lucide_react = require("lucide-react");
var React2 = __toESM(require("react"), 1);

// src/lib/utils.ts
var import_clsx = require("clsx");
var import_tailwind_merge = require("tailwind-merge");

// src/hooks/use-toast.ts
var React = __toESM(require("react"), 1);
var TOAST_LIMIT = 1;
var TOAST_REMOVE_DELAY = 1e6;
var count = 0;
function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}
var toastTimeouts = /* @__PURE__ */ new Map();
var addToRemoveQueue = (toastId) => {
  if (toastTimeouts.has(toastId)) {
    return;
  }
  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId);
    dispatch({
      type: "REMOVE_TOAST",
      toastId,
    });
  }, TOAST_REMOVE_DELAY);
  toastTimeouts.set(toastId, timeout);
};
var reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      };
    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t,
        ),
      };
    case "DISMISS_TOAST": {
      const { toastId } = action;
      if (toastId) {
        addToRemoveQueue(toastId);
      } else {
        state.toasts.forEach((toast2) => {
          addToRemoveQueue(toast2.id);
        });
      }
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === void 0
            ? {
                ...t,
                open: false,
              }
            : t,
        ),
      };
    }
    case "REMOVE_TOAST":
      if (action.toastId === void 0) {
        return {
          ...state,
          toasts: [],
        };
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      };
  }
};
var listeners = [];
var memoryState = { toasts: [] };
function dispatch(action) {
  memoryState = reducer(memoryState, action);
  listeners.forEach((listener) => {
    listener(memoryState);
  });
}
function toast({ ...props }) {
  const id = genId();
  const update = (props2) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props2, id },
    });
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id });
  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss();
      },
    },
  });
  return {
    id,
    dismiss,
    update,
  };
}
function useToast() {
  const [state, setState] = React.useState(memoryState);
  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, [state]);
  return {
    ...state,
    toast,
    dismiss: (toastId) => dispatch({ type: "DISMISS_TOAST", toastId }),
  };
}

// src/lib/utils.ts
function cn(...inputs) {
  return (0, import_tailwind_merge.twMerge)((0, import_clsx.clsx)(inputs));
}
var getAUProductUrl = (drug, condition) => {
  return `/${condition}/${drug}`?.toLowerCase()?.replaceAll(" ", "-");
};
var isEmpty = (val) => {
  if (
    val === void 0 ||
    val === null ||
    val === "" ||
    val == 0 ||
    val?.length === 0
  ) {
    return true;
  }
  if (typeof val === "object") {
    return Object.keys(val).length === 0 && val.constructor === Object;
  }
  return false;
};
var buildApiUrl = (endpoint, authFor) => {
  const baseUrl =
    authFor === "auth"
      ? process.env.NEXT_PUBLIC_AUTH_API_BASE_URL
      : process.env.NEXT_PUBLIC_USER_API_BASE_URL;
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_AUTH_API_BASE_URL is not defined");
  }
  return `${baseUrl}${endpoint}`;
};
var handleGetCookie = async (cookieName) => {
  try {
    const res = await fetch(
      `/api/cookie${cookieName ? "?cookieName=" + cookieName : ""}`,
      {
        method: "GET",
      },
    );
    const data = await res.json();
    return data;
  } catch (error) {
    return error;
  }
};
var shouldRefreshToken = (error) => {
  return (
    error.statusCode === 403 &&
    !HAS_API_REFRESH_TOKEN_CHANGED &&
    Boolean(handleGetCookie("refreshToken"))
  );
};
var handleSetCookie = async (cookieToSet) => {
  try {
    await fetch("/api/cookie", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ cookieToSet }),
    });
  } catch (error) {
    return error;
  }
};
var handleTokenRefresh = async (endPoint, method, body, headers, authFor) => {
  HAS_API_REFRESH_TOKEN_CHANGED = true;
  try {
    const generateTokenResponse = await fetchRequest(
      "auth/generate-token",
      "POST",
      {
        refresh_token: await handleGetCookie("refreshToken"),
      },
      "auth",
    );
    const { data: refreshTokenData, success: refreshTokenSuccess } =
      generateTokenResponse || {};
    if (
      !refreshTokenSuccess ||
      !refreshTokenData?.data?.access_token ||
      !refreshTokenData?.data?.refresh_token
    ) {
      handleSessionExpiration();
      throw new Error("Token refresh failed");
    }
    handleSetCookie({
      name: "token",
      value: refreshTokenData?.data?.access_token,
    });
    handleSetCookie({
      name: "refreshToken",
      value: refreshTokenData?.data?.refresh_token,
    });
    const retryHeaders = {
      ...headers,
      Authorization: `Bearer ${refreshTokenData?.data?.access_token}`,
    };
    return await fetchRequest(endPoint, method, body, authFor, retryHeaders);
  } catch (error) {
    handleSessionExpiration();
    throw error;
  } finally {
    HAS_API_REFRESH_TOKEN_CHANGED = false;
  }
};
var handleDeleteCookie = async () => {
  try {
    await fetch("/api/cookie", {
      method: "DELETE",
    });
  } catch (error) {
    return error;
  }
};
var handleSessionExpiration = () => {
  handleDeleteCookie();
  localStorage.removeItem("lastActivity");
  toast({
    title: "Session Expired",
    description: "You have been logged out due to token expiration.",
    variant: "destructive",
  });
};
var HAS_API_REFRESH_TOKEN_CHANGED = false;
var fetchRequest = async (
  endPoint,
  method,
  body = null,
  authFor,
  headers = { "Content-Type": "application/json" },
) => {
  const url = buildApiUrl(endPoint, authFor);
  const token = await handleGetCookie("token");
  if (!isEmpty(token.value)) {
    headers = {
      ...headers,
      ...(token.value ? { Authorization: `Bearer ${token.value}` } : {}),
    };
  }
  try {
    const options = {
      method,
      headers,
      ...(body && { body: JSON.stringify(body) }),
    };
    const response = await fetch(url, options);
    const data = await response.json();
    if (!response.ok) {
      const error = {
        statusCode: response.status,
        message: data?.message || "An unexpected error occurred",
      };
      throw error;
    }
    return { data, success: true };
  } catch (error) {
    const err = error;
    if (shouldRefreshToken(err)) {
      return await handleTokenRefresh(endPoint, method, body, headers, authFor);
    }
    return { error: err, success: false };
  }
};

// src/components/ui/toast.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var ToastProvider = ToastPrimitives.Provider;
var ToastViewport = React2.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastPrimitives.Viewport, {
    ref,
    className: cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className,
    ),
    ...props,
  }),
);
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;
var toastVariants = (0, import_class_variance_authority.cva)(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive:
          "destructive group border-destructive bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);
var Toast = React2.forwardRef(({ className, variant, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastPrimitives.Root, {
    ref,
    className: cn(toastVariants({ variant }), className),
    ...props,
  });
});
Toast.displayName = ToastPrimitives.Root.displayName;
var ToastAction = React2.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastPrimitives.Action, {
    ref,
    className: cn(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
      className,
    ),
    ...props,
  }),
);
ToastAction.displayName = ToastPrimitives.Action.displayName;
var ToastClose = React2.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastPrimitives.Close, {
    ref,
    className: cn(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      className,
    ),
    "toast-close": "",
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_lucide_react.X,
      { className: "h-4 w-4" },
    ),
  }),
);
ToastClose.displayName = ToastPrimitives.Close.displayName;
var ToastTitle = React2.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastPrimitives.Title, {
    ref,
    className: cn("text-sm font-semibold", className),
    ...props,
  }),
);
ToastTitle.displayName = ToastPrimitives.Title.displayName;
var ToastDescription = React2.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastPrimitives.Description, {
    ref,
    className: cn("text-sm opacity-90", className),
    ...props,
  }),
);
ToastDescription.displayName = ToastPrimitives.Description.displayName;

// src/components/ui/toaster.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function Toaster() {
  const { toasts } = useToast();
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(ToastProvider, {
    children: [
      toasts.map(function ({ id, title, description, action, ...props }) {
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          Toast,
          {
            ...props,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", {
                className: "grid gap-1",
                children: [
                  title &&
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ToastTitle, {
                      children: title,
                    }),
                  description &&
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      ToastDescription,
                      { children: description },
                    ),
                ],
              }),
              action,
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ToastClose, {}),
            ],
          },
          id,
        );
      }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ToastViewport, {}),
    ],
  });
}

// src/hooks/useActivityTracker.ts
var import_navigation2 = require("next/navigation");
var import_react2 = require("react");

// src/components/context/AuthContext.tsx
var import_navigation = require("next/navigation");
var import_react = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var AuthContext = (0, import_react.createContext)(void 0);
var AuthProvider = ({ children }) => {
  const [user, setUser] = (0, import_react.useState)(null);
  const [loading, setLoading] = (0, import_react.useState)(true);
  const router = (0, import_navigation.useRouter)();
  (0, import_react.useEffect)(() => {
    const initializeUserData = async () => {
      try {
        const data = await handleGetCookie("authUser");
        if (data?.value) {
          setUser(JSON.parse(data.value));
        }
      } catch (error) {
        setLoading(false);
        return error;
      } finally {
        setLoading(false);
      }
    };
    initializeUserData();
  }, []);
  const logout = (0, import_react.useCallback)(async () => {
    try {
      const token = await handleGetCookie("token");
      if (!token?.value) {
        throw new Error("Token not found. Unable to log out.");
      }
      await fetchRequest(
        "auth/logout",
        "POST",
        {
          user_id: user?.id,
          token: token.value,
        },
        "auth",
      );
      setUser(null);
      handleDeleteCookie();
      localStorage.removeItem("authUser");
      localStorage.removeItem("lastActivity");
      router.push("/login");
    } catch {
      toast({
        title: "Request Failed",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    }
  }, [user, router]);
  const tokenVerify = (0, import_react.useCallback)(
    async (tokenVerifyData, refreshToken) => {
      try {
        const { data, success } = await fetchRequest(
          "auth/token-verify",
          "POST",
          { token: tokenVerifyData },
          "auth",
        );
        if (!success || !data?.data) {
          throw new Error("Invalid token.");
        }
        setUser({ ...data.data, refreshToken });
        router.push("/");
      } catch {
        toast({
          title: "Token Verification Failed",
          description: "Invalid or expired token. Please log in again.",
          variant: "destructive",
        });
        setUser(null);
        router.push("/login");
      }
    },
    [router],
  );
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(AuthContext.Provider, {
    value: { user, loading, tokenVerify, logout },
    children,
  });
};
var useAuth = () => {
  const context = (0, import_react.useContext)(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// src/hooks/useActivityTracker.ts
var useActivityTracker = () => {
  const router = (0, import_navigation2.useRouter)();
  const { logout } = useAuth();
  (0, import_react2.useEffect)(() => {
    const updateLastActivity = () => {
      localStorage.setItem(
        "lastActivity",
        /* @__PURE__ */ new Date().toISOString(),
      );
    };
    const checkInactivity = () => {
      const lastActivity = localStorage.getItem("lastActivity");
      if (lastActivity) {
        const diffMs = Math.abs(
          /* @__PURE__ */ new Date().getTime() -
            new Date(lastActivity).getTime(),
        );
        const minutesInactive = Math.floor(diffMs / (1e3 * 60));
        if (minutesInactive >= 30) {
          localStorage.removeItem("lastActivity");
          logout();
        }
      }
    };
    updateLastActivity();
    document.addEventListener("mousemove", updateLastActivity);
    document.addEventListener("click", updateLastActivity);
    const interval = setInterval(checkInactivity, 1e3);
    return () => {
      document.removeEventListener("mousemove", updateLastActivity);
      document.removeEventListener("click", updateLastActivity);
      clearInterval(interval);
    };
  }, [logout, router]);
};
var useActivityTracker_default = useActivityTracker;

// src/lib/ApolloProvider.tsx
var import_client2 = require("@apollo/client");

// src/lib/apollo-client.ts
var import_client = require("@apollo/client");
var BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
if (!BASE_URL) {
  throw new Error("\u274C Missing NEXT_PUBLIC_API_BASE_URL in .env.local");
}
var httpLink = new import_client.HttpLink({
  uri: `${BASE_URL}/graphql/`,
  credentials: "same-origin",
});
function getLocalToken() {
  return handleGetCookie("token");
}
function getSessionToken() {
  return typeof window !== "undefined" ? sessionStorage.getItem("token") : null;
}
var authMiddleware = new import_client.ApolloLink((operation, forward) => {
  const auth = {};
  operation.setContext(async ({ headers = {} }) => {
    if (typeof window !== "undefined") {
      if (await getLocalToken()) {
        auth["authorization"] = `Bearer ${getLocalToken()}`;
      }
      const isRemoteAccess = sessionStorage.getItem("isRemoteAccess");
      if (isRemoteAccess === "true" && getSessionToken()) {
        auth["authorization"] = `Bearer ${getSessionToken()}`;
      }
    }
    return {
      headers: {
        ...headers,
        ...auth,
      },
    };
  });
  return forward(operation).map((response) => response);
});
var client = new import_client.ApolloClient({
  uri: `${BASE_URL}/graphql/`,
  cache: new import_client.InMemoryCache(),
  link:
    typeof window === "undefined"
      ? httpLink
      : import_client.ApolloLink.from([authMiddleware, httpLink]),
});
var apollo_client_default = client;

// src/lib/ApolloProvider.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var ApolloProviderWrapper = ({ children }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    import_client2.ApolloProvider,
    { client: apollo_client_default, children },
  );
};
var ApolloProvider_default = ApolloProviderWrapper;

// src/components/ClientRootLayout.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function ClientRootLayout({ children }) {
  useActivityTracker_default();
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(ApolloProvider_default, {
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("main", { children }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Toaster, {}),
    ],
  });
}

// src/components/MarkerComponent.tsx
var import_browser = __toESM(require("@marker.io/browser"), 1);
var import_react3 = require("react");
var PROJECT_ID = process.env.NEXT_PUBLIC_MARKER_PROJECT_ID ?? "";
var MarkerComponent = () => {
  (0, import_react3.useEffect)(() => {
    import_browser.default.loadWidget({
      project: PROJECT_ID,
    });
  }, []);
  return null;
};
var MarkerComponent_default = MarkerComponent;

// src/components/RedirectRoute.tsx
var import_navigation3 = require("next/navigation");
var import_react4 = require("react");
var import_jsx_runtime6 = require("react/jsx-runtime");
var EXCLUDED_PATHS = [
  "/login",
  "/forgot-password",
  "/check-email",
  "/reset-password",
  "/account-suspended",
  "/account-reinstated",
  "/expire-link",
  "/success-email",
  "/register",
  "/",
];
var RedirectRoute = ({ children }) => {
  const pathname = (0, import_navigation3.usePathname)();
  const { user, loading } = useAuth();
  (0, import_react4.useEffect)(() => {
    if (loading) return;
    if (!user && !EXCLUDED_PATHS.includes(pathname)) {
      handleSetCookie({
        name: "redirectPath",
        value: pathname,
      });
    }
  }, [loading, pathname, user]);
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    import_jsx_runtime6.Fragment,
    { children },
  );
};
var RedirectRoute_default = RedirectRoute;

// src/components/Footer/FooterMain.tsx
var import_lucide_react4 = require("lucide-react");
var import_image4 = __toESM(require("next/image"), 1);
var import_link3 = __toESM(require("next/link"), 1);

// src/components/Footer/Certificate.tsx
var import_image = __toESM(require("next/image"), 1);
var import_jsx_runtime7 = require("react/jsx-runtime");
var Certificate = ({ certificates }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", {
    className: "flex gap-5",
    children:
      certificates &&
      certificates.length > 0 &&
      certificates.map((icon, index) =>
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "div",
          {
            className: "flex h-6 flex-col max-md:ml-0 max-md:w-auto",
            children:
              icon?.imageSrc &&
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                import_image.default,
                {
                  loading: "lazy",
                  src: icon?.imageSrc || "",
                  alt: icon?.imageAlt || "",
                  className:
                    "box-border aspect-auto h-6 min-h-5 w-full min-w-5 shrink-0 overflow-hidden object-contain",
                  height: 24,
                  width: 100,
                },
              ),
          },
          index,
        ),
      ),
  });
};
var Certificate_default = Certificate;

// src/components/Footer/Links.tsx
var import_link = __toESM(require("next/link"), 1);

// src/components/Footer/AccordionComponent/index.tsx
var import_html_react_parser = __toESM(require("html-react-parser"), 1);

// src/components/ui/accordion.tsx
var AccordionPrimitive = __toESM(require("@radix-ui/react-accordion"), 1);
var import_lucide_react2 = require("lucide-react");
var React4 = __toESM(require("react"), 1);
var import_jsx_runtime8 = require("react/jsx-runtime");
var Accordion = AccordionPrimitive.Root;
var AccordionItem = React4.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AccordionPrimitive.Item, {
    ref,
    className: cn("border-t border-gray-200", className),
    ...props,
  }),
);
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = React4.forwardRef(
  (
    {
      className,
      children,
      isAccordionIconDefault = true,
      chevronColor = "rgb(102, 112, 133)",
      ...props
    },
    ref,
  ) => {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      AccordionPrimitive.Header,
      {
        className: "flex",
        children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          AccordionPrimitive.Trigger,
          {
            ref,
            className: cn(
              "flex flex-1 items-center justify-between py-4 text-base font-medium leading-base text-grey-900 transition-all md:text-xl md:leading-[28px] text-left",
              className,
              isAccordionIconDefault
                ? "[&[data-state=open]>svg]:rotate-180"
                : "[&[data-state=closed]>#minusicon]:hidden [&[data-state=open]>#plusicon]:hidden",
            ),
            ...props,
            children: [
              children,
              isAccordionIconDefault
                ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                    import_lucide_react2.ChevronDown,
                    {
                      color: chevronColor,
                      className:
                        "size-4 shrink-0 transition-transform duration-200 md:size-5",
                    },
                  )
                : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                    import_jsx_runtime8.Fragment,
                    {
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                          import_lucide_react2.Minus,
                          {
                            id: "minusicon",
                            color: "rgb(102, 112, 133)",
                            className:
                              "size-4 shrink-0 transition-transform duration-200 data-[state=closed]:hidden md:size-5",
                          },
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                          import_lucide_react2.Plus,
                          {
                            id: "plusicon",
                            color: "rgb(102, 112, 133)",
                            className:
                              "size-4 shrink-0 transition-transform duration-200 data-[state=open]:hidden md:size-5",
                          },
                        ),
                      ],
                    },
                  ),
            ],
          },
        ),
      },
    );
  },
);
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;
var AccordionContent = React4.forwardRef(
  ({ className, children, ...props }, ref) =>
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AccordionPrimitive.Content, {
      ref,
      className:
        "overflow-hidden text-sm font-normal leading-sm text-grey-600 transition-all md:text-base md:leading-base",
      ...props,
      children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", {
        className: cn("pb-4 pt-0", className),
        children,
      }),
    }),
);
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

// src/components/Footer/AccordionComponent/index.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function AccordionComponent({ accordionItems, isAccordionIconDefault = true }) {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Accordion, {
    type: "single",
    collapsible: true,
    children:
      accordionItems &&
      accordionItems.length > 0 &&
      accordionItems.map((item, index) => {
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          AccordionItem,
          {
            value: `accordion-item-${index}`,
            className: "h-full",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AccordionTrigger, {
                id: `accordion-item-${index + 1}`,
                "aria-description": `Trigger to open content of - ${item.headline}`,
                isAccordionIconDefault,
                children: item.headline,
              }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AccordionContent, {
                "aria-labelledby": `accordion-item-${index + 1}`,
                className: "[&_a]:text-blue-600 [&_a]:underline",
                children: (0, import_html_react_parser.default)(item.content),
              }),
            ],
          },
          `accordion-item-${index}`,
        );
      }),
  });
}

// src/components/Footer/Links.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var Links = ({ linksData }) => {
  const accordionItems =
    linksData &&
    linksData.length > 0 &&
    linksData.map((category) => ({
      headline: category.headline,
      content: `
			<ul>
				${
          category.links && category.links.length > 0
            ? category.links
                .map(
                  (link, index) =>
                    `<li className='mb-4 last:mb-0 list-none pl-0' href="${link.url} key={${index}}>${link.title}</li>`,
                )
                .join("")
            : ""
        }
			</ul>
		`,
    }));
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", {
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", {
        className: "hidden gap-8 sm:flex sm:flex-row sm:justify-between",
        children:
          linksData &&
          linksData.length > 0 &&
          linksData.map((category, index) =>
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
              "div",
              {
                className: "flex w-full flex-col gap-5",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", {
                    className: "text-xl font-medium leading-7 text-grey-500",
                    children: category.headline,
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", {
                    children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                      "ul",
                      {
                        className: "flex flex-col gap-4 pl-0",
                        children: [
                          category.links &&
                            category.links.length > 0 &&
                            category.links.map((data, index2) =>
                              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                                "li",
                                {
                                  className: "list-none",
                                  children: /* @__PURE__ */ (0,
                                  import_jsx_runtime10.jsx)(
                                    import_link.default,
                                    {
                                      href: data.url,
                                      className:
                                        "text-base font-normal leading-base text-grey-900",
                                      children: data.title,
                                    },
                                  ),
                                },
                                index2,
                              ),
                            ),
                          index === 3
                            ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                                "p",
                                {
                                  className:
                                    "text-sm font-normal text-grey-400",
                                  children: [
                                    "\xA9 Copyright ",
                                    /* @__PURE__ */ new Date().getFullYear(),
                                  ],
                                },
                              )
                            : null,
                        ],
                      },
                    ),
                  }),
                ],
              },
              index,
            ),
          ),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", {
        className: "sm:hidden",
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          AccordionComponent,
          {
            accordionItems: (accordionItems && accordionItems) || void 0,
          },
        ),
      }),
    ],
  });
};
var Links_default = Links;

// src/components/Footer/PaymentIcons.tsx
var import_image2 = __toESM(require("next/image"), 1);
var import_jsx_runtime11 = require("react/jsx-runtime");
var PaymentIcons = ({ paymentIcons }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", {
    className: "flex justify-start gap-3 sm:justify-end",
    children:
      paymentIcons &&
      paymentIcons.length > 0 &&
      paymentIcons.map((icon, index) =>
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "div",
          {
            className:
              "flex h-6 w-[34px] flex-col rounded border border-grey-200 p-1 max-md:ml-0",
            children:
              icon.imageSrc &&
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                import_image2.default,
                {
                  loading: "lazy",
                  src: icon.imageSrc,
                  alt: icon.imageAlt,
                  className:
                    "!relative box-border aspect-auto h-4 min-h-3 w-auto shrink-0 overflow-hidden",
                  fill: true,
                  objectFit: "contain",
                  objectPosition: "relative",
                },
              ),
          },
          index,
        ),
      ),
  });
};
var PaymentIcons_default = PaymentIcons;

// src/components/Footer/ScrollToTopButton/index.tsx
var import_lucide_react3 = require("lucide-react");
var import_react5 = require("react");

// src/components/ui/button.tsx
var import_react_slot = require("@radix-ui/react-slot");
var import_class_variance_authority2 = require("class-variance-authority");
var React5 = __toESM(require("react"), 1);
var import_jsx_runtime12 = require("react/jsx-runtime");
var buttonVariants = (0, import_class_variance_authority2.cva)(
  "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-grey-300",
  {
    variants: {
      variant: {
        primary:
          "bg-blue-600 text-white hover:bg-blue-700 focus-visible:shadow-[0px_0px_0px_4px_rgb(215,232,255,1)] disabled:bg-grey-50",
        secondary:
          "border border-grey-300 bg-white text-grey-600 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] hover:bg-grey-50 hover:text-grey-700 focus-visible:shadow-[0px_0px_0px_4px_rgb(244,244,245,1)] disabled:border-grey-200 disabled:bg-white",
        textGrey: "text-grey-600 disabled:bg-grey-50",
        link: "cursor-pointer text-blue-700 underline",
      },
      size: {
        sm: "h-7 gap-1 px-2 py-1 text-xs [&:has(~svg)]:pr-8 [&>svg]:right-3.5 [&>svg]:top-[0.45rem] [&>svg]:size-3.5",
        md: "h-10 gap-1 px-4 py-2 text-base [&:has(~svg)]:pr-11 [&>svg]:top-[0.6rem] [&>svg]:size-4",
        lg: "h-12 gap-1.5 px-6 py-2 text-base [&:has(~svg)]:pr-12 [&>svg]:top-[0.9rem] [&>svg]:size-5",
        xl: "h-14 gap-1.5 px-10 py-2 text-base [&:has(~svg)]:pr-12 [&>svg]:top-[1.1rem] [&>svg]:size-5",
      },
      radius: {
        round: "rounded",
        full: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      radius: "round",
    },
  },
);
var Button = React5.forwardRef(
  (
    {
      className,
      variant = "primary",
      size,
      radius,
      loading,
      asChild = false,
      iconRight,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? import_react_slot.Slot : "button";
    const IconRight = iconRight;
    let loadingClass = "";
    if (loading) {
      loadingClass =
        "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 ";
      switch (variant) {
        case "primary":
          loadingClass += "bg-blue-50 text-blue-700 pointer-events-none";
          break;
        case "secondary":
          loadingClass += "pointer-events-none";
          break;
        default:
          loadingClass += "";
      }
    }
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Comp, {
      className: cn(
        buttonVariants({
          variant,
          size,
          radius,
          className,
        }),
        loadingClass,
        iconRight && !loading && "gap-2",
      ),
      ref,
      ...props,
      children: loading
        ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", {
            className: "flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                width: "14",
                height: "14",
                viewBox: "0 0 14 14",
                fill: "none",
                stroke: "currentColor",
                className: "animate-spin",
                children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                  "path",
                  {
                    d: "M7.00008 1.16699V3.50033M7.00008 10.5003V12.8337M2.87591 2.87616L4.52674 4.52699M9.47341 9.47366L11.1242 11.1245M1.16675 7.00033H3.50008M10.5001 7.00033H12.8334M2.87591 11.1245L4.52674 9.47366M9.47341 4.52699L11.1242 2.87616",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  },
                ),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", {
                className: "text-current",
                children: "Loading",
              }),
            ],
          })
        : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
            import_jsx_runtime12.Fragment,
            {
              children: [
                props.children,
                IconRight &&
                  !loading &&
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconRight, {
                    color: "rgb(71, 84, 103)",
                    className: "size-4",
                  }),
              ],
            },
          ),
    });
  },
);
Button.displayName = "Button";

// src/components/Footer/ScrollToTopButton/index.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
var ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = (0, import_react5.useState)(false);
  const handleScroll = (0, import_react5.useCallback)(() => {
    if (window.scrollY >= 200) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, []);
  const scrollToTop = (0, import_react5.useCallback)(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  (0, import_react5.useEffect)(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    // for mobile screen only
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", {
      className: `bg-white px-4 pb-6 pt-12 transition-opacity duration-300 md:hidden ${isVisible ? "opacity-100" : "pointer-events-none opacity-0"}`,
      "aria-label": "scroll-to-top-container",
      children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Button, {
        radius: "full",
        size: "md",
        onClick: scrollToTop,
        "aria-label": "scroll-to-top-btn",
        variant: "secondary",
        className: `w-full border-none bg-grey-50`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            import_lucide_react3.ChevronUp,
            { strokeWidth: 2.25, size: "14px" },
          ),
          "Back to top",
        ],
      }),
    })
  );
};
var ScrollToTopButton_default = ScrollToTopButton;

// src/components/Footer/SocialMediaLinks/index.tsx
var import_image3 = __toESM(require("next/image"), 1);
var import_link2 = __toESM(require("next/link"), 1);
var import_jsx_runtime14 = require("react/jsx-runtime");
var SocialMediaLinks = ({
  socialMedias,
  className,
  width = 24,
  height = 24,
  isNameVisible = false,
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", {
    className: "flex gap-3",
    children: socialMedias?.map((socialMedia, index) =>
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        import_link2.default,
        {
          href: socialMedia?.mediaUrl || "#",
          target: "_blank",
          rel: "noopener noreferrer",
          children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", {
            className: "flex flex-col items-center justify-center gap-y-1",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", {
                className: cn(
                  "flex size-12 items-center justify-center rounded-full border border-grey-100",
                  className || "",
                ),
                children:
                  socialMedia?.imageSrc &&
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                    import_image3.default,
                    {
                      width,
                      height,
                      alt: socialMedia?.mediaName,
                      src: socialMedia?.imageSrc,
                    },
                  ),
              }),
              isNameVisible &&
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", {
                  className: "w-max text-xs capitalize text-grey-500",
                  children: socialMedia?.mediaName,
                }),
            ],
          }),
        },
        `${socialMedia?.mediaName}_${index}`,
      ),
    ),
  });
};
var SocialMediaLinks_default = SocialMediaLinks;

// src/components/Footer/FooterMain.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
var FooterMain = ({
  logoUrl,
  socialMedias,
  certificates,
  paymentIcons,
  linksData,
  email,
  hours,
  phone,
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
    import_jsx_runtime15.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          ScrollToTopButton_default,
          {},
        ),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("footer", {
          className: "w-full pb-6 pt-12 md:pb-12 md:pt-[120px]",
          "aria-label": "Footer",
          children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", {
            className:
              "mx-auto flex w-full max-w-screen-2xl flex-col gap-12 px-4 md:px-10",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", {
                className: "flex flex-col justify-between gap-8 md:flex-row",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", {
                    className: "flex flex-col gap-5",
                    children: [
                      logoUrl &&
                        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                          import_image4.default,
                          {
                            loading: "lazy",
                            src: logoUrl || "",
                            alt: "Company logo",
                            className:
                              "box-border aspect-[3.58] h-12 min-h-5 w-full min-w-5 shrink-0 overflow-hidden object-contain object-left",
                            width: 205,
                            height: 48,
                          },
                        ),
                      (!!phone || !!email || !!hours) &&
                        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", {
                          className: "flex flex-col gap-1",
                          children: [
                            (!!hours || !!phone) &&
                              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
                                "p",
                                {
                                  className:
                                    "flex h-auto flex-row items-center gap-2 text-base font-normal leading-7 text-grey-900",
                                  children: [
                                    !!phone && "Call us: ",
                                    !!hours &&
                                      /* @__PURE__ */ (0,
                                      import_jsx_runtime15.jsx)("span", {
                                        className:
                                          "text-base text-alphaDark-60",
                                        children: hours,
                                      }),
                                  ],
                                },
                              ),
                            !!phone &&
                              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
                                "p",
                                {
                                  className:
                                    "flex flex-row items-center gap-2 leading-7",
                                  children: [
                                    /* @__PURE__ */ (0,
                                    import_jsx_runtime15.jsx)(
                                      import_lucide_react4.Phone,
                                      { size: 20 },
                                    ),
                                    " ",
                                    /* @__PURE__ */ (0,
                                    import_jsx_runtime15.jsx)("span", {
                                      className: "text-base text-grey-900",
                                      children: phone,
                                    }),
                                  ],
                                },
                              ),
                            !!email &&
                              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
                                import_jsx_runtime15.Fragment,
                                {
                                  children: [
                                    /* @__PURE__ */ (0,
                                    import_jsx_runtime15.jsxs)("p", {
                                      className:
                                        "flex h-auto flex-row items-center gap-2 text-base font-normal leading-7 text-grey-900",
                                      children: ["Contact us:", " "],
                                    }),
                                    /* @__PURE__ */ (0,
                                    import_jsx_runtime15.jsxs)(
                                      import_link3.default,
                                      {
                                        href: `mailto:${email}`,
                                        className:
                                          "flex flex-row items-center gap-2 leading-7",
                                        children: [
                                          /* @__PURE__ */ (0,
                                          import_jsx_runtime15.jsx)(
                                            import_lucide_react4.Mail,
                                            { size: 20 },
                                          ),
                                          " ",
                                          /* @__PURE__ */ (0,
                                          import_jsx_runtime15.jsx)("span", {
                                            className:
                                              "text-base text-grey-900",
                                            children: "Customer Services",
                                          }),
                                        ],
                                      },
                                    ),
                                  ],
                                },
                              ),
                          ],
                        }),
                    ],
                  }),
                  !!socialMedias?.length &&
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", {
                      className: "content-end items-baseline",
                      children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                        SocialMediaLinks_default,
                        { socialMedias },
                      ),
                    }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("hr", {
                className: "hidden h-px bg-grey-200 sm:flex",
              }),
              !!linksData?.length &&
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Links_default, {
                  linksData,
                }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("hr", {
                className: "hidden h-px bg-grey-200 sm:flex",
              }),
              (!!certificates?.length || !!paymentIcons?.length) &&
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", {
                  className:
                    "flex max-h-none flex-col justify-between gap-8 md:flex-row lg:max-h-6",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                      Certificate_default,
                      { certificates },
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                      PaymentIcons_default,
                      { paymentIcons },
                    ),
                  ],
                }),
            ],
          }),
        }),
      ],
    },
  );
};
var FooterMain_default = FooterMain;

// src/components/Footer/Footer.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
var Footer = ({
  logoUrl,
  socialMedias,
  certificates,
  paymentIcons,
  linksData,
  email,
  hours,
  phone,
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("main", {
    children: [
      process.env.NEXT_PUBLIC_NODE_ENV === "stage" &&
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
          MarkerComponent_default,
          {},
        ),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(AuthProvider, {
        children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
          RedirectRoute_default,
          {
            children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              ClientRootLayout,
              {
                children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                  FooterMain_default,
                  {
                    logoUrl,
                    socialMedias,
                    certificates,
                    paymentIcons,
                    linksData,
                    phone,
                    hours,
                    email,
                  },
                ),
              },
            ),
          },
        ),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Toaster, {}),
    ],
  });
};
var Footer_default = Footer;

// src/components/Header/HeaderMain.tsx
var import_lucide_react11 = require("lucide-react");
var import_image11 = __toESM(require("next/image"), 1);
var import_react11 = require("react");

// src/components/Header/BottomHeader.tsx
var import_react7 = require("react");

// src/components/Header/AdviceSupport.tsx
var import_lucide_react5 = require("lucide-react");
var import_image5 = __toESM(require("next/image"), 1);
var import_link4 = __toESM(require("next/link"), 1);
var import_jsx_runtime17 = require("react/jsx-runtime");
var ContentSection = ({
  textForAdviceSupportSection,
  textForAdviceSupportUrl,
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", {
    className:
      "flex flex-row gap-5 py-4 max-md:ml-0 max-md:w-full sm:gap-0 lg:flex-col",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", {
        className:
          "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", {
            className: "flex lg:hidden",
            children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              import_image5.default,
              {
                width: 40,
                height: 40,
                className: "rounded-md",
                src: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F6c019ee1fdb14c1fb4bb59c0a78af768",
                alt: "image",
              },
            ),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_link4.default, {
            href: textForAdviceSupportUrl || "",
            className:
              "relative box-border h-auto shrink-0 font-medium text-grey-900",
            children: textForAdviceSupportSection,
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", {
        className: "flex lg:hidden",
        children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          import_lucide_react5.ChevronRight,
          { className: "text-blue-600" },
        ),
      }),
    ],
  });
};
var AdviceSupport_default = ContentSection;

// src/components/Header/Categories.tsx
var import_lucide_react6 = require("lucide-react");
var import_image6 = __toESM(require("next/image"), 1);
var import_link5 = __toESM(require("next/link"), 1);
var import_jsx_runtime18 = require("react/jsx-runtime");
var Categories = ({
  selectedCategory,
  setSelectedCategory,
  isSidebarOpen,
  categories,
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("nav", {
    className: "flex flex-col max-lg:ml-0 max-md:w-full",
    children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", {
      className: "relative box-border flex shrink-0 flex-col",
      children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("ul", {
        className: "flex gap-0 max-lg:flex-col sm:gap-5",
        children:
          categories &&
          categories.length > 0 &&
          categories.map((item, index) =>
            /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
              "li",
              {
                className:
                  "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", {
                    className:
                      "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", {
                        className: "flex lg:hidden",
                        children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                          import_image6.default,
                          {
                            width: 40,
                            height: 40,
                            className: "rounded-md",
                            src: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F6c019ee1fdb14c1fb4bb59c0a78af768",
                            alt: "",
                          },
                        ),
                      }),
                      isSidebarOpen
                        ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                            import_link5.default,
                            {
                              href: "#",
                              className: `relative flex cursor-pointer flex-col p-4 pl-0 lg:hidden lg:pl-5 ${selectedCategory === item?.name ? "before:absolute before:bottom-0 sm:text-blue-600 sm:before:inset-x-4 sm:before:h-1 sm:before:bg-blue-600" : "hover:before:absolute hover:before:inset-x-4 hover:before:bottom-0 hover:before:h-1 hover:before:transition-all hover:before:duration-300 lg:hover:text-blue-600 lg:hover:before:bg-blue-600"} max-md:ml-0 max-md:w-full`,
                              onClick: () => setSelectedCategory(item?.name),
                              children: /* @__PURE__ */ (0,
                              import_jsx_runtime18.jsx)("div", {
                                className:
                                  "relative box-border h-auto shrink-0 text-base font-medium text-grey-900",
                                children: item?.name,
                              }),
                            },
                          )
                        : /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                            import_link5.default,
                            {
                              href: `${item?.slug}`,
                              className: cn(
                                "relative hidden cursor-pointer flex-col pr-4 pt-4 pl-4 max-md:ml-0 max-md:w-full lg:flex h-0 lg:h-14",
                                selectedCategory === item?.name
                                  ? "before:absolute before:bottom-0 sm:text-blue-600 sm:before:inset-x-4 sm:before:h-1 sm:before:bg-blue-600"
                                  : "hover:before:absolute hover:before:inset-x-4 hover:before:bottom-0 hover:before:h-1 hover:before:transition-all hover:before:duration-300 lg:hover:text-blue-600 lg:hover:before:bg-blue-600",
                              ),
                              onMouseOver: () =>
                                setSelectedCategory(item?.name),
                              children: /* @__PURE__ */ (0,
                              import_jsx_runtime18.jsx)("div", {
                                className:
                                  "relative box-border h-auto shrink-0 text-base font-medium text-grey-900",
                                children: item?.name,
                              }),
                            },
                          ),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", {
                    className: "flex lg:hidden",
                    children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                      import_lucide_react6.ChevronRight,
                      { className: "text-blue-600" },
                    ),
                  }),
                ],
              },
              index,
            ),
          ),
      }),
    }),
  });
};
var Categories_default = Categories;

// src/components/Header/CategoryPage.tsx
var import_lucide_react7 = require("lucide-react");
var import_image7 = __toESM(require("next/image"), 1);
var import_link6 = __toESM(require("next/link"), 1);
var import_react6 = require("react");
var import_jsx_runtime19 = require("react/jsx-runtime");
var CategoryPage = ({ selectedCategory, setSelectedCategory }) => {
  const [selectedSubCategory, setSelectedSubCategory] = (0,
  import_react6.useState)(false);
  const categoriesData = {
    "Women's": [
      "All women\u2019s health",
      "Contraceptive pill",
      "Cystitis",
      "Period delay",
      "Thrush",
    ],
    "Men's": [
      "All men\u2019s health",
      "Erectile dysfunction",
      "Hair loss",
      "Premature ejaculation",
    ],
    "Weight Loss": ["All weight loss"],
    "Sexual Health": [
      "All sexual health",
      "Chlamydia treatment",
      "Contraceptive pill",
      "Erectile dysfunction",
    ],
    Skin: ["Skincare", "Acne", "Eczema/dry skin", "Psoriasis", "Rosacea"],
    Hair: ["Men\u2019s hair loss", "Women\u2019s hair loss"],
    General: ["Vitamins", "First aid", "Sleep aids"],
  };
  const Treatments = [
    "Treatment 1",
    "Treatment 2",
    "Treatment 3",
    "Treatment 4",
  ];
  const Medicines = [
    "Medicines 1",
    "Medicines 2",
    "Medicines 3",
    "Medicines 4",
  ];
  const subcategories = categoriesData[selectedCategory] || [];
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", {
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", {
        className: "border-t bg-gray-200",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", {
        className: "z-10 rounded-b-xl bg-white ",
        children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", {
          className: "container p-0 lg:px-5 lg:py-8",
          children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", {
            className: "block gap-8 sm:grid-cols-2 lg:grid lg:grid-cols-3",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", {
                className: "hidden lg:block",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("h2", {
                    className:
                      "mb-4 text-lg font-semibold text-gray-800 sm:text-xl",
                    children: [selectedCategory || "Category", " Health"],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("ul", {
                    className: "space-y-2 text-grey-700",
                    children:
                      subcategories.length > 0
                        ? subcategories.map((item, index) =>
                            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                              "li",
                              {
                                className: "hover:text-blue-600",
                                children: item,
                              },
                              index,
                            ),
                          )
                        : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("li", {
                            className: "text-grey-500",
                            children: "Please select a category.",
                          }),
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", {
                className: "hidden lg:block",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h2", {
                    className: "mb-4 text-lg font-semibold text-gray-800",
                    children: "Popular Treatments",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("ul", {
                    className: "space-y-2",
                    children: Treatments.map((treatment, index) =>
                      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
                        "li",
                        {
                          className: "flex items-center gap-2 text-grey-700",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                              "span",
                              { children: treatment },
                            ),
                            /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
                              "span",
                              {
                                className: `flex items-center ${index === 2 ? "text-grey-500" : index === 3 ? "text-red-500" : "text-green-500"}`,
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                                    "span",
                                    {
                                      className: `mr-2 size-2 rounded-full ${index === 2 ? "bg-gray-500" : index === 3 ? "bg-red-500" : "bg-green-500"}`,
                                    },
                                  ),
                                  index === 2
                                    ? "Back soon"
                                    : index === 3
                                      ? "Running low"
                                      : "Available",
                                ],
                              },
                            ),
                          ],
                        },
                        index,
                      ),
                    ),
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", {
                className: "hidden justify-center sm:justify-end lg:flex",
                children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
                  "div",
                  {
                    className:
                      "max-w-xs overflow-hidden rounded-lg bg-white shadow-md",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                        import_image7.default,
                        {
                          src: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2Fb815ac80464846eebb1a92a6eabe86d6",
                          alt: "Probiotics",
                          className: "h-44 w-60 object-cover",
                          width: 180,
                          height: 240,
                        },
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", {
                        className: "bg-orange-50 p-4",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h3", {
                            className:
                              "mb-2 text-lg font-semibold text-gray-800",
                            children: "What are probiotics?",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("p", {
                            className: "text-sm text-grey-600",
                            children: [
                              "6 min read",
                              " ",
                              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                                "span",
                                {
                                  className:
                                    "ml-1 text-blue-500 hover:underline",
                                  children: "\u2197",
                                },
                              ),
                            ],
                          }),
                        ],
                      }),
                    ],
                  },
                ),
              }),
              selectedSubCategory
                ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", {
                    className:
                      "relative box-border flex shrink-0 flex-col lg:hidden",
                    children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
                      "ul",
                      {
                        className: "flex gap-0 max-lg:flex-col lg:gap-5",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", {
                            className:
                              "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0",
                            children: /* @__PURE__ */ (0,
                            import_jsx_runtime19.jsxs)("div", {
                              className:
                                "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                                  import_lucide_react7.ChevronLeft,
                                  { className: "text-blue-600" },
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                                  import_link6.default,
                                  {
                                    href: "#",
                                    className: `relative flex cursor-pointer flex-col p-4 pl-0 max-md:ml-0 max-md:w-full lg:pl-5`,
                                    children: /* @__PURE__ */ (0,
                                    import_jsx_runtime19.jsx)("div", {
                                      className:
                                        "relative box-border h-auto shrink-0 text-base font-medium text-blue-600",
                                      onClick: () =>
                                        setSelectedSubCategory(false),
                                      children: "Back",
                                    }),
                                  },
                                ),
                              ],
                            }),
                          }),
                          Medicines.map((item, index) =>
                            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                              import_jsx_runtime19.Fragment,
                              {
                                children:
                                  index == 0
                                    ? /* @__PURE__ */ (0,
                                      import_jsx_runtime19.jsx)("div", {
                                        className:
                                          "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0",
                                        children: /* @__PURE__ */ (0,
                                        import_jsx_runtime19.jsx)("div", {
                                          className:
                                            "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col",
                                          children: /* @__PURE__ */ (0,
                                          import_jsx_runtime19.jsx)(
                                            import_link6.default,
                                            {
                                              href: "#",
                                              className: `relative flex cursor-pointer flex-col p-4 pl-0 max-md:ml-0 max-md:w-full lg:pl-5`,
                                              children: /* @__PURE__ */ (0,
                                              import_jsx_runtime19.jsx)("div", {
                                                className:
                                                  "relative box-border h-auto shrink-0 text-base font-medium text-grey-900",
                                                children: item,
                                              }),
                                            },
                                          ),
                                        }),
                                      })
                                    : /* @__PURE__ */ (0,
                                      import_jsx_runtime19.jsx)(
                                        "li",
                                        {
                                          className:
                                            "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0",
                                          children: /* @__PURE__ */ (0,
                                          import_jsx_runtime19.jsx)("div", {
                                            className:
                                              "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col",
                                            children: /* @__PURE__ */ (0,
                                            import_jsx_runtime19.jsx)(
                                              import_link6.default,
                                              {
                                                href: "#",
                                                className: `relative flex cursor-pointer flex-col p-4 pl-0 lg:pl-5 ${selectedCategory === item ? "before:absolute before:bottom-0 sm:text-blue-600 sm:before:inset-x-4 sm:before:h-1 sm:before:bg-blue-600" : "hover:before:absolute hover:before:inset-x-4 hover:before:bottom-0 hover:before:h-1 hover:before:transition-all hover:before:duration-300 lg:hover:text-blue-600 lg:hover:before:bg-blue-600"} max-md:ml-0 max-md:w-full`,
                                                children: /* @__PURE__ */ (0,
                                                import_jsx_runtime19.jsx)(
                                                  "div",
                                                  {
                                                    className:
                                                      "relative box-border h-auto shrink-0 text-base font-medium text-grey-900",
                                                    children: item,
                                                  },
                                                ),
                                              },
                                            ),
                                          }),
                                        },
                                        index,
                                      ),
                              },
                            ),
                          ),
                        ],
                      },
                    ),
                  })
                : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", {
                    className:
                      "relative box-border flex shrink-0 flex-col lg:hidden",
                    children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
                      "ul",
                      {
                        className: "flex gap-0 max-lg:flex-col lg:gap-5",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", {
                            className:
                              "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0",
                            children: /* @__PURE__ */ (0,
                            import_jsx_runtime19.jsxs)("div", {
                              className:
                                "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col",
                              onClick: () => setSelectedCategory(""),
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                                  import_lucide_react7.ChevronLeft,
                                  { className: "text-blue-600" },
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                                  import_link6.default,
                                  {
                                    href: "#",
                                    className: `relative flex cursor-pointer flex-col p-4 pl-0 max-md:ml-0 max-md:w-full lg:pl-5`,
                                    children: /* @__PURE__ */ (0,
                                    import_jsx_runtime19.jsx)("div", {
                                      className:
                                        "relative box-border h-auto shrink-0 text-base font-medium text-blue-600",
                                      children: "Back",
                                    }),
                                  },
                                ),
                              ],
                            }),
                          }),
                          subcategories.map((item, index) =>
                            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                              import_jsx_runtime19.Fragment,
                              {
                                children:
                                  index == 0
                                    ? /* @__PURE__ */ (0,
                                      import_jsx_runtime19.jsx)("div", {
                                        className:
                                          "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0",
                                        children: /* @__PURE__ */ (0,
                                        import_jsx_runtime19.jsx)("div", {
                                          className:
                                            "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col",
                                          children: /* @__PURE__ */ (0,
                                          import_jsx_runtime19.jsx)(
                                            import_link6.default,
                                            {
                                              href: "#",
                                              className: `relative flex cursor-pointer flex-col p-4 pl-0 max-md:ml-0 max-md:w-full lg:pl-5`,
                                              children: /* @__PURE__ */ (0,
                                              import_jsx_runtime19.jsx)("div", {
                                                className:
                                                  "relative box-border h-auto shrink-0 text-base font-medium text-grey-900",
                                                children: item,
                                              }),
                                            },
                                          ),
                                        }),
                                      })
                                    : /* @__PURE__ */ (0,
                                      import_jsx_runtime19.jsxs)(
                                        "li",
                                        {
                                          onClick: () => {
                                            setSelectedSubCategory(true);
                                          },
                                          className:
                                            "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0",
                                          children: [
                                            /* @__PURE__ */ (0,
                                            import_jsx_runtime19.jsx)("div", {
                                              className:
                                                "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col",
                                              children: /* @__PURE__ */ (0,
                                              import_jsx_runtime19.jsx)(
                                                import_link6.default,
                                                {
                                                  href: "#",
                                                  className: `relative flex cursor-pointer flex-col p-4 pl-0 lg:pl-5 ${selectedCategory === item ? "before:absolute before:bottom-0 sm:text-blue-600 sm:before:inset-x-4 sm:before:h-1 sm:before:bg-blue-600" : "hover:before:absolute hover:before:inset-x-4 hover:before:bottom-0 hover:before:h-1 hover:before:transition-all hover:before:duration-300 lg:hover:text-blue-600 lg:hover:before:bg-blue-600"} max-md:ml-0 max-md:w-full`,
                                                  children: /* @__PURE__ */ (0,
                                                  import_jsx_runtime19.jsx)(
                                                    "div",
                                                    {
                                                      className:
                                                        "relative box-border h-auto shrink-0 text-base font-medium text-grey-900",
                                                      children: item,
                                                    },
                                                  ),
                                                },
                                              ),
                                            }),
                                            /* @__PURE__ */ (0,
                                            import_jsx_runtime19.jsx)("div", {
                                              className: "flex lg:hidden",
                                              children: /* @__PURE__ */ (0,
                                              import_jsx_runtime19.jsx)(
                                                import_lucide_react7.ChevronRight,
                                                { className: "text-blue-600" },
                                              ),
                                            }),
                                          ],
                                        },
                                        index,
                                      ),
                              },
                            ),
                          ),
                        ],
                      },
                    ),
                  }),
            ],
          }),
        }),
      }),
    ],
  });
};
var CategoryPage_default = CategoryPage;

// src/components/Header/BottomHeader.tsx
var import_jsx_runtime20 = require("react/jsx-runtime");
var MainContent = ({
  selectedCategory,
  setSelectedCategory,
  isSidebarOpen,
  categories,
  textForAdviceSupportSection,
  textForAdviceSupportUrl,
}) => {
  const containerRef = (0, import_react7.useRef)(null);
  (0, import_react7.useEffect)(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setSelectedCategory("");
      }
    };
    document.addEventListener("mousemove", handleClickOutside);
    return () => {
      document.removeEventListener("mousemove", handleClickOutside);
    };
  }, [setSelectedCategory]);
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", {
    ref: containerRef,
    className: "relative",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("main", {
        className: cn(
          "relative mb-48 flex-col lg:mb-0",
          !isEmpty(selectedCategory) ? "" : "flex",
          !isEmpty(selectedCategory) && isSidebarOpen ? "hidden" : "",
        ),
        children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", {
          className: "container relative box-border flex shrink-0 flex-col",
          children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", {
            className: "flex justify-between gap-0 max-lg:flex-col lg:gap-5",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                Categories_default,
                {
                  selectedCategory,
                  setSelectedCategory,
                  isSidebarOpen,
                  categories,
                },
              ),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                AdviceSupport_default,
                {
                  textForAdviceSupportSection,
                  textForAdviceSupportUrl,
                },
              ),
            ],
          }),
        }),
      }),
      isEmpty(selectedCategory)
        ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", {
            className: "hidden h-1 bg-blue-600 lg:block",
          })
        : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", {
            className: " h-1 bg-transparent lg:block",
          }),
      !isEmpty(selectedCategory) &&
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", {
          className: "absolute top-0 z-50 hidden w-full md:top-14 lg:block",
          children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
            CategoryPage_default,
            {
              selectedCategory,
              setSelectedCategory,
            },
          ),
        }),
      !isEmpty(selectedCategory) &&
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", {
          className: "relative top-0 z-50 w-full lg:top-14 lg:hidden",
          children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
            CategoryPage_default,
            {
              selectedCategory,
              setSelectedCategory,
            },
          ),
        }),
    ],
  });
};
var BottomHeader_default = MainContent;

// src/components/Header/logo.tsx
var import_image8 = __toESM(require("next/image"), 1);
var import_link7 = __toESM(require("next/link"), 1);
var import_jsx_runtime21 = require("react/jsx-runtime");
var Logo = ({ src, height, width, mobileLogoUrl, isSidebarOpen }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", {
    className: "block flex-col max-md:ml-0 lg:flex",
    children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
      import_link7.default,
      {
        href: "/",
        children:
          src &&
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_image8.default, {
            loading: "lazy",
            src: isSidebarOpen ? mobileLogoUrl : src || "",
            alt: "Company Logo",
            className: "mb-auto box-border shrink-0 overflow-hidden",
            height,
            width,
          }),
      },
    ),
  });
};
var logo_default = Logo;

// src/components/Header/NavItems.tsx
var import_lucide_react9 = require("lucide-react");
var import_image9 = __toESM(require("next/image"), 1);
var import_link8 = __toESM(require("next/link"), 1);
var import_react8 = require("react");

// src/components/ui/dropdown-menu.tsx
var DropdownMenuPrimitive = __toESM(
  require("@radix-ui/react-dropdown-menu"),
  1,
);
var import_lucide_react8 = require("lucide-react");
var React7 = __toESM(require("react"), 1);
var import_jsx_runtime22 = require("react/jsx-runtime");
var DropdownMenu = DropdownMenuPrimitive.Root;
var DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
var DropdownMenuSubTrigger = React7.forwardRef(
  ({ className, inset, children, ...props }, ref) =>
    /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
      DropdownMenuPrimitive.SubTrigger,
      {
        ref,
        className: cn(
          "flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
          inset && "pl-8",
          className,
        ),
        ...props,
        children: [
          children,
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
            import_lucide_react8.ChevronRight,
            { className: "ml-auto" },
          ),
        ],
      },
    ),
);
DropdownMenuSubTrigger.displayName =
  DropdownMenuPrimitive.SubTrigger.displayName;
var DropdownMenuSubContent = React7.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    DropdownMenuPrimitive.SubContent,
    {
      ref,
      className: cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className,
      ),
      ...props,
    },
  ),
);
DropdownMenuSubContent.displayName =
  DropdownMenuPrimitive.SubContent.displayName;
var DropdownMenuContent = React7.forwardRef(
  ({ className, sideOffset = 4, ...props }, ref) =>
    /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
      DropdownMenuPrimitive.Portal,
      {
        children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
          DropdownMenuPrimitive.Content,
          {
            ref,
            sideOffset,
            className: cn(
              "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
              className,
            ),
            ...props,
          },
        ),
      },
    ),
);
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;
var DropdownMenuItem = React7.forwardRef(
  ({ className, inset, ...props }, ref) =>
    /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(DropdownMenuPrimitive.Item, {
      ref,
      className: cn(
        "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        inset && "pl-8",
        className,
      ),
      ...props,
    }),
);
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;
var DropdownMenuCheckboxItem = React7.forwardRef(
  ({ className, children, checked, ...props }, ref) =>
    /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
      DropdownMenuPrimitive.CheckboxItem,
      {
        ref,
        className: cn(
          "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
          className,
        ),
        checked,
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", {
            className:
              "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
            children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
              DropdownMenuPrimitive.ItemIndicator,
              {
                children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
                  import_lucide_react8.Check,
                  { className: "h-4 w-4" },
                ),
              },
            ),
          }),
          children,
        ],
      },
    ),
);
DropdownMenuCheckboxItem.displayName =
  DropdownMenuPrimitive.CheckboxItem.displayName;
var DropdownMenuRadioItem = React7.forwardRef(
  ({ className, children, ...props }, ref) =>
    /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
      DropdownMenuPrimitive.RadioItem,
      {
        ref,
        className: cn(
          "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
          className,
        ),
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", {
            className:
              "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
            children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
              DropdownMenuPrimitive.ItemIndicator,
              {
                children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
                  import_lucide_react8.Circle,
                  { className: "h-2 w-2 fill-current" },
                ),
              },
            ),
          }),
          children,
        ],
      },
    ),
);
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;
var DropdownMenuLabel = React7.forwardRef(
  ({ className, inset, ...props }, ref) =>
    /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(DropdownMenuPrimitive.Label, {
      ref,
      className: cn(
        "px-2 py-1.5 text-sm font-semibold",
        inset && "pl-8",
        className,
      ),
      ...props,
    }),
);
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;
var DropdownMenuSeparator = React7.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    DropdownMenuPrimitive.Separator,
    {
      ref,
      className: cn("-mx-1 my-1 h-px bg-muted", className),
      ...props,
    },
  ),
);
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", {
    className: cn("ml-auto text-xs tracking-widest opacity-60", className),
    ...props,
  });
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
var DropdownMenuComponent = ({ title, children, width }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(DropdownMenu, {
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(DropdownMenuTrigger, {
        asChild: true,
        children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", {
          className: "flex cursor-pointer",
          children: title,
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(DropdownMenuContent, {
        className: `${width}`,
        children,
      }),
    ],
  });
};

// src/components/Header/NavItems.tsx
var import_jsx_runtime23 = require("react/jsx-runtime");
var NavItem = ({ isSidebarOpen, myAccountMenu, loginRoute = "/login" }) => {
  const [isNotLoggedIn, setIsNotLoggedIn] = (0, import_react8.useState)(true);
  const { user, logout } = useAuth();
  (0, import_react8.useEffect)(() => {
    setIsNotLoggedIn(isEmpty(user));
  }, [user]);
  const handleLogout = (0, import_react8.useCallback)(() => {
    logout();
  }, [logout]);
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", {
    className: "flex max-md:ml-0 max-md:w-full sm:items-center",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", {
        className: "hidden p-3 lg:flex",
        children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
          import_image9.default,
          {
            loading: "lazy",
            src: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F0b4c8c56cea948b58bef07017f16f44f",
            alt: "country flag",
            className:
              "box-border aspect-square size-6 min-h-5 min-w-5 shrink-0 overflow-hidden object-cover",
            height: 24,
            width: 24,
          },
        ),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", {
        className: "relative box-border h-auto shrink-0",
        children: isNotLoggedIn
          ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
              import_link8.default,
              {
                href: loginRoute,
                className: `flex cursor-pointer flex-col items-center p-2 lg:flex-row ${isSidebarOpen ? "text-white lg:text-grey-900" : ""}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                    import_lucide_react9.User,
                    { className: `${isSidebarOpen ? "mr-0" : "mr-2"}` },
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", {
                    className: `${isSidebarOpen ? "text-xs font-medium sm:text-base" : "hidden"}`,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", {
                        className: "hidden lg:block",
                        children: "Log in",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", {
                        className: "block lg:hidden",
                        children: "Sign up",
                      }),
                    ],
                  }),
                ],
              },
            )
          : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
              DropdownMenuComponent,
              {
                title: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", {
                  className: cn(
                    "flex cursor-pointer flex-col items-center gap-1.5 sm:h-12 sm:rounded-full sm:px-4 sm:py-2 sm:hover:bg-grey-100 lg:flex-row",
                    isSidebarOpen ? "gap-2 text-white lg:text-grey-900" : "",
                  ),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                      import_lucide_react9.User,
                      {},
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", {
                      className: isSidebarOpen
                        ? "text-xs font-medium sm:text-base"
                        : "hidden",
                      children: "My account",
                    }),
                  ],
                }),
                width: "w-56",
                children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", {
                  className: "rounded-lg",
                  children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
                    "ul",
                    {
                      className: "space-y-2 border-0 pl-0",
                      children: [
                        myAccountMenu?.map(
                          ({
                            icon,
                            label,
                            url,
                            showBadge,
                            showDivider,
                            badgeNumber,
                          }) =>
                            /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
                              import_jsx_runtime23.Fragment,
                              {
                                children: [
                                  /* @__PURE__ */ (0,
                                  import_jsx_runtime23.jsxs)(
                                    "li",
                                    {
                                      className:
                                        "flex cursor-pointer items-center justify-between rounded-lg p-3 hover:bg-grey-100",
                                      children: [
                                        /* @__PURE__ */ (0,
                                        import_jsx_runtime23.jsx)("div", {
                                          className: "flex items-center gap-3",
                                          children: /* @__PURE__ */ (0,
                                          import_jsx_runtime23.jsxs)(
                                            import_link8.default,
                                            {
                                              href: url ?? "",
                                              className: "flex space-x-2",
                                              children: [
                                                /* @__PURE__ */ (0,
                                                import_jsx_runtime23.jsx)(
                                                  import_image9.default,
                                                  {
                                                    src: icon,
                                                    alt: label,
                                                    width: 24,
                                                    height: 24,
                                                  },
                                                ),
                                                /* @__PURE__ */ (0,
                                                import_jsx_runtime23.jsx)(
                                                  "span",
                                                  {
                                                    className: "text-grey-700",
                                                    children: label,
                                                  },
                                                ),
                                              ],
                                            },
                                          ),
                                        }),
                                        showBadge &&
                                          /* @__PURE__ */ (0,
                                          import_jsx_runtime23.jsx)("span", {
                                            className:
                                              "ml-auto flex h-6 items-center rounded-full bg-error-600 px-2 text-xs font-medium text-white",
                                            children: badgeNumber,
                                          }),
                                      ],
                                    },
                                    label,
                                  ),
                                  showDivider &&
                                    /* @__PURE__ */ (0,
                                    import_jsx_runtime23.jsx)("hr", {
                                      className: "h-px bg-grey-200",
                                    }),
                                ],
                              },
                            ),
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("li", {
                          className:
                            "flex cursor-pointer items-center justify-between rounded-lg p-3 hover:bg-grey-100",
                          onClick: handleLogout,
                          children: /* @__PURE__ */ (0,
                          import_jsx_runtime23.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                                import_lucide_react9.LogOut,
                                { className: "text-grey-600" },
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                                "span",
                                {
                                  className: "text-grey-700",
                                  children: "Log out",
                                },
                              ),
                            ],
                          }),
                        }),
                      ],
                    },
                  ),
                }),
              },
            ),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", {
        className: "relative box-border h-auto shrink-0",
        children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
          DropdownMenuComponent,
          {
            title: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", {
              className: `flex cursor-pointer flex-col items-center p-2 lg:flex-row ${isSidebarOpen ? "text-white lg:text-grey-900" : ""}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                  import_lucide_react9.ShoppingCart,
                  { className: "mr-2" },
                ),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", {
                  className: `${isSidebarOpen ? "text-xs font-medium sm:text-base" : "hidden"}`,
                  children: "Basket",
                }),
              ],
            }),
            width: "w-auto",
            children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", {
              className: "w-80 rounded-lg p-4",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("h2", {
                  className: "mb-4 text-lg font-semibold",
                  children: "Items (2)",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", {
                  className: "space-y-4",
                  children: [1, 2].map((_, index) =>
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
                      "div",
                      {
                        className:
                          "flex items-center space-x-4 rounded-lg border p-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", {
                            className:
                              "flex size-16 items-center justify-center rounded-lg",
                            children: /* @__PURE__ */ (0,
                            import_jsx_runtime23.jsx)(import_image9.default, {
                              src: "/path-to-your-image.png",
                              alt: "Mounjaro Injection",
                              className: "size-full object-contain",
                              width: 80,
                              height: 80,
                            }),
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
                            "div",
                            {
                              className: "flex-1",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                                  "h3",
                                  {
                                    className: "text-sm font-medium",
                                    children: "Mounjaro 0.5mg Injection",
                                  },
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                                  "p",
                                  {
                                    className: "text-xs text-grey-500",
                                    children: "1 month (4 doses)",
                                  },
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                                  "p",
                                  {
                                    className: "text-sm font-semibold",
                                    children: "\xA3195/mo",
                                  },
                                ),
                              ],
                            },
                          ),
                        ],
                      },
                      index,
                    ),
                  ),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", {
                  className: "mt-6",
                  children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                    Button,
                    {
                      className:
                        "w-full rounded-full bg-blue-600 py-3 text-white hover:bg-blue-700",
                      children: "View basket",
                    },
                  ),
                }),
              ],
            }),
          },
        ),
      }),
    ],
  });
};
var NavItems_default = NavItem;

// src/components/Header/SearchBar.tsx
var import_lodash = require("lodash");
var import_lucide_react10 = require("lucide-react");
var import_image10 = __toESM(require("next/image"), 1);
var import_link9 = __toESM(require("next/link"), 1);
var import_navigation4 = require("next/navigation");
var import_react10 = require("react");

// src/components/ui/input.tsx
var React9 = __toESM(require("react"), 1);
var import_jsx_runtime24 = require("react/jsx-runtime");
var Input = React9.forwardRef(({ className, type, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("input", {
    type,
    className: cn(
      "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
      className,
    ),
    ref,
    ...props,
  });
});
Input.displayName = "Input";

// src/lib/types.ts
var StockBadgeValue = {
  available: "Available",
  back_soon: "Back soon",
  running_low: "Running low",
};

// src/components/Header/StockBadge/index.tsx
var import_react9 = require("react");
var import_jsx_runtime25 = require("react/jsx-runtime");
var StockBadge = ({ status, className, from }) => {
  const statusColor = (0, import_react9.useMemo)(() => {
    switch (status) {
      case "Available":
        return "text-success-600";
      case "Back soon":
        return "text-grey-400";
      case "Running low":
        return "text-error-600";
      default:
        return "text-success-600";
    }
  }, [status]);
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", {
    className: cn(
      "min-h-7 text-ellipsis whitespace-nowrap rounded-md bg-white px-2 py-1 text-xs leading-relaxed shadow",
      statusColor,
      className,
    ),
    children:
      from == "search"
        ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
            import_jsx_runtime25.Fragment,
            {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", {
                  className: "mr-1.5",
                  children: "\u2022",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", {
                  className: "text-sm leading-sm",
                  children: status || "Available",
                }),
              ],
            },
          )
        : status || "Available",
  });
};
var StockBadge_default = StockBadge;

// saleor/api.ts
var import_client3 = require("@apollo/client");
var Apollo = __toESM(require("@apollo/client"), 1);
var defaultOptions = {};
var AutoSuggestDocument = import_client3.gql`
  query autoSuggest($search: String!) {
    autoSuggest(search: $search) {
      text
    }
  }
`;
function useAutoSuggestQuery(baseOptions) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery(AutoSuggestDocument, options);
}
var CategoriesDocument = import_client3.gql`
  query categories($first: Int!) {
    categories(first: $first) {
      edges {
        node {
          name
          slug
        }
      }
    }
  }
`;
function useCategoriesQuery(baseOptions) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery(CategoriesDocument, options);
}
var ProductSearchDocument = import_client3.gql`
  query ProductSearch($search: String!, $first: Int!) {
    productSearch(first: $first, search: $search) {
      edges {
        node {
          id
          image
          pricePerDose
          productName
          stockStatus
          conditionName
          categoryName
        }
      }
    }
  }
`;
function useProductSearchQuery(baseOptions) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery(ProductSearchDocument, options);
}

// src/components/Header/SearchBar.tsx
var import_jsx_runtime26 = require("react/jsx-runtime");
var SearchBar = ({ topSearchTitle, topSearches, setIsFocused, isFocused }) => {
  const [searchValue, setSearchValue] = (0, import_react10.useState)("");
  const [debouncedSearchValue, setDebouncedSearchValue] = (0,
  import_react10.useState)("");
  const router = (0, import_navigation4.useRouter)();
  const debouncedFunction = (0, import_lodash.debounce)((value, callback) => {
    callback(value);
  }, 300);
  const handleSearchDebounced = (0, import_react10.useCallback)(
    (value) => {
      if (value.length > 2 || !value?.length) {
        debouncedFunction(value, setDebouncedSearchValue);
      }
    },
    [debouncedFunction],
  );
  const handleInputChange = (event) => {
    const value = event.target.value;
    setSearchValue(value);
    handleSearchDebounced(value);
  };
  const { data: autoSuggestData, loading: autoSuggestLoading } =
    useAutoSuggestQuery({
      variables: { search: debouncedSearchValue },
      skip: !debouncedSearchValue,
      // Skip query if no debounced search value
    });
  const { data: productSearchData, loading: productSearchDataLoading } =
    useProductSearchQuery({
      variables: { first: 10, search: debouncedSearchValue },
      skip: !debouncedSearchValue,
      // Skip query if no debounced search value
    });
  const highlightText = (text, searchValue2) => {
    if (!searchValue2) return text;
    const regex = new RegExp(`(${searchValue2})`, "i");
    const parts = text.split(regex);
    return parts.map((part) =>
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
        "span",
        {
          className: cn(
            part.toLowerCase() !== searchValue2.toLowerCase()
              ? "font-bold"
              : "",
          ),
          children: part,
        },
        part,
      ),
    );
  };
  const focusOut = (0, import_react10.useCallback)(
    (e) => {
      if (!e.relatedTarget?.closest("#suggestions-list")) {
        setTimeout(() => setIsFocused(false), 150);
      }
    },
    [setIsFocused],
  );
  const handleFocusSet = (0, import_react10.useCallback)(
    (value) => () => {
      setIsFocused(value);
    },
    [setIsFocused],
  );
  const handleKeyDown = (0, import_react10.useCallback)(
    (e) => {
      if (e.key === "Enter" && !isEmpty(searchValue)) {
        router.push(
          `/browse/q-${encodeURIComponent(
            searchValue?.toLocaleLowerCase()?.replaceAll(" ", "-"),
          )}`,
        );
      }
    },
    [searchValue, router],
  );
  const isNoResults =
    isEmpty(autoSuggestData?.autoSuggest) &&
    !productSearchDataLoading &&
    !autoSuggestLoading &&
    isEmpty(productSearchData?.productSearch?.edges) &&
    !isEmpty(debouncedSearchValue);
  return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", {
    className: "relative z-30 flex h-12 flex-col max-md:ml-0 max-md:w-full",
    children: [
      isFocused &&
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", {
          className: "fixed inset-0 z-40 bg-black/50",
          onClick: handleFocusSet(false),
        }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", {
        className: `relative ${isFocused ? "px-5" : ""} z-50`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", {
            className: `absolute ${isFocused ? "left-8 hidden lg:block" : "left-3"} top-1/2 z-50 -translate-y-1/2 text-grey-500`,
            children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
              import_lucide_react10.Search,
              { size: 24 },
            ),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", {
            className: cn(
              "absolute",
              isFocused ? "left-8 block lg:hidden" : "left-3 hidden",
              "top-1/2 z-50 -translate-y-1/2 text-grey-500",
            ),
            children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
              import_lucide_react10.ArrowLeft,
              { size: 24, onClick: handleFocusSet(false) },
            ),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Input, {
            placeholder: "Search",
            type: "search",
            value: searchValue,
            onChange: handleInputChange,
            className:
              "h-12 rounded-full bg-grey-100 pl-12 placeholder:text-base placeholder:text-grey-500",
            onFocus: handleFocusSet(true),
            onBlur: focusOut,
            onKeyDown: handleKeyDown,
          }),
        ],
      }),
      isFocused &&
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", {
          id: "suggestions-list",
          className:
            "absolute z-40 -mt-3 w-full rounded-xl border bg-white pt-14 shadow-md",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", {
              className: "mt-4 block h-1 bg-blue-600 lg:hidden",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", {
              children:
                isEmpty(autoSuggestData?.autoSuggest) &&
                isEmpty(productSearchData?.productSearch?.edges) &&
                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("h3", {
                      className:
                        "py-4 pl-6 text-sm font-semibold text-grey-900",
                      children: isNoResults
                        ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                            import_jsx_runtime26.Fragment,
                            {
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                                  "p",
                                  {
                                    className: "mb-4 mt-2 text-sm font-normal",
                                    children: [
                                      'No results for "',
                                      debouncedSearchValue,
                                      '"',
                                    ],
                                  },
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                                  "p",
                                  {
                                    children:
                                      "You might be interested in these popular searches",
                                  },
                                ),
                              ],
                            },
                          )
                        : topSearchTitle,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", {
                      className: "flex flex-wrap gap-2 px-5 pb-3",
                      children: topSearches?.map((data) =>
                        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                          import_link9.default,
                          {
                            className:
                              "cursor-pointer rounded-full border border-grey-300 px-3 py-1.5 text-sm font-medium leading-sm text-grey-600 transition",
                            href: data.url,
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                                import_lucide_react10.Search,
                                { className: "mr-1 inline-block size-4" },
                              ),
                              data.label,
                            ],
                          },
                          data.label + data.url,
                        ),
                      ),
                    }),
                  ],
                }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", {
              children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", {
                className:
                  "mx-0 my-6 flex h-[calc(100vh-225px)] flex-col lg:mx-10 lg:h-full",
                children: [
                  !isEmpty(autoSuggestData?.autoSuggest) &&
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                      import_jsx_runtime26.Fragment,
                      {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", {
                            className:
                              "flex h-10 items-center pl-4 text-sm text-grey-500 lg:pl-6",
                            children: "Suggested searches",
                          }),
                          autoSuggestData?.autoSuggest?.map((data, index) =>
                            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                              import_link9.default,
                              {
                                href: getAUProductUrl("", data?.text || ""),
                                className:
                                  "h-10 w-max cursor-pointer px-6 py-2 text-base text-grey-900",
                                children: highlightText(
                                  data?.text || "No suggestion text available",
                                  debouncedSearchValue,
                                ),
                              },
                              `${data?.text}_${index}`,
                            ),
                          ),
                        ],
                      },
                    ),
                  !isEmpty(productSearchData?.productSearch?.edges) &&
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                      import_jsx_runtime26.Fragment,
                      {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", {
                            className:
                              "flex h-10 items-center pl-4 text-sm text-grey-500 lg:pl-6",
                            children: "Suggested products",
                          }),
                          productSearchData?.productSearch?.edges.map(
                            (data) => {
                              return /* @__PURE__ */ (0,
                              import_jsx_runtime26.jsxs)(
                                import_link9.default,
                                {
                                  href: getAUProductUrl(
                                    data.node.productName || "",
                                    data.node.conditionName || "",
                                  ),
                                  className:
                                    "flex h-14 cursor-pointer items-center gap-3 px-4 text-sm lg:px-6",
                                  children: [
                                    /* @__PURE__ */ (0,
                                    import_jsx_runtime26.jsx)("div", {
                                      className:
                                        "size-10 rounded-md bg-grey-50 p-1",
                                      children: /* @__PURE__ */ (0,
                                      import_jsx_runtime26.jsx)(
                                        import_image10.default,
                                        {
                                          src:
                                            data?.node?.image &&
                                            data.node.image !== null
                                              ? data.node.image
                                              : "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2Fb5238974f3ce4d25bb6c1d277bff1a7d",
                                          alt: data?.node?.productName || "",
                                          width: 40,
                                          height: 40,
                                          objectFit: "cover",
                                          className: "relative size-8",
                                        },
                                      ),
                                    }),
                                    /* @__PURE__ */ (0,
                                    import_jsx_runtime26.jsxs)("div", {
                                      className: "flex flex-col",
                                      children: [
                                        /* @__PURE__ */ (0,
                                        import_jsx_runtime26.jsx)("p", {
                                          className: "text-base text-grey-900",
                                          children:
                                            data?.node?.productName || "",
                                        }),
                                        /* @__PURE__ */ (0,
                                        import_jsx_runtime26.jsx)("p", {
                                          children: /* @__PURE__ */ (0,
                                          import_jsx_runtime26.jsx)(
                                            StockBadge_default,
                                            {
                                              status:
                                                StockBadgeValue[
                                                  data?.node?.stockStatus
                                                ],
                                              className:
                                                "flex h-5 min-h-1 items-center bg-transparent pl-0 shadow-none",
                                              from: "search",
                                            },
                                          ),
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                `${data?.node?.productName}_${data?.node?.conditionName}`,
                              );
                            },
                          ),
                        ],
                      },
                    ),
                ],
              }),
            }),
          ],
        }),
    ],
  });
};
var SearchBar_default = SearchBar;

// src/components/Header/HeaderMain.tsx
var import_jsx_runtime27 = require("react/jsx-runtime");
var HeaderMain = ({
  topImageUrl,
  topLabel,
  logoUrl,
  topSearchTitle,
  topSearch,
  topBar = true,
  mobileLogoUrl,
  textForAdviceSupportSection,
  textForAdviceSupportUrl,
  myAccountMenu,
  loginRoute,
}) => {
  const [isSidebarOpen, setSidebarOpen] = (0, import_react11.useState)(false);
  const [selectedCategory, setSelectedCategory] = (0, import_react11.useState)(
    "",
  );
  const [isFocused, setIsFocused] = (0, import_react11.useState)(false);
  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };
  const { data } = useCategoriesQuery({
    variables: { first: 6 },
  });
  const categoriesData = (0, import_react11.useMemo)(() => {
    if (data?.categories?.edges) {
      return data.categories.edges.map((edge) => ({
        name: edge.node.name,
        slug: edge.node.slug,
      }));
    }
    return [];
  }, [data]);
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("header", {
    className: "relative box-border flex h-auto shrink-0 flex-col bg-white",
    "aria-label": "Page header",
    children: [
      topBar &&
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
          className:
            "flex items-center justify-center bg-blue-600 py-1 text-white lg:py-2",
          children: [
            topImageUrl &&
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
                import_image11.default,
                {
                  loading: "lazy",
                  src: topImageUrl || "",
                  alt: "Company Logo",
                  className:
                    "!relative mr-2 box-border !size-3 shrink-0 overflow-hidden",
                  fill: true,
                },
              ),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", {
              className: "text-sm",
              children: topLabel,
            }),
          ],
        }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
        className: cn(
          "container relative block items-center justify-between py-0 lg:flex lg:py-3 lg:pt-5",
          isFocused ? "px-0" : "",
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
            className:
              "flex items-center justify-between pt-4 md:pt-0 lg:block",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Button, {
                    className: "flex items-center p-2 text-gray-800 lg:hidden",
                    onClick: toggleSidebar,
                    "aria-label": "Toggle menu 1",
                    variant: "textGrey",
                    children: isSidebarOpen
                      ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
                          import_lucide_react11.X,
                          { size: 24 },
                        )
                      : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
                          import_lucide_react11.Menu,
                          { size: 24, className: "!size-6" },
                        ),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(logo_default, {
                    src: logoUrl,
                    height: 32,
                    width: 130,
                    mobileLogoUrl,
                    isSidebarOpen,
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
                children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
                  className: "lg:hidden",
                  children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
                    NavItems_default,
                    {
                      isSidebarOpen,
                      myAccountMenu,
                      loginRoute,
                    },
                  ),
                }),
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
            className: cn(
              "mx-0 grow py-4 md:py-5 lg:mx-5 lg:block lg:py-0",
              isFocused
                ? "absolute -top-8 h-full w-full lg:relative lg:top-0 lg:w-auto"
                : "",
            ),
            children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
              SearchBar_default,
              {
                setIsFocused,
                isFocused,
                topSearchTitle,
                topSearches: topSearch,
              },
            ),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
            className: "hidden lg:flex",
            children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
              NavItems_default,
              {
                isSidebarOpen: true,
                myAccountMenu,
                loginRoute,
              },
            ),
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
        className: "block h-1 bg-blue-600 lg:hidden",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
        className: `absolute left-0 top-0 z-40 w-full bg-white shadow-lg lg:h-full ${isSidebarOpen ? "translate-x-0 rounded-b-xl" : "-translate-x-full"} transition-transform duration-300 lg:hidden`,
        children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
          className: "flex h-full flex-col",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
              className: "bg-blue-600 px-4 py-3",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
                  className: "flex items-center justify-between",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
                      className: "flex items-center",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
                          className: "mr-4",
                          children: /* @__PURE__ */ (0,
                          import_jsx_runtime27.jsx)(logo_default, {
                            src: logoUrl,
                            height: 40,
                            width: 40,
                            mobileLogoUrl,
                            isSidebarOpen,
                          }),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(Button, {
                          className:
                            "flex flex-col items-center gap-0 p-0 text-gray-800 lg:hidden",
                          onClick: toggleSidebar,
                          "aria-label": "Toggle menu",
                          variant: "textGrey",
                          size: "xl",
                          children: [
                            isSidebarOpen
                              ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
                                  import_lucide_react11.X,
                                  { size: 24, className: "!size-6 text-white" },
                                )
                              : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
                                  import_lucide_react11.Menu,
                                  { size: 24 },
                                ),
                            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", {
                              className: "text-sm text-white",
                              children: "Close",
                            }),
                          ],
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
                      children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
                        "nav",
                        {
                          className: "",
                          children: /* @__PURE__ */ (0,
                          import_jsx_runtime27.jsx)(NavItems_default, {
                            isSidebarOpen,
                            myAccountMenu,
                            loginRoute,
                          }),
                        },
                      ),
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
                  className: "grow pt-3 lg:flex",
                  children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
                    SearchBar_default,
                    {
                      setIsFocused,
                      isFocused,
                      topSearchTitle,
                      topSearches: topSearch,
                    },
                  ),
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
              className: "block lg:hidden",
              children:
                isSidebarOpen &&
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
                  BottomHeader_default,
                  {
                    selectedCategory,
                    setSelectedCategory,
                    isSidebarOpen,
                    categories: categoriesData,
                    textForAdviceSupportSection,
                    textForAdviceSupportUrl,
                  },
                ),
            }),
          ],
        }),
      }),
      isSidebarOpen &&
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
          className: "fixed inset-0 z-30 bg-black/50 lg:hidden",
          onClick: toggleSidebar,
          "aria-hidden": "true",
        }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
        className: "hidden lg:block",
        children:
          !isSidebarOpen &&
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(BottomHeader_default, {
            selectedCategory,
            setSelectedCategory,
            isSidebarOpen,
            categories: categoriesData,
            textForAdviceSupportSection,
            textForAdviceSupportUrl,
          }),
      }),
    ],
  });
};
var HeaderMain_default = HeaderMain;

// src/components/Header/Header.tsx
var import_jsx_runtime28 = require("react/jsx-runtime");
var Header2 = ({
  topImageUrl,
  topLabel,
  logoUrl,
  topSearchTitle,
  topSearch,
  topBar = true,
  mobileLogoUrl,
  textForAdviceSupportSection,
  textForAdviceSupportUrl,
  myAccountMenu,
  loginRoute,
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
    ApolloProvider_default,
    {
      children: [
        process.env.NEXT_PUBLIC_NODE_ENV === "stage" &&
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
            MarkerComponent_default,
            {},
          ),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("main", {
          children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
            AuthProvider,
            {
              children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                RedirectRoute_default,
                {
                  children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                    ClientRootLayout,
                    {
                      children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                        HeaderMain_default,
                        {
                          topImageUrl,
                          topLabel,
                          logoUrl,
                          topSearchTitle,
                          topSearch,
                          topBar,
                          mobileLogoUrl,
                          textForAdviceSupportSection,
                          textForAdviceSupportUrl,
                          myAccountMenu,
                          loginRoute,
                        },
                      ),
                    },
                  ),
                },
              ),
            },
          ),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Toaster, {}),
      ],
    },
  );
};
var Header_default = Header2;
// Annotate the CommonJS export names for ESM import in node:
0 &&
  (module.exports = {
    Footer,
    Header,
  });
//# sourceMappingURL=index.cjs.map
