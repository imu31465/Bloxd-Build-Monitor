export const id = 166;
export const ids = [166];
export const modules = {
  37144: (rr, Wr, or) => {
    or.d(Wr, {
      startHarnessShaderPack: () => nr
    });
    var mr = or(8783),
      xr = or(5211),
      Vr = or(8851),
      Zr = or(8823),
      dr = or(5205),
      Rr = or(5189),
      gr = or(5236),
      Xr = or(8858);
    async function nr(rr, Wr) {
      const {
        stored: or,
        info: nr
      } = await async function(rr, Wr) {
        const or = await async function(rr) {
          const Wr = await fetch(rr);
          if (!Wr.ok) throw new Error(`Couldn't fetch the shader pack at ${rr}: HTTP ${Wr.status}`);
          const or = await Wr.json();
          if (!(0, mr.j)(or)) throw new Error(`The shader pack at ${rr} isn't a shader pack listing source`);
          return or
        }(rr);
        if (!(0, dr.j)(or.apiVersion)) throw new Error(`The pack is for shader pack API version ${or.apiVersion}; this build runs version ${dr.c}`);
        const Rr = {
            manifest: {
              apiVersion: or.apiVersion,
              name: or.name,
              author: or.author,
              description: null,
              keepCircleShadows: !0 === or.keepCircleShadows
            },
            files: or.files,
            validation: null
          },
          nr = {
            url: rr,
            name: or.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          Sr = (0, xr.p)(or.files);
        if ("string" === typeof Sr) return nr.errors = [{
          file: null,
          line: 0,
          message: Sr
        }], {
          stored: Rr,
          info: nr
        };
        const Er = await (0, Zr.loadPageShaderPackCompiler)();
        if (!Er) throw new Error("The shader pack compiler couldn't load");
        const Br = await (0, Xr.g)(Er, Sr, !1);
        if (!Br) throw new Error("No WebGPU device could validate the shader pack");
        if (nr.errors = [...Br.errors], Br.ok) {
          const rr = Er.PJ(Sr, (0, gr.shaderPackTextures)());
          nr.features = (0, xr.o)(rr), nr.runsInMode = (0, Vr.r)(rr.variants, Wr), nr.programsInMode = Vr.c.filter((or => (0, Vr.r)(rr.variants.filter((rr => rr.key.program === or)), Wr)))
        }
        return {
          stored: {
            ...Rr,
            validation: Br
          },
          info: nr
        }
      }(rr, Wr), [Sr] = nr.errors;
      if (Sr) {
        const rr = null === Sr.file ? "" : `${Sr.file}:${Sr.line}: `,
          Wr = nr.errors.length > 1 ? ` (${nr.errors.length-1} more)` : "";
        return {
          info: nr,
          problem: `The shader pack doesn't compile: ${rr}${Sr.message}${Wr}`
        }
      }
      return nr.runsInMode ? ((0, Rr.setHarnessUrlShaderPack)(or, Wr), {
        info: nr,
        problem: null
      }) : {
        info: nr,
        problem: `The shader pack runs nothing in ${Wr} mode`
      }
    }
  },
  8783: (rr, Wr, or) => {
    or.d(Wr, {
      C: () => Vr,
      E: () => dr,
      G: () => Zr,
      H: () => mr,
      K: () => Sr,
      M: () => Xr,
      N: () => Lr,
      Q: () => nr,
      T: () => gr,
      c: () => Nr,
      g: () => zr,
      h: () => Ur,
      j: () => Er,
      l: () => Kr,
      p: () => Br,
      q: () => Qr,
      u: () => Rr,
      v: () => xr,
      z: () => lr
    });
    const mr = ["forest", "desert", "water", "night", "cave"];
    const xr = {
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
      Vr = ["popular", "updated", "newest"],
      Zr = 3,
      dr = 32,
      Rr = 300;

    function gr(rr, Wr) {
      return rr.slice(0, Wr).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Xr = 64,
      nr = 512,
      Sr = 18e5;

    function Er(rr) {
      const Wr = rr,
        or = null === Wr || void 0 === Wr ? void 0 : Wr.files;
      return "number" === typeof(null === Wr || void 0 === Wr ? void 0 : Wr.apiVersion) && "string" === typeof Wr.name && (null === Wr.author || "string" === typeof Wr.author) && (void 0 === Wr.keepCircleShadows || "boolean" === typeof Wr.keepCircleShadows) && "object" === typeof or && null !== or && Object.values(or).every((rr => "string" === typeof rr))
    }

    function Br(rr, Wr) {
      return {
        apiVersion: Wr.apiVersion,
        name: rr.name,
        author: rr.ownerName,
        description: rr.description || null,
        keepCircleShadows: !0 === Wr.keepCircleShadows
      }
    }
    const Nr = "Bloxdhub",
      Ur = "https://bloxdhub.com/shaders";

    function zr(rr) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
    }
    const Dr = "Screenshot generation failed.",
      pr = "Its screenshots couldn't be generated:";

    function Kr(rr) {
      var Wr;
      return rr === Dr || null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.startsWith(pr)) && void 0 !== Wr && Wr
    }

    function Lr(rr, Wr) {
      return `shaderPacks/${rr}/${Wr}.json`
    }

    function lr(rr, Wr, or, mr) {
      return null === Wr.renderId ? Qr(rr, Wr.baselineVersion, or, mr) : `${rr}/${function(rr,Wr,or,mr){return`shaderPacks/${rr}/${Wr}/${or}-${mr}.webp`}(Wr.packId,Wr.renderId,or,mr)}`
    }

    function Qr(rr, Wr, or, mr) {
      return `${rr}/${function(rr,Wr,or){return`shaderPacks/baseline/${rr}/${Wr}-${or}.webp`}(Wr,or,mr)}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);