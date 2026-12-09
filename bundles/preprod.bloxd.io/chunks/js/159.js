export const id = 159;
export const ids = [159];
export const modules = {
  37180: (tt, pt, ht) => {
    ht.d(pt, {
      startHarnessShaderPack: () => mt
    });
    var Lt = ht(8950),
      Rt = ht(5210),
      At = ht(9011),
      bt = ht(8993),
      Ut = ht(5203),
      Gt = ht(5186),
      et = ht(5227),
      kt = ht(9016);
    async function mt(tt, pt) {
      const {
        stored: ht,
        info: mt
      } = await async function(tt, pt) {
        const ht = await async function(tt) {
          const pt = await fetch(tt);
          if (!pt.ok) throw new Error(`Couldn't fetch the shader pack at ${tt}: HTTP ${pt.status}`);
          const ht = await pt.json();
          if (!(0, Lt.h)(ht)) throw new Error(`The shader pack at ${tt} isn't a shader pack listing source`);
          return ht
        }(tt);
        if (!(0, Ut.h)(ht.apiVersion)) throw new Error(`The pack is for shader pack API version ${ht.apiVersion}; this build runs version ${Ut.b}`);
        const Gt = {
            manifest: {
              apiVersion: ht.apiVersion,
              name: ht.name,
              author: ht.author,
              description: null,
              keepCircleShadows: !0 === ht.keepCircleShadows
            },
            files: ht.files,
            validation: null
          },
          mt = {
            url: tt,
            name: ht.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          Tt = (0, Rt.B)(ht.files);
        if ("string" === typeof Tt) return mt.errors = [{
          file: null,
          line: 0,
          message: Tt
        }], {
          stored: Gt,
          info: mt
        };
        const Ot = await (0, bt.loadPageShaderPackCompiler)();
        if (!Ot) throw new Error("The shader pack compiler couldn't load");
        const rt = await (0, kt.h)(Ot, Tt, !1);
        if (!rt) throw new Error("No WebGPU device could validate the shader pack");
        if (mt.errors = [...rt.errors], rt.ok) {
          const tt = Ot.cV(Tt, (0, et.shaderPackTextures)());
          mt.features = (0, Rt.x)(tt), mt.runsInMode = (0, At.o)(tt.variants, pt), mt.programsInMode = At.e.filter((ht => (0, At.o)(tt.variants.filter((tt => tt.key.program === ht)), pt)))
        }
        return {
          stored: {
            ...Gt,
            validation: rt
          },
          info: mt
        }
      }(tt, pt), [Tt] = mt.errors;
      if (Tt) {
        const tt = null === Tt.file ? "" : `${Tt.file}:${Tt.line}: `,
          pt = mt.errors.length > 1 ? ` (${mt.errors.length-1} more)` : "";
        return {
          info: mt,
          problem: `The shader pack doesn't compile: ${tt}${Tt.message}${pt}`
        }
      }
      return mt.runsInMode ? ((0, Gt.setHarnessUrlShaderPack)(ht, pt), {
        info: mt,
        problem: null
      }) : {
        info: mt,
        problem: `The shader pack runs nothing in ${pt} mode`
      }
    }
  },
  8950: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => bt,
      F: () => Lt,
      I: () => Tt,
      L: () => kt,
      P: () => Qt,
      Q: () => mt,
      R: () => et,
      b: () => ft,
      c: () => it,
      g: () => Kt,
      h: () => Ot,
      k: () => It,
      o: () => rt,
      q: () => Bt,
      s: () => Gt,
      t: () => Rt,
      u: () => Yt,
      v: () => At,
      z: () => Ut
    });
    const Lt = ["forest", "desert", "water", "night", "cave"];
    const Rt = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      At = ["popular", "updated", "newest"],
      bt = 3,
      Ut = 32,
      Gt = 300;

    function et(tt, pt) {
      return tt.slice(0, pt).replace(/[\uD800-\uDBFF]$/, "")
    }
    const kt = 64,
      mt = 512,
      Tt = 18e5;

    function Ot(tt) {
      const pt = tt,
        ht = null === pt || void 0 === pt ? void 0 : pt.files;
      return "number" === typeof(null === pt || void 0 === pt ? void 0 : pt.apiVersion) && "string" === typeof pt.name && (null === pt.author || "string" === typeof pt.author) && (void 0 === pt.keepCircleShadows || "boolean" === typeof pt.keepCircleShadows) && "object" === typeof ht && null !== ht && Object.values(ht).every((tt => "string" === typeof tt))
    }

    function rt(tt, pt) {
      return {
        apiVersion: pt.apiVersion,
        name: tt.name,
        author: tt.ownerName,
        description: tt.description || null,
        keepCircleShadows: !0 === pt.keepCircleShadows
      }
    }
    const ft = "Bloxdhub",
      Kt = "https://bloxdhub.com/shaders";

    function it(tt) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(tt)}`
    }
    const qt = "Screenshot generation failed.",
      ot = "Its screenshots couldn't be generated:";

    function It(tt) {
      var pt;
      return tt === qt || null !== (pt = null === tt || void 0 === tt ? void 0 : tt.startsWith(ot)) && void 0 !== pt && pt
    }

    function Qt(tt, pt) {
      return `shaderPacks/${tt}/${pt}.json`
    }

    function Yt(tt, pt, ht, Lt) {
      return null === pt.renderId ? Bt(tt, pt.baselineVersion, ht, Lt) : `${tt}/${function(tt,pt,ht,Lt){return`shaderPacks/${tt}/${pt}/${ht}-${Lt}.webp`}(pt.packId,pt.renderId,ht,Lt)}`
    }

    function Bt(tt, pt, ht, Lt) {
      return `${tt}/${function(tt,pt,ht){return`shaderPacks/baseline/${tt}/${pt}-${ht}.webp`}(pt,ht,Lt)}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);