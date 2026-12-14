export const id = 173;
export const ids = [173, 182];
export const modules = {
  42828: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp,
      installListedShaderPack: () => lp
    });
    var Zp = gp(9230),
      Tp = gp(5610),
      zp = gp(1531),
      Op = gp(9287),
      Dp = gp(5607),
      ap = gp(5604),
      Bp = gp(9314),
      Ip = gp(9303);
    async function lp(pp) {
      const op = await (0, Op.loadPageShaderPackCompiler)();
      if (null === op) return {
        kind: "failed",
        reason: "compiler"
      };
      const gp = await bp(pp, op);
      return "failed" === gp.kind ? gp : await (0, Bp.saveShaderPack)(gp.stored, op) ? ((0, ap.g)(), gp) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function bp(pp, op) {
      const gp = await async function(pp) {
        let {
          packId: op,
          sourceHash: gp
        } = pp;
        try {
          const pp = await fetch(`${zp.clientSideServerUrls.s3Url}/${(0,Zp.M)(op,gp)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!pp.ok) return console.error(`Failed to download shader pack ${op} (${pp.status})`), null;
          const Tp = await pp.json();
          return "object" !== typeof Tp || null === Tp ? (console.error(`Shader pack ${op}'s source isn't an object`), null) : Tp
        } catch (Tp) {
          return console.error(`Failed to download shader pack ${op}`, Tp), null
        }
      }(pp);
      if (null === gp) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Op,
        keepCircleShadows: ap
      } = gp;
      if (!(0, Dp.e)(Op)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const lp = (0, Tp.A)(gp.files);
      if ("string" === typeof lp) return console.error(`A listed shader pack breaks the pack rules: ${lp}`), {
        kind: "failed",
        reason: "invalid"
      };
      const bp = await (0, Ip.f)(op, lp);
      if (!1 === (null === bp || void 0 === bp ? void 0 : bp.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const jp = {
        manifest: (0, Zp.m)(pp, {
          apiVersion: Op,
          keepCircleShadows: ap
        }),
        files: lp
      };
      return {
        kind: "loaded",
        stored: (0, Bp.toStoredShaderPack)(jp, bp, {
          packId: pp.packId,
          sourceHash: pp.sourceHash
        })
      }
    }
  },
  54575: (pp, op, gp) => {
    gp.d(op, {
      followListingUpdates: () => qp
    });
    var Zp = gp(133),
      Tp = gp(18),
      zp = gp(2011),
      Op = gp(1446),
      Dp = gp(9287),
      ap = gp(5607),
      Bp = gp(5604),
      Ip = gp(42828),
      lp = gp(9314),
      bp = gp(5617);
    const jp = ["apiVersion", "invalid", "errors"];
    async function qp(pp, op) {
      const gp = await Op.userContextManager.getCurrentUserContext(),
        qp = await zp.d.getShaderPackVersions(gp, [op.packId]),
        Cp = function(pp, op, gp) {
          var Zp;
          if (void 0 === gp || "unlisted" === gp.status) return {
            kind: "none"
          };
          if ("banned" === gp.status) return {
            kind: "remove"
          };
          if (!(0, ap.e)(gp.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Tp,
            name: zp,
            ownerName: Op,
            description: Dp
          } = gp;
          return Tp !== op.sourceHash && Tp !== op.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Tp,
            name: zp,
            ownerName: Op,
            description: Dp
          } : zp !== pp.manifest.name || Op !== pp.manifest.author || (Dp || null) !== (null !== (Zp = pp.manifest.description) && void 0 !== Zp ? Zp : null) ? {
            kind: "rename",
            name: zp,
            ownerName: Op,
            description: Dp
          } : {
            kind: "none"
          }
        }(pp, op, (0, Zp.b)(qp, op.packId));
      if ("update" === Cp.kind && "landingPage" !== Tp.b.get("gameState")) return !1;
      const ip = "update" === Cp.kind || "rename" === Cp.kind,
        Up = ip ? await (0, Dp.loadPageShaderPackCompiler)() : null;
      if (ip && null === Up) return console.warn(`Didn't follow shader pack ${op.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const rp = await async function(pp, op, gp, Zp) {
        switch (gp.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...pp, manifest: {
                ...pp.manifest,
                name: gp.name,
                author: gp.ownerName,
                description: gp.description || null
              }
            };
          case "update": {
            if (null === Zp) return;
            const {
              sourceHash: Tp,
              name: zp,
              ownerName: Op,
              description: Dp
            } = gp, ap = await (0, Ip.e)({
              packId: op.packId,
              sourceHash: Tp,
              name: zp,
              ownerName: Op,
              description: Dp
            }, Zp);
            if ("loaded" === ap.kind && null !== ap.stored.validation) return ap.stored;
            const Bp = "failed" === ap.kind ? ap.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${op.packId}: ${Bp}`), "failed" === ap.kind && jp.includes(ap.reason) ? {
              ...pp,
              listing: {
                ...op,
                rejectedSourceHash: Tp
              }
            } : void 0
          }
        }
      }(pp, op, Cp, Up);
      return void 0 === rp || (await (0, lp.replaceShaderPack)(pp, rp, Up) ? (null !== rp && rp.files === pp.files || (0, Bp.g)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, bp.c)()) === JSON.stringify(pp)))
    }
  },
  9303: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip,
      e: () => jp,
      f: () => lp
    });
    var Zp = gp(5583),
      Tp = gp(9309),
      zp = gp(9314),
      Op = gp(5635),
      Dp = gp(834);
    const ap = 100,
      Bp = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Ip(pp) {
      var op;
      const gp = null !== (op = pp.warnings) && void 0 !== op ? op : [],
        Zp = pp.errors.length > 0 && 0 === pp.moreErrors && pp.errors.every((pp => null !== pp.file && Bp.some((op => pp.message.includes(op))) && gp.some((op => op.file === pp.file && op.line === pp.line))));
      return Zp ? {
        forWarnings: Zp,
        errors: gp,
        warnings: []
      } : {
        forWarnings: Zp,
        errors: pp.errors,
        warnings: gp
      }
    }

    function lp(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Dp.x)();
      return bp(pp, pp.FW(op, (0, Op.shaderPackTextures)()), gp, Zp)
    }
    async function bp(pp, op, gp, Tp) {
      if (op.errors.length > 0) return qp(pp, op.errors, op);
      const zp = await
      function(pp) {
        return (0, Dp.c)(pp, "validate the shader pack")
      }(Tp);
      if (!zp) return null;
      if (void 0 !== gp && (0, Zp.n)(gp)) return qp(pp, [], op);
      const Op = await async function(pp) {
        try {
          return await pp.requestDevice()
        } catch (op) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", op), null
        }
      }(zp);
      if (!Op) return null;
      let ap = !1;
      Op.lost.then((() => {
        ap = !0
      }));
      try {
        const gp = await Promise.all(op.validationModules.map((op => async function(pp, op, gp) {
          op.pushErrorScope("validation");
          const Zp = op.createShaderModule({
              code: gp.code
            }),
            Tp = op.popErrorScope(),
            {
              messages: zp
            } = await Zp.getCompilationInfo(),
            Op = zp.filter((pp => "error" === pp.type)).map((op => pp.mapValidationMessage(gp, op))),
            Dp = await Tp;
          Dp && 0 === Op.length && Op.push({
            file: null,
            line: 0,
            message: Dp.message,
            variants: [gp.key]
          });
          return Op
        }(pp, Op, op))));
        return ap ? null : qp(pp, pp.wW(gp.flat()), op)
      } catch (Bp) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Bp), null
      } finally {
        Op.destroy()
      }
    }
    async function jp(pp, op) {
      var gp, Zp;
      let ap = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => op.FW((0, zp.storedShaderPackFiles)(pp), (0, Op.shaderPackTextures)());
      if (!(0, zp.shaderPackNeedsCheck)(pp, op) || (0, zp.isOtherApiVersion)(pp) || null !== (gp = pp.validation) && void 0 !== gp && gp.failedInGame) return pp;
      const Bp = await bp(op, ap(), (0, Tp.shippedPresetOf)(pp), (0, Dp.x)());
      if (!Bp) return pp;
      const Ip = !1 === (null === (Zp = pp.validation) || void 0 === Zp ? void 0 : Zp.ok) && !pp.validation.fromRecheck,
        lp = {
          ...pp,
          validation: Ip ? Bp : {
            ...Bp,
            fromRecheck: !0
          }
        };
      return await (0, zp.replaceShaderPack)(pp, lp, op) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), lp
    }

    function qp(pp, op, gp) {
      return {
        headerVersion: (0, zp.pageShaderPackValidationVersion)(pp),
        ok: 0 === op.length,
        errors: op.slice(0, ap),
        moreErrors: Math.max(0, op.length - ap),
        offInStrict: gp.offInStrict,
        warnings: gp.warnings
      }
    }
  },
  9230: (pp, op, gp) => {
    gp.d(op, {
      A: () => Dp,
      B: () => Op,
      F: () => Zp,
      I: () => bp,
      L: () => Ip,
      M: () => vp,
      Q: () => lp,
      T: () => Bp,
      b: () => Cp,
      d: () => Up,
      e: () => ip,
      i: () => jp,
      j: () => Vp,
      m: () => qp,
      q: () => Rp,
      r: () => ap,
      t: () => Tp,
      v: () => Sp,
      w: () => zp
    });
    const Zp = ["forest", "desert", "water", "night", "cave"];
    const Tp = {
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
      zp = ["popular", "updated", "newest"],
      Op = 3,
      Dp = 32,
      ap = 300;

    function Bp(pp, op) {
      return pp.slice(0, op).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Ip = 64,
      lp = 512,
      bp = 18e5;

    function jp(pp) {
      const op = pp,
        gp = null === op || void 0 === op ? void 0 : op.files;
      return "number" === typeof(null === op || void 0 === op ? void 0 : op.apiVersion) && "string" === typeof op.name && (null === op.author || "string" === typeof op.author) && (void 0 === op.keepCircleShadows || "boolean" === typeof op.keepCircleShadows) && "object" === typeof gp && null !== gp && Object.values(gp).every((pp => "string" === typeof pp))
    }

    function qp(pp, op) {
      return {
        apiVersion: op.apiVersion,
        name: pp.name,
        author: pp.ownerName,
        description: pp.description || null,
        keepCircleShadows: !0 === op.keepCircleShadows
      }
    }
    const Cp = "Bloxdhub",
      ip = "https://bloxdhub.com/shaders";

    function Up(pp) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(pp)}`
    }
    const rp = "Screenshot generation failed.",
      dp = "Its screenshots couldn't be generated:";

    function Vp(pp) {
      var op;
      return pp === rp || null !== (op = null === pp || void 0 === pp ? void 0 : pp.startsWith(dp)) && void 0 !== op && op
    }

    function vp(pp, op) {
      return `shaderPacks/${pp}/${op}.json`
    }

    function Sp(pp, op, gp, Zp) {
      return null === op.renderId ? Rp(pp, op.baselineVersion, gp, Zp) : `${pp}/${function(pp,op,gp,Zp){return`shaderPacks/${pp}/${op}/${gp}-${Zp}.webp`}(op.packId,op.renderId,gp,Zp)}`
    }

    function Rp(pp, op, gp, Zp) {
      return `${pp}/${function(pp,op,gp){return`shaderPacks/baseline/${pp}/${op}-${gp}.webp`}(op,gp,Zp)}`
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);